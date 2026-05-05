import React from "react";
import { Document, Page, PDFDownloadLink } from "@react-pdf/renderer";
import type { CVData, TemplateTheme } from "./types/types";
import { ModernTemplate } from "./pdf-templates/modern";
import { ProfessionalTemplate } from "./pdf-templates/professional";
import { CreativeTemplate } from "./pdf-templates/creative";
import { MinimalistTemplate } from "./pdf-templates/minimalist";

export const CVDocument = ({
  data,
  template,
}: {
  data: CVData;
  template: TemplateTheme;
}) => {
  const safe: CVData = {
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
      ...(data.personalInfo || {}),
    },
    education: (data.education || []).filter((e) => e.include !== false),
    workExperience: (data.workExperience || []).filter((e) => e.include !== false),
    projects: (data.projects || []).filter((e) => e.include !== false),
    skills: (data.skills || []).filter((e) => e.include !== false),
  };

  const renderByTemplate = () => {
    switch (template) {
      case "professional":
        return <ProfessionalTemplate data={safe} template={template} />;
      case "creative":
        return <CreativeTemplate data={safe} template={template} />;
      case "minimalist":
        return <MinimalistTemplate data={safe} template={template} />;
      case "modern":
      default:
        return <ModernTemplate data={safe} template={template} />;
    }
  };

  return (
    <Document>
      <Page size="A4" style={{ padding: 12 }}>
        {renderByTemplate()}
      </Page>
    </Document>
  );
};

export const CVPDFExport = ({
  cvData,
  template = "modern",
}: {
  cvData: CVData;
  template?: TemplateTheme;
}) => (
  <PDFDownloadLink
    document={<CVDocument data={cvData} template={template} />}
    fileName={`${cvData.personalInfo?.fullName || "cv"}.pdf`}
  >
    {({ loading }) => (
      <button className="px-4 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700">
        {loading ? "Generating PDF..." : "Download CV as PDF"}
      </button>
    )}
  </PDFDownloadLink>
);
