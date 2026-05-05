import type {
  PersonalInfo,
  Education,
  WorkExperience,
  Project,
  Skill,
} from "@routes/cv-builder/types/types";
import { personalInfoService } from "./personal-info-sevice";
import { educationService } from "./education-services";
import { workExperienceService } from "./work-experience";
import { projectService } from "./project-services";
import { skillService } from "./skill-services";

/**
 * Save all CV sections in parallel
 */
export async function saveFullCV({
  personalInfo,
  education,
  workExperience,
  projects,
  skills,
}: {
  personalInfo: PersonalInfo;
  education: Education[];
  workExperience: WorkExperience[];
  projects: Project[];
  skills: Skill[];
}): Promise<{
  error: any;
  data: {
    personalInfo: PersonalInfo | null;
    education: Education[];
    workExperience: WorkExperience[];
    projects: Project[];
    skills: Skill[];
  } | null;
}> {
  console.log(
    "Saving full CV:",
    personalInfo,
    education,
    workExperience,
    projects,
    skills
  );
  try {
    // Run all promises in parallel
    const [personalInfoRes, educationRes, workExpRes, projectsRes, skillsRes] =
      await Promise.all([
        personalInfoService.savePersonalInfo(personalInfo),

        Promise.all(
          education.map((item) => educationService.saveEducation(item))
        ),

        Promise.all(
          workExperience.map((item) =>
            workExperienceService.saveWorkExperience(item)
          )
        ),

        Promise.all(projects.map((item) => projectService.saveProject(item))),

        Promise.all(skills.map((item) => skillService.saveSkill(item))),
      ]);

    return {
      error: null,
      data: {
        personalInfo: personalInfoRes.data,
        education: educationRes
          .map((r) => r.data)
          .filter(Boolean) as Education[],
        workExperience: workExpRes
          .map((r) => r.data)
          .filter(Boolean) as WorkExperience[],
        projects: projectsRes.map((r) => r.data).filter(Boolean) as Project[],
        skills: skillsRes.map((r) => r.data).filter(Boolean) as Skill[],
      },
    };
  } catch (error) {
    console.error("Error in saveFullCV:", error);
    return { error, data: null };
  }
}
