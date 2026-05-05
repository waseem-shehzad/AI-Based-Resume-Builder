import { Typography } from 'antd';
import {
  MailOutlined,
  PhoneOutlined,
  CompassOutlined,

  UserOutlined,
} from '@ant-design/icons';
import type { PersonalInfo } from '../../types/types';

const { Title, Text } = Typography;

interface PersonalInfoPreviewProps {
  data: PersonalInfo & { profileImage?: string };
}

export const MinimalistPersonalInfoPreview = ({ data }: PersonalInfoPreviewProps) => {
  const hasContactInfo = data.email || data.phone || data.location;
  const hasSocialLinks = data.linkedin || data.github || data.website;

  return (
    <div className="bg-white border-b border-cv-minimalist-primary/20 p-8">
      {/* Header */}
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-start gap-8">
          {/* Profile Image */}
          <div className="flex-shrink-0">
            <div className="w-20 h-20 rounded-full border-2 border-cv-minimalist-primary flex items-center justify-center overflow-hidden">
              {data.profileImage ? (
                <img
                  src={data.profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <UserOutlined className="text-2xl text-cv-minimalist-primary" />
              )}
            </div>
          </div>

          {/* Name and Info */}
          <div className="flex-grow">
            <Title 
              level={1} 
              className="!text-cv-minimalist-text !mb-2 !text-3xl md:!text-4xl !font-light"
            >
              {data.fullName || 'Your Name'}
            </Title>
            <Text className="text-cv-minimalist-primary text-lg font-medium block mb-4">
              {data.jobTitle || 'Your Job Title'}
            </Text>

            {/* Contact Information - Horizontal Layout */}
            {hasContactInfo && (
              <div className="flex flex-wrap gap-6 text-sm text-cv-minimalist-text-light mb-4">
                {data?.email && (
                  <div className="flex items-center gap-2">
                    <MailOutlined className="text-cv-minimalist-primary" />
                    <span>{data?.email}</span>
                  </div>
                )}
                {data.phone && (
                  <div className="flex items-center gap-2">
                    <PhoneOutlined className="text-cv-minimalist-primary" />
                    <span>{data.phone}</span>
                  </div>
                )}
                {data.location && (
                  <div className="flex items-center gap-2">
                    <CompassOutlined className="text-cv-minimalist-primary" />
                    <span>{data.location}</span>
                  </div>
                )}
              </div>
            )}

            {/* Social Links - Minimal */}
            {hasSocialLinks && (
              <div className="flex gap-4">
                {data.linkedin && (
                  <a
                    href={data.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cv-minimalist-text-light hover:text-cv-minimalist-primary transition-colors text-sm underline"
                  >
                    LinkedIn
                  </a>
                )}
                {data.github && (
                  <a
                    href={data.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cv-minimalist-text-light hover:text-cv-minimalist-primary transition-colors text-sm underline"
                  >
                    GitHub
                  </a>
                )}
                {data.website && (
                  <a
                    href={data.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cv-minimalist-text-light hover:text-cv-minimalist-primary transition-colors text-sm underline"
                  >
                    Website
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Summary */}
        {data.summary && (
          <div className="mt-8 pt-6 border-t border-cv-minimalist-primary/20">
            <Text className="text-cv-minimalist-text leading-relaxed text-sm md:text-base">
              {data.summary}
            </Text>
          </div>
        )}
      </div>
    </div>
  );
};