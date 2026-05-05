import { Typography } from 'antd';
import {
  MailOutlined,
  PhoneOutlined,
  CompassOutlined,
  LinkedinOutlined,
  GithubOutlined,
  GlobalOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { PersonalInfo } from '../../types/types';

const { Title, Text } = Typography;

interface PersonalInfoPreviewProps {
  data: PersonalInfo & { profileImage?: string };
}

export const ProfessionalPersonalInfoPreview = ({ data }: PersonalInfoPreviewProps) => {
  const hasContactInfo = data.email || data.phone || data.location;
  const hasSocialLinks = data.linkedin || data.github || data.website;

  return (
    <div className="bg-cv-professional-primary text-white p-8 print:bg-black print:text-white">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
        {/* Profile Image */}
        <div className="flex-shrink-0">
          <div className="w-24 h-24 rounded-lg bg-cv-professional-accent/20 border-2 border-cv-professional-accent flex items-center justify-center overflow-hidden">
            {data.profileImage ? (
              <img
                src={data.profileImage}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <UserOutlined className="text-3xl text-cv-professional-accent" />
            )}
          </div>
        </div>

        {/* Name and Title */}
        <div className="flex-grow">
          <Title 
            level={1} 
            className="!text-white !mb-2 !text-3xl md:!text-4xl !font-bold tracking-tight"
          >
            {data.fullName || 'Your Name'}
          </Title>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-12 h-0.5 bg-cv-professional-accent"></div>
            <Text className="text-cv-professional-accent text-lg font-medium uppercase tracking-wide">
              {data.jobTitle || 'Your Job Title'}
            </Text>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      {hasContactInfo && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {data.email && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-cv-professional-accent/20 rounded-full flex items-center justify-center">
                <MailOutlined className="text-cv-professional-accent" />
              </div>
              <Text className="text-white text-sm">{data.email}</Text>
            </div>
          )}
          {data.phone && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-cv-professional-accent/20 rounded-full flex items-center justify-center">
                <PhoneOutlined className="text-cv-professional-accent" />
              </div>
              <Text className="text-white text-sm">{data.phone}</Text>
            </div>
          )}
          {data.location && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-cv-professional-accent/20 rounded-full flex items-center justify-center">
                <CompassOutlined className="text-cv-professional-accent" />
              </div>
              <Text className="text-white text-sm">{data.location}</Text>
            </div>
          )}
        </div>
      )}

      {/* Social Links */}
      {hasSocialLinks && (
        <div className="flex gap-4 mb-6">
          {data.linkedin && (
            <a
              href={data.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-cv-professional-accent/20 hover:bg-cv-professional-accent rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
            >
              <LinkedinOutlined className="text-cv-professional-accent hover:text-white" />
            </a>
          )}
          {data.github && (
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-cv-professional-accent/20 hover:bg-cv-professional-accent rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
            >
              <GithubOutlined className="text-cv-professional-accent hover:text-white" />
            </a>
          )}
          {data.website && (
            <a
              href={data.website}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-cv-professional-accent/20 hover:bg-cv-professional-accent rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
            >
              <GlobalOutlined className="text-cv-professional-accent hover:text-white" />
            </a>
          )}
        </div>
      )}

      {/* Summary */}
      {data.summary && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 bg-cv-professional-accent"></div>
            <Title level={4} className="!text-white !mb-0 !font-semibold uppercase tracking-wide">
              Professional Summary
            </Title>
          </div>
          <Text className="text-gray-300 leading-relaxed text-sm md:text-base">
            {data.summary}
          </Text>
        </div>
      )}
    </div>
  );
};