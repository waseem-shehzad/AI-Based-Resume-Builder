import type { CVData, TemplateTheme } from "../types/types";
import {
  TemplateEducation,
  TemplatePersonalInfo,
  TemplateProjects,
  TemplateSkills,
  TemplateWorkExperience,
} from "../templates/template-factory";

interface CVPreviewsProps {
  data: CVData;
  template: TemplateTheme;
}

export const CVPreviews = ({ data, template }: CVPreviewsProps) => {
  const safeData: CVData = {
    personalInfo: {
      fullName: "",
      jobTitle: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      github: "",
      website: "",
      summary: "",
      profileImage: undefined,
      ...data.personalInfo,
    },
    education: (data.education || []).filter((e) => e.include !== false),
    workExperience: (data.workExperience || []).filter((e) => e.include !== false),
    projects: (data.projects || []).filter((e) => e.include !== false),
    skills: (data.skills || []).filter((e) => e.include !== false),
  };

  return (
    <div className="space-y-0">
      <TemplatePersonalInfo theme={template} data={safeData} />
      <div
        className={template === "professional" ? "" : "p-6"}
        style={{ paddingTop: template === "professional" ? "0" : "1.5rem" }}
      >
        <div className="space-y-6">
          <TemplateEducation theme={template} data={safeData} />
          <TemplateWorkExperience theme={template} data={safeData} />
          <TemplateProjects theme={template} data={safeData} />
          <TemplateSkills theme={template} data={safeData} />
        </div>
      </div>
    </div>
  );
};
