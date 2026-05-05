import { Typography } from 'antd';
import type { Education } from '../../types/types';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

interface EducationPreviewProps {
  data: Education[];
}

export const ProfessionalEducationPreview = ({ data }: EducationPreviewProps) => {
  const formatYear = (dateString?: string) => {
    if (!dateString) return '';
    return dayjs(dateString).format('YYYY');
  };

  const hasEducationData = data && data.length > 0;

  if (!hasEducationData) return null;

  return (
    <div className="bg-cv-professional-surface border-l-4 border-cv-professional-accent p-6 print:border-gray-400">
      {/* Section Title */}
      <div className="flex items-center mb-6">
        <div className="w-3 h-3 bg-cv-professional-accent rounded-full mr-3"></div>
        <Title
          level={4}
          className="!mb-0 !text-cv-professional-text !font-bold !text-lg uppercase tracking-wide"
        >
          Education
        </Title>
        <div className="flex-1 h-px bg-cv-professional-accent/30 ml-4"></div>
      </div>

      {/* Education List */}
      <div className="space-y-4">
        {data.map((edu) => (
          <div key={edu.id} className="border-b border-gray-200 pb-4 last:border-b-0">
            <div className="flex flex-col md:flex-row justify-between items-start">
              <div className="flex-grow">
                <Text className="text-base font-bold text-cv-professional-text block">
                  {edu.degreeTitle || 'Degree Title'}
                </Text>
                <Text className="text-sm text-cv-professional-text-light font-medium">
                  {edu.institute || 'Institute'}
                </Text>
              </div>
              <div className="flex-shrink-0 mt-1 md:mt-0">
                <Text className="bg-cv-professional-accent text-black px-3 py-1 rounded text-xs font-bold">
                  {formatYear(edu.startDate)} - {edu.currentlyStudying ? 'Present' : formatYear(edu.endDate)}
                </Text>
              </div>
            </div>
            
            {(edu.grade || edu.description) && (
              <div className="mt-2 space-y-1">
                {edu.grade && (
                  <Text className="text-xs text-cv-professional-text-light">
                    <span className="font-semibold">Grade:</span> {edu.grade}
                  </Text>
                )}
                {edu.description && (
                  <Text className="text-xs text-cv-professional-text-light">
                    {edu.description}
                  </Text>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};