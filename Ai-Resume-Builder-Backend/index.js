import express from "express";
import { JSDOM } from "jsdom";
import { Readability } from "@mozilla/readability";
import { chromium } from "playwright-extra";
import StealthPlugin from "puppeteer-extra-plugin-stealth";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { cvResponseSchema } from "./schema.js";
import "dotenv/config";
import cors from "cors";
import pRetry from "p-retry";
import axios from "axios";
import { createClient } from "@supabase/supabase-js";
import { OxylabsAIStudioSDK, OutputFormat } from "oxylabs-ai-studio";

chromium.use(StealthPlugin());

const app = express();
app.use(express.json());
app.use(cors());

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;
const OXYLABS_API_KEY = process.env.OXYLAB_API_KEY;
const aiStudioClient = OXYLABS_API_KEY
  ? new OxylabsAIStudioSDK({
      apiKey: OXYLABS_API_KEY,
      timeout: 120000,
      retryAttempts: 2,
    })
  : null;

async function fetchUserProfile(userId) {
  if (!supabase) {
    throw new Error("Supabase credentials are missing");
  }

  const [
    { data: personalInfo, error: personalInfoError },
    { data: education, error: educationError },
    { data: workExperience, error: workExperienceError },
    { data: projects, error: projectsError },
    { data: skills, error: skillsError },
  ] = await Promise.all([
    supabase
      .from("personal_info")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase.from("education").select("*").eq("user_id", userId),
    supabase.from("work_experience").select("*").eq("user_id", userId),
    supabase.from("projects").select("*").eq("user_id", userId),
    supabase.from("skills").select("*").eq("user_id", userId),
  ]);

  const errors = [
    personalInfoError,
    educationError,
    workExperienceError,
    projectsError,
    skillsError,
  ].filter(Boolean);

  if (errors.length) {
    throw new Error(
      `Supabase fetch failed: ${errors.map((err) => err.message).join("; ")}`
    );
  }

  return {
    personalInfo: personalInfo || {},
    education: education || [],
    workExperience: workExperience || [],
    projects: projects || [],
    skills: skills || [],
  };
}

function parseReadableContent(html, url) {
  const dom = new JSDOM(html, { url });
  const reader = new Readability(dom.window.document);
  const article = reader.parse();

  if (!article?.textContent) {
    throw new pRetry.AbortError("No readable content found");
  }

  return {
    title: article?.title || "Untitled",
    content: article?.textContent?.trim() || "",
  };
}

async function scrapeWithScraperApi(url) {
  return await pRetry(
    async () => {
      const apiUrl = `https://api.scraperapi.com/?api_key=${
        process.env.SCRAPERAPI_KEY
      }&url=${encodeURIComponent(
        url
      )}&follow_redirect=false&render=true&premium=true`;

      const { data: html } = await axios.get(apiUrl, {
        timeout: 60000, // 60 seconds
      });

      return parseReadableContent(html, url);
    },
    {
      retries: 3,
      factor: 2,
      minTimeout: 2000,
      maxTimeout: 10000,
      onFailedAttempt: (error) => {
        console.log(error);
        console.warn(
          `ScraperAPI attempt ${error.attemptNumber} failed. ${error.retriesLeft} retries left. Reason: ${error.message}`
        );
      },
    }
  );
}

async function scrapeWithOxylabs(url) {
  if (!aiStudioClient) {
    throw new Error("Oxylabs AI Studio API key is missing");
  }

  return await pRetry(
    async () => {
      const result = await aiStudioClient.aiScraper.scrape({
        url,
        user_prompt:
          "Extract the job title and the full, readable job description text (no HTML). Return plain text.",
        output_format: OutputFormat.JSON,
        render_html: "auto",
        schema: {
          type: "object",
          properties: {
            title: { type: "string" },
            content: { type: "string" },
          },
          required: ["content"],
        },
      });

      const payload =
        result?.data || result?.result || result?.results?.[0] || result || {};

      const title = payload.title || payload?.data?.title || "Untitled";
      const content =
        payload.content ||
        payload?.data?.content ||
        payload?.text ||
        payload?.markdown;

      if (!content) {
        throw new Error("No content returned from Oxylabs AI Studio");
      }

      return {
        title,
        content: String(content).trim(),
      };
    },
    {
      retries: 2,
      minTimeout: 3000,
      maxTimeout: 8000,
      onFailedAttempt: (error) => {
        console.log(error);
        console.warn(
          `Oxylabs attempt ${error.attemptNumber} failed. ${error.retriesLeft} retries left. Reason: ${error.message}`
        );
      },
    }
  );
}

async function scrapeJob(url) {
  try {
    return await scrapeWithOxylabs(url);
  } catch (err) {
    console.warn(
      `ScraperAPI failed after retries: ${err.message}. Falling back to Oxylabs AI Studio.`
    );
  }
  return await scrapeWithScraperApi(url);
}

// --- Generate CV endpoint ---
app.post("/generate-cv", async (req, res) => {
  const { jobUrl, userId } = req.body;
  console.log(req.body);

  if (!jobUrl || !userId) {
    return res.status(400).json({ error: "jobUrl and userId are required" });
  }

  try {
    const userProfile = await fetchUserProfile(userId);

    // Retry scraping
    const jobData = await scrapeJob(encodeURI(jobUrl));
    console.log("Scraped job:", jobData);

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
You are an expert CV writer. Build an ATS-friendly CV that aligns the candidate's background to the job description. 
- Normalize snake_case to camelCase to match the response schema.
- Do not invent facts. If data is missing, use empty strings or empty arrays.
- Keep the combined descriptive text (summary + all descriptions/achievements) under 400 words.
- Use action verbs, measurable outcomes, and keywords pulled from the job description.
- Favor current/recent roles; align skills and technologies to the role requirements.

Job description:
${jobData.content}

Candidate data from Supabase:
- personal_info: ${JSON.stringify(userProfile.personalInfo, null, 2)}
- education: ${JSON.stringify(userProfile.education, null, 2)}
- work_experience: ${JSON.stringify(userProfile.workExperience, null, 2)}
- projects: ${JSON.stringify(userProfile.projects, null, 2)}
- skills: ${JSON.stringify(userProfile.skills, null, 2)}
    `;

    console.log("Prompt for CV generation:", prompt);
    // Retry CV generation as well
    const response = await pRetry(
      async () => {
        const resp = await model.generateContent({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema: cvResponseSchema,
          },
        });

        const rawText = resp.response.candidates[0]?.content.parts[0]?.text;
        if (!rawText) {
          throw new Error("Empty response from Gemini");
        }

        return JSON.parse(rawText);
      },
      {
        retries: 2,
        minTimeout: 3000,
        maxTimeout: 8000,
        onFailedAttempt: (error) => {
          console.warn(
            `CV generation attempt ${error.attemptNumber} failed. ${error.retriesLeft} retries left. Reason: ${error.message}`
          );
        },
      }
    );

    console.log("Generated CV:", response);
    res.json(response);
  } catch (err) {
    console.error("Final error:", err);
    res.status(500).json({ error: "Error generating CV" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
