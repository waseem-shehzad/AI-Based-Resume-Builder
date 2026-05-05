import { useState } from "react";
import { Button } from "@routes/components/ui/button";
import { TemplateSelector } from "./template-selector";
import {
  TemplatePersonalInfo,
  TemplateEducation,
  TemplateWorkExperience,
  TemplateProjects,
  TemplateSkills,
} from "./template-factory";
import { Download, Eye, EyeOff } from "lucide-react";
import { Card } from "@routes/components/ui/card";
import { CVData, TemplateTheme } from "../types/types";

const sampleData: CVData = {
  personalInfo: {
    fullName: "John Doe",
    jobTitle: "Senior Software Engineer",
    email: "john.doe@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    linkedin: "https://linkedin.com/in/johndoe",
    github: "https://github.com/johndoe",
    website: "https://johndoe.dev",
    summary:
      "Experienced software engineer with 8+ years of expertise in full-stack development, cloud architecture, and team leadership. Passionate about building scalable applications and mentoring junior developers.",
  },
  education: [
    {
      id: "1",
      degreeTitle: "Bachelor of Science in Computer Science",
      institute: "Stanford University",
      startDate: "2012-09-01",
      endDate: "2016-06-01",
      gpaValue: "3.8 GPA",
      gpaType: "gpa",
      description:
        "Graduated Magna Cum Laude with focus on Software Engineering and Machine Learning",
    },
  ],
  workExperience: [
    {
      id: "1",
      position: "Senior Software Engineer",
      company: "Tech Corp",
      startDate: "2020-01-01",
      currentlyWorking: true,
      location: "San Francisco, CA",
      description: [
        "Lead development of microservices architecture serving 10M+ users daily",
      ],
      achievements: [
        "Reduced system latency by 40% through optimization",
        "Led team of 5 engineers on critical product features",
        "Implemented CI/CD pipeline reducing deployment time by 60%",
      ],
      endDate: null,
    },
    {
      id: "2",
      position: "Software Engineer",
      company: "StartupXYZ",
      startDate: "2018-06-01",
      endDate: "2019-12-01",
      location: "Palo Alto, CA",
      description: [
        "Full-stack development using React, Node.js, and PostgreSQL",
      ],
      achievements: [
        "Built core platform features from scratch",
        "Improved application performance by 35%",
      ],
      currentlyWorking: false,
    },
  ],
  projects: [
    {
      id: "1",
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.",
      startDate: "2023-01-01",
      endDate: "2023-06-01",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
      link: "https://github.com/johndoe/ecommerce",
    },
    {
      id: "2",
      title: "AI Chat Assistant",
      description:
        "Intelligent chat bot using natural language processing and machine learning.",
      startDate: "2022-08-01",
      endDate: "2022-12-01",
      technologies: ["Python", "TensorFlow", "FastAPI", "WebSocket"],
      link: "https://github.com/johndoe/ai-chat",
    },
  ],
  skills: [
    {
      id: "1",
      category: "Programming Languages",
      skills: [
        { name: "JavaScript/TypeScript", level: 95 },
        { name: "Python", level: 90 },
        { name: "Java", level: 80 },
        { name: "Go", level: 75 },
      ],
    },
    {
      id: "2",
      category: "Frameworks & Libraries",
      skills: [
        { name: "React/Next.js", level: 95 },
        { name: "Node.js/Express", level: 90 },
        { name: "Django/FastAPI", level: 85 },
        { name: "Spring Boot", level: 75 },
      ],
    },
    {
      id: "3",
      category: "Tools & Technologies",
      skills: [
        { name: "AWS/GCP", level: 90 },
        { name: "Docker/Kubernetes", level: 85 },
        { name: "PostgreSQL/MongoDB", level: 85 },
        { name: "Git/GitHub Actions", level: 95 },
      ],
    },
  ],
};

export const CVBuilder = () => {
  const [selectedTemplate, setSelectedTemplate] =
    useState<TemplateTheme>("modern");
  const [showPreview, setShowPreview] = useState(true);

  const handleDownloadPDF = () => {
    // PDF download functionality would go here
    console.log("Download PDF functionality to be implemented");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Resume Builder
              </h1>
              <p className="text-sm text-muted-foreground">
                Create professional resumes with multiple templates
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowPreview(!showPreview)}
              >
                {showPreview ? (
                  <EyeOff className="h-4 w-4 mr-2" />
                ) : (
                  <Eye className="h-4 w-4 mr-2" />
                )}
                {showPreview ? "Hide Preview" : "Show Preview"}
              </Button>
              <Button onClick={handleDownloadPDF} size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-card p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-primary">4</div>
            <div className="text-sm text-muted-foreground">Templates</div>
          </div>
          <div className="bg-card p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-green-600">100%</div>
            <div className="text-sm text-muted-foreground">ATS Friendly</div>
          </div>
          <div className="bg-card p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-blue-600">PDF</div>
            <div className="text-sm text-muted-foreground">Export Ready</div>
          </div>
          <div className="bg-card p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-purple-600">Free</div>
            <div className="text-sm text-muted-foreground">No Watermark</div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Left Panel - Template Selection */}
          <div className="xl:col-span-1">
            <Card className="p-6 sticky top-6">
              <TemplateSelector
                selectedTemplate={selectedTemplate}
                onTemplateChange={setSelectedTemplate}
              />

              {/* Template Stats */}
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <h4 className="font-semibold text-sm mb-2">
                  Template Features
                </h4>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center justify-between">
                    <span>ATS Friendly</span>
                    <span className="text-green-600">✓</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Print Optimized</span>
                    <span className="text-green-600">✓</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Mobile Responsive</span>
                    <span className="text-green-600">✓</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Panel - Preview */}
          <div className="xl:col-span-3">
            {showPreview && (
              <Card className="overflow-hidden shadow-xl">
                <div className="border-b bg-muted/30 px-4 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">
                    {selectedTemplate.charAt(0).toUpperCase() +
                      selectedTemplate.slice(1)}{" "}
                    Template
                  </span>
                </div>
                <div
                  className="cv-preview max-h-[calc(100vh-250px)] overflow-y-auto print:overflow-visible print:max-h-none"
                  style={{
                    backgroundColor:
                      selectedTemplate === "professional"
                        ? "var(--cv-professional-background)"
                        : selectedTemplate === "creative"
                        ? "var(--cv-creative-background)"
                        : selectedTemplate === "minimalist"
                        ? "var(--cv-minimalist-background)"
                        : "var(--cv-modern-background)",
                  }}
                >
                  <div className="space-y-0">
                    <TemplatePersonalInfo
                      theme={selectedTemplate}
                      data={sampleData}
                    />
                    <div
                      className={
                        selectedTemplate === "professional" ? "" : "p-6"
                      }
                      style={{
                        paddingTop:
                          selectedTemplate === "professional" ? "0" : "1.5rem",
                      }}
                    >
                      <div className="space-y-6">
                        <TemplateEducation
                          theme={selectedTemplate}
                          data={sampleData}
                        />
                        <TemplateWorkExperience
                          theme={selectedTemplate}
                          data={sampleData}
                        />
                        <TemplateProjects
                          theme={selectedTemplate}
                          data={sampleData}
                        />
                        <TemplateSkills
                          theme={selectedTemplate}
                          data={sampleData}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
