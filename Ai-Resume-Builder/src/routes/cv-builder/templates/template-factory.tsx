import type { TemplateTheme, CVData } from '../types/types';

// Modern Template Components
import { PersonalInfoPreview as ModernPersonalInfo } from './modern/personal-info-view';
import { EducationPreview as ModernEducation } from './modern/education-view';
import { WorkExperiencePreview as ModernWorkExperience } from './modern/work-experience-view';
import { ProjectPreview as ModernProjects } from './modern/projects-view';
import { SkillPreview as ModernSkills } from './modern/skills-view';

// Professional Template Components
import { ProfessionalPersonalInfoPreview } from './professional/personal-info-view';
import { ProfessionalEducationPreview } from './professional/education-view';
import { ProfessionalWorkExperiencePreview } from './professional/work-experience-view';

// Creative Template Components
import { CreativePersonalInfoPreview } from './creative/personal-info-view';

// Minimalist Template Components
import { MinimalistPersonalInfoPreview } from './minimalist/personal-info-view';

interface TemplateComponentProps {
  theme: TemplateTheme;
  data: CVData;
}

export const TemplatePersonalInfo = ({ theme, data }: TemplateComponentProps) => {
  switch (theme) {
    case 'professional':
      return <ProfessionalPersonalInfoPreview data={data.personalInfo} />;
    case 'creative':
      return <CreativePersonalInfoPreview data={data.personalInfo} />;
    case 'minimalist':
      return <MinimalistPersonalInfoPreview data={data.personalInfo} />;
    case 'modern':
    default:
      return <ModernPersonalInfo data={data.personalInfo} />;
  }
};

export const TemplateEducation = ({ theme, data }: TemplateComponentProps) => {
  switch (theme) {
    case 'professional':
      return <ProfessionalEducationPreview data={data.education} />;
    case 'modern':
    default:
      return <ModernEducation data={data.education} />;
  }
};

export const TemplateWorkExperience = ({ theme, data }: TemplateComponentProps) => {
  switch (theme) {
    case 'professional':
      return <ProfessionalWorkExperiencePreview data={data.workExperience} />;
    case 'modern':
    default:
      return <ModernWorkExperience data={data.workExperience} />;
  }
};

export const TemplateProjects = ({ theme, data }: TemplateComponentProps) => {
  switch (theme) {
    case 'modern':
    default:
      return <ModernProjects data={data.projects} />;
  }
};

export const TemplateSkills = ({ theme, data }: TemplateComponentProps) => {
  switch (theme) {
    case 'modern':
    default:
      return <ModernSkills data={data.skills} />;
  }
};