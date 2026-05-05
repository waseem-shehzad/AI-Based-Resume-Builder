export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  website?: string;
  github?: string;
  summary: string;
  profileImage?: string;
}

export interface Education {
  id: string;
  degreeTitle: string;
  institute?: string;
  majors?: string;
  city?: string;
  gpaValue?: string;
  gpaType?: "gpa" | "percentage";
  description?: string;
  // New/Updated Fields
  startDate?: string;
  endDate?: string;
  isCurrent?: boolean;
  include?: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  startDate: string;
  endDate: string;
  link?: string;
  include?: boolean;
}

export interface Skill {
  id: string;
  category: string;
  skills: {
    name: string;
    level: number;
  }[];
  include?: boolean;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string | null;
  endDate: string | null;
  currentlyWorking: boolean;
  description: string[];
  achievements?: string[];
  include?: boolean;
}

export interface CVData {
  personalInfo: PersonalInfo;
  education: Education[];
  projects: Project[];
  skills: Skill[];
  workExperience: WorkExperience[];
}

export type CVSection =
  | "Personal Info"
  | "Education"
  | "Work Experience"
  | "Projects"
  | "Skills";

//   export interface PersonalInfo {
//   fullName: string;
//   jobTitle: string;
//   email: string;
//   phone: string;
//   location: string;
//   linkedin?: string;
//   github?: string;
//   website?: string;
//   summary: string;
//   profileImage?: string;
// }

// export interface Education {
//   id: string;
//   degreeTitle: string;
//   institute: string;
//   startDate: string;
//   endDate?: string;
//   currentlyStudying?: boolean;
//   grade?: string;
//   description?: string;
// }

// export interface WorkExperience {
//   id: string;
//   position: string;
//   company: string;
//   startDate: string;
//   endDate?: string;
//   currentlyWorking?: boolean;
//   location?: string;
//   description?: string;
//   achievements?: string[];
// }

// export interface Project {
//   id: string;
//   title: string;
//   description: string;
//   startDate: string;
//   endDate?: string;
//   technologies?: string[];
//   githubUrl?: string;
//   liveUrl?: string;
//   imageUrl?: string;
// }

// export interface SkillItem {
//   name: string;
//   level: number;
// }

// export interface Skill {
//   id: string;
//   category: string;
//   skills: SkillItem[];
// }

// export interface CVData {
//   personalInfo: PersonalInfo;
//   education: Education[];
//   workExperience: WorkExperience[];
//   projects: Project[];
//   skills: Skill[];
// }

export type TemplateTheme =
  | "modern"
  | "professional"
  | "creative"
  | "minimalist";

export interface TemplateConfig {
  id: TemplateTheme;
  name: string;
  description: string;
  preview: string;
  colorScheme: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textLight: string;
  };
}
