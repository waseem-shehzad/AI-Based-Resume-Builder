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

export const CreativePersonalInfoPreview = ({ data }: PersonalInfoPreviewProps) => {
  const hasContactInfo = data.email || data.phone || data.location;
  const hasSocialLinks = data.linkedin || data.github || data.website;

  return (
    <div className="relative bg-cv-gradient-creative p-8 text-white overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
      
      <div className="relative z-10">
        {/* Header with Profile */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
          {/* Profile Image */}
          <div className="flex-shrink-0">
            <div className="w-32 h-32 rounded-full bg-white/20 border-4 border-white/30 flex items-center justify-center overflow-hidden backdrop-blur-sm">
              {data.profileImage ? (
                <img
                  src={data.profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <UserOutlined className="text-4xl text-white" />
              )}
            </div>
          </div>

          {/* Name and Title */}
          <div className="text-center md:text-left">
            <Title 
              level={1} 
              className="!text-white !mb-3 !text-4xl md:!text-5xl !font-bold"
              style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}
            >
              {data.fullName || 'Your Name'}
            </Title>
            <div className="relative">
              <Text className="text-xl md:text-2xl font-light text-white/90 italic">
                {data.jobTitle || 'Your Job Title'}
              </Text>
              <div className="w-16 h-1 bg-cv-creative-accent rounded-full mt-2 mx-auto md:mx-0"></div>
            </div>
          </div>
        </div>

        {/* Contact Grid */}
        {hasContactInfo && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {data.email && (
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <div className="w-10 h-10 bg-cv-creative-accent rounded-full flex items-center justify-center">
                  <MailOutlined className="text-white" />
                </div>
                <Text className="text-white text-sm font-medium">{data.email}</Text>
              </div>
            )}
            {data.phone && (
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <div className="w-10 h-10 bg-cv-creative-accent rounded-full flex items-center justify-center">
                  <PhoneOutlined className="text-white" />
                </div>
                <Text className="text-white text-sm font-medium">{data.phone}</Text>
              </div>
            )}
            {data.location && (
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <div className="w-10 h-10 bg-cv-creative-accent rounded-full flex items-center justify-center">
                  <CompassOutlined className="text-white" />
                </div>
                <Text className="text-white text-sm font-medium">{data.location}</Text>
              </div>
            )}
          </div>
        )}

        {/* Social Links */}
        {hasSocialLinks && (
          <div className="flex justify-center md:justify-start gap-4 mb-8">
            {data.linkedin && (
              <a
                href={data.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/20 hover:bg-cv-creative-accent rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12"
              >
                <LinkedinOutlined className="text-white text-lg" />
              </a>
            )}
            {data.github && (
              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/20 hover:bg-cv-creative-accent rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12"
              >
                <GithubOutlined className="text-white text-lg" />
              </a>
            )}
            {data.website && (
              <a
                href={data.website}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/20 hover:bg-cv-creative-accent rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12"
              >
                <GlobalOutlined className="text-white text-lg" />
              </a>
            )}
          </div>
        )}

        {/* Summary */}
        {data.summary && (
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-8 bg-cv-creative-accent rounded-full"></div>
              <Title level={4} className="!text-white !mb-0 !font-bold">
                About Me
              </Title>
            </div>
            <Text className="text-white/90 leading-relaxed text-sm md:text-base">
              {data.summary}
            </Text>
          </div>
        )}
      </div>
    </div>
  );
};