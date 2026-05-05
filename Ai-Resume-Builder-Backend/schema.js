// import { z } from "zod";
import { Type } from "@google/genai";


// export const PersonalInfoSchema = z.object({
//   fullName: z.string(),
//   jobTitle: z.string(),
//   email: z.string(),
//   phone: z.string(),
//   location: z.string(),
//   linkedin: z.string().optional(),
//   website: z.string().optional(),
//   github: z.string().optional(),
//   summary: z.string(),
//   profileImage: z.string().optional(),
// });

// export const EducationSchema = z.object({
//   id: z.string(),
//   degreeTitle: z.string(),
//   institute: z.string().optional(),
//   majors: z.string().optional(),
//   city: z.string().optional(),
//   gpaValue: z.string().optional(),
//   gpaType: z.enum(["gpa", "percentage"]).optional(),
//   description: z.string().optional(),
//   startDate: z.string().optional(),
//   endDate: z.string().optional(),
//   isCurrent: z.boolean().optional(),
// });

// export const ProjectSchema = z.object({
//   id: z.string(),
//   title: z.string(),
//   description: z.string(),
//   technologies: z.array(z.string()),
//   startDate: z.string(),
//   endDate: z.string(),
//   link: z.string().optional(),
// });

// export const SkillSchema = z.object({
//   id: z.string(),
//   category: z.string(),
//   skills: z.array(
//     z.object({
//       name: z.string(),
//       level: z.number(),
//     })
//   ),
// });

// export const WorkExperienceSchema = z.object({
//   id: z.string(),
//   company: z.string(),
//   position: z.string(),
//   location: z.string(),
//   startDate: z.string().nullable(),
//   endDate: z.string().nullable(),
//   currentlyWorking: z.boolean(),
//   description: z.array(z.string()),
//   achievements: z.array(z.string()).optional(),
// });

// export const CVDataSchema = z.object({
//   personalInfo: PersonalInfoSchema,
//   education: z.array(EducationSchema),
//   projects: z.array(ProjectSchema),
//   skills: z.array(SkillSchema),
//   workExperience: z.array(WorkExperienceSchema),
// });



export const cvResponseSchema = {
  type: Type.OBJECT,
  properties: {
    personalInfo: {
      type: Type.OBJECT,
      properties: {
        fullName: { type: Type.STRING },
        jobTitle: { type: Type.STRING },
        email: { type: Type.STRING },
        phone: { type: Type.STRING },
        location: { type: Type.STRING },
        linkedin: { type: Type.STRING },
        website: { type: Type.STRING },
        github: { type: Type.STRING },
        summary: { type: Type.STRING },
        profileImage: { type: Type.STRING },
      },
      propertyOrdering: [
        "fullName",
        "jobTitle",
        "email",
        "phone",
        "location",
        "linkedin",
        "website",
        "github",
        "summary",
        "profileImage",
      ],
    },

    education: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
        //   id: { type: Type.STRING },
          degreeTitle: { type: Type.STRING },
          institute: { type: Type.STRING },
          majors: { type: Type.STRING },
          city: { type: Type.STRING },
          gpaValue: { type: Type.STRING },
          gpaType: { type: Type.STRING },
          description: { type: Type.STRING },
          startDate: { type: Type.STRING },
          endDate: { type: Type.STRING },
          isCurrent: { type: Type.BOOLEAN },
        },
        propertyOrdering: [
        //   "id",
          "degreeTitle",
          "institute",
          "majors",
          "city",
          "gpaValue",
          "gpaType",
          "description",
          "startDate",
          "endDate",
          "isCurrent",
        ],
      },
    },

    projects: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
        //   id: { type: Type.STRING },
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          technologies: { type: Type.ARRAY, items: { type: Type.STRING } },
          startDate: { type: Type.STRING },
          endDate: { type: Type.STRING },
          link: { type: Type.STRING },
        },
      },
    },

    skills: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
        //   id: { type: Type.STRING },
          category: { type: Type.STRING },
          skills: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                level: { type: Type.NUMBER },
              },
            },
          },
        },
      },
    },

    workExperience: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
        //   id: { type: Type.STRING },
          company: { type: Type.STRING },
          position: { type: Type.STRING },
          location: { type: Type.STRING },
          startDate: { type: Type.STRING },
          endDate: { type: Type.STRING },
          currentlyWorking: { type: Type.BOOLEAN },
          description: { type: Type.ARRAY, items: { type: Type.STRING } },
          achievements: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
      },
    },
  },
  propertyOrdering: ["personalInfo", "education", "projects", "skills", "workExperience"],
};
