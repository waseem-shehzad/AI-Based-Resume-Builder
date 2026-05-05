import { Typography } from 'antd';
import type { WorkExperience } from '../../types/types';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

interface WorkExperiencePreviewProps {
  data: WorkExperience[];
}

export const ProfessionalWorkExperiencePreview = ({ data }: WorkExperiencePreviewProps) => {
  const formatDate = (date: string | null | undefined) => {
    if (!date) return '';
    return dayjs(date).format('MMM YYYY');
  };

  const hasExperienceData = data && data.length > 0;

  if (!hasExperienceData) return null;

  return (
    <div className="bg-cv-professional-surface border-l-4 border-cv-professional-accent p-6 print:border-gray-400">
      {/* Section Title */}
      <div className="flex items-center mb-6">
        <div className="w-3 h-3 bg-cv-professional-accent rounded-full mr-3"></div>
        <Title
          level={4}
          className="!mb-0 !text-cv-professional-text !font-bold !text-lg uppercase tracking-wide"
        >
          Work Experience
        </Title>
        <div className="flex-1 h-px bg-cv-professional-accent/30 ml-4"></div>
      </div>

      {/* Experience List */}
      <div className="space-y-6">
        {data.map((exp) => {
          const startDate = formatDate(exp.startDate);
          const endDate = exp.currentlyWorking ? 'Present' : formatDate(exp.endDate);

          return (
            <div key={exp.id} className="border-b border-gray-200 pb-6 last:border-b-0">
              <div className="flex flex-col md:flex-row justify-between items-start mb-3">
                <div className="flex-grow">
                  <Text className="text-lg font-bold text-cv-professional-text block">
                    {exp.position || 'Position'}
                  </Text>
                  <Text className="text-base text-cv-professional-text-light font-semibold">
                    {exp.company || 'Company'}
                  </Text>
                  {exp.location && (
                    <Text className="text-sm text-cv-professional-text-light">
                      {exp.location}
                    </Text>
                  )}
                </div>
                <div className="flex-shrink-0 mt-2 md:mt-0">
                  <Text className="bg-cv-professional-accent text-black px-3 py-1 rounded text-xs font-bold">
                    {startDate} - {endDate}
                  </Text>
                </div>
              </div>

              {exp.description && (
                <div className="mb-3">
                  <Text className="text-sm text-cv-professional-text leading-relaxed">
                    {exp.description}
                  </Text>
                </div>
              )}

              {exp.achievements && exp.achievements.length > 0 && (
                <div>
                  <Text className="text-sm font-semibold text-cv-professional-text mb-2 block">
                    Key Achievements:
                  </Text>
                  <ul className="space-y-1">
                    {exp.achievements.map((achievement, index) => (
                      <li key={index} className="text-sm text-cv-professional-text-light flex items-start">
                        <span className="text-cv-professional-accent mr-2 text-xs">▪</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};