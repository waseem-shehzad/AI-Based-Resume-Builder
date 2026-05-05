import React from "react";
import { View, Text, StyleSheet, Image, Link } from "@react-pdf/renderer";
import dayjs from "dayjs";
import type { CVData, TemplateTheme } from "../types/types";
import { getTemplateConfig } from "../templates/template-registry";

export const ModernTemplate = ({
  data,
  template,
}: {
  data: CVData;
  template: TemplateTheme;
}) => {
  const cfg = getTemplateConfig(template);
  const palette = {
    primary: cfg.colorScheme.primary,
    secondary: cfg.colorScheme.secondary,
    accent: cfg.colorScheme.accent,
    background: cfg.colorScheme.background,
    surface: cfg.colorScheme.surface,
    text: cfg.colorScheme.text,
    muted: cfg.colorScheme.textLight,
    border: cfg.colorScheme.textLight || "#e5e7eb",
  };

  const styles = React.useMemo(
    () =>
      StyleSheet.create({
        panel: {
          backgroundColor: palette.surface,
          borderWidth: 1,
          borderColor: palette.border,
          borderRadius: 12,
          padding: 16,
          marginBottom: 10,
        },
        sectionHeader: {
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 8,
        },
        accent: {
          width: 4,
          height: 18,
          backgroundColor: palette.primary,
          borderRadius: 2,
          marginRight: 8,
        },
        sectionTitle: {
          fontSize: 12,
          fontWeight: 700,
          color: palette.text,
          textTransform: "uppercase",
        },
        textBody: {
          color: palette.text,
          fontSize: 10,
          lineHeight: 1.4,
        },
        textMuted: {
          color: palette.muted,
          fontSize: 9,
        },
        chipRow: {
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 6,
          marginTop: 6,
        },
        chip: {
          paddingHorizontal: 8,
          paddingVertical: 4,
          borderRadius: 10,
          backgroundColor: palette.surface,
          borderWidth: 1,
          borderColor: palette.border,
          fontSize: 8,
          color: palette.text,
        },
        contactRow: {
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 6,
          marginBottom: 8,
        },
        contactChip: {
          paddingHorizontal: 8,
          paddingVertical: 4,
          borderRadius: 10,
          backgroundColor: palette.surface,
          borderWidth: 1,
          borderColor: palette.border,
          fontSize: 8,
          color: palette.text,
        },
        list: {
          marginTop: 6,
          gap: 4,
        },
        bulletRow: {
          flexDirection: "row",
          gap: 6,
        },
        bulletDot: {
          width: 4,
          height: 4,
          marginTop: 4,
          borderRadius: 2,
          backgroundColor: palette.primary,
        },
      }),
    [palette]
  );

  const Summary = () =>
    data.personalInfo?.summary ? (
      <View style={styles.panel}>
        <View style={styles.sectionHeader}>
          <View style={styles.accent} />
          <Text style={styles.sectionTitle}>Summary</Text>
        </View>
        <Text style={styles.textBody}>{data.personalInfo.summary}</Text>
      </View>
    ) : null;

  const Personal = () => (
    <View style={styles.panel}>
      <View style={{ alignItems: "center", marginBottom: 8 }}>
        {data.personalInfo.profileImage ? (
          <Image
            src={data.personalInfo.profileImage}
            style={{ width: 96, height: 96, borderRadius: 48 }}
          />
        ) : (
          <View
            style={{
              width: 96,
              height: 96,
              borderRadius: 48,
              backgroundColor: palette.primary,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#fff", fontSize: 28, fontWeight: 800 }}>
              {(data.personalInfo.fullName || "NN")
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()}
            </Text>
          </View>
        )}
      </View>
      <Text
        style={{ fontSize: 20, fontWeight: 800, color: palette.text, textAlign: "center" }}
      >
        {data.personalInfo.fullName || "Your Name"}
      </Text>
      {data.personalInfo.jobTitle && (
        <Text
          style={{
            fontSize: 11,
            color: palette.muted,
            textAlign: "center",
            marginBottom: 6,
          }}
        >
          {data.personalInfo.jobTitle}
        </Text>
      )}
      <View style={styles.contactRow}>
        {data.personalInfo.email && (
          <Text style={styles.contactChip}>{data.personalInfo.email}</Text>
        )}
        {data.personalInfo.phone && (
          <Text style={styles.contactChip}>{data.personalInfo.phone}</Text>
        )}
        {data.personalInfo.location && (
          <Text style={styles.contactChip}>{data.personalInfo.location}</Text>
        )}
        {data.personalInfo.linkedin && (
          <Text style={styles.contactChip}>LinkedIn</Text>
        )}
        {data.personalInfo.github && (
          <Text style={styles.contactChip}>GitHub</Text>
        )}
        {data.personalInfo.website && (
          <Text style={styles.contactChip}>Website</Text>
        )}
      </View>
    </View>
  );

  const Work = () => {
    if (!data.workExperience?.length) return null;
    const formatDate = (d?: string) => (d ? dayjs(d).format("MMM YYYY") : "");
    return (
      <View style={styles.panel}>
        <View style={styles.sectionHeader}>
          <View style={styles.accent} />
          <Text style={styles.sectionTitle}>Work Experience</Text>
        </View>
        <View style={{ gap: 10 }}>
          {data.workExperience.map((exp) => (
            <View key={exp.id} wrap={false} minPresenceAhead={50}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 2,
                }}
              >
                <Text
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: palette.text,
                  }}
                >
                  {exp.position}
                </Text>
                <Text style={[styles.textMuted, { fontWeight: 600 }]}>
                  {formatDate(exp.startDate ?? "")} -{" "}
                  {exp.currentlyWorking ? "Present" : formatDate(exp.endDate ?? "")}
                </Text>
              </View>
              <Text style={[styles.textMuted, { fontWeight: 700 }]}>
                {exp.company}
                {exp.location ? ` • ${exp.location}` : ""}
              </Text>
              {exp.description?.length ? (
                <View style={styles.list}>
                  {exp.description.map(
                    (d, i) =>
                      d && (
                        <View key={i} style={styles.bulletRow}>
                          <View style={styles.bulletDot} />
                          <Text style={styles.textBody}>{d}</Text>
                        </View>
                      )
                  )}
                </View>
              ) : null}
            </View>
          ))}
        </View>
      </View>
    );
  };

  const Education = () => {
    if (!data.education?.length) return null;
    const formatYear = (d?: string) => (d ? dayjs(d).format("YYYY") : "");
    return (
      <View style={styles.panel}>
        <View style={styles.sectionHeader}>
          <View style={styles.accent} />
          <Text style={styles.sectionTitle}>Education</Text>
        </View>
        <View style={{ gap: 8 }}>
          {data.education.map((edu) => (
            <View key={edu.id} wrap={false} minPresenceAhead={40}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 2,
                }}
              >
                <Text
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: palette.text,
                  }}
                >
                  {edu.degreeTitle}
                </Text>
                <Text style={[styles.textMuted, { fontWeight: 600 }]}>
                  {formatYear(edu.startDate)} -{" "}
                  {edu.isCurrent ? "Present" : formatYear(edu.endDate)}
                </Text>
              </View>
              <Text style={[styles.textMuted, { fontWeight: 700 }]}>
                {edu.institute}
              </Text>
              <View style={styles.chipRow}>
                {edu.majors && <Text style={styles.chip}>Major: {edu.majors}</Text>}
                {edu.gpaValue && (
                  <Text style={styles.chip}>
                    {edu.gpaType || "GPA"}: {edu.gpaValue}
                  </Text>
                )}
                {edu.city && <Text style={styles.chip}>{edu.city}</Text>}
              </View>
            </View>
          ))}
        </View>
      </View>
    );
  };

  const Projects = () => {
    if (!data.projects?.length) return null;
    const formatYear = (d?: string) => (d ? dayjs(d).format("YYYY") : "Present");
    return (
      <View style={styles.panel}>
        <View style={styles.sectionHeader}>
          <View style={styles.accent} />
          <Text style={styles.sectionTitle}>Projects</Text>
        </View>
        <View style={{ gap: 10 }}>
          {data.projects.map((proj) => (
            <View key={proj.id} wrap={false} minPresenceAhead={40}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 2,
                }}
              >
                <Text
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: palette.text,
                  }}
                >
                  {proj.title}
                </Text>
                <Text style={[styles.textMuted, { fontWeight: 600 }]}>
                  {formatYear(proj.startDate)} - {formatYear(proj.endDate)}
                </Text>
              </View>
              {proj.description && (
                <Text style={styles.textBody}>{proj.description}</Text>
              )}
              <View style={styles.chipRow}>
                {proj.technologies?.map(
                  (tech, i) =>
                    tech && (
                      <Text key={i} style={styles.chip}>
                        {tech}
                      </Text>
                    )
                )}
                {proj.link && (
                  <Link src={proj.link} style={[styles.chip, { color: palette.primary }]}>
                    Link
                  </Link>
                )}
              </View>
            </View>
          ))}
        </View>
      </View>
    );
  };

  const Skills = () => {
    if (!data.skills?.length) return null;
    const levelText = (lvl: number) =>
      lvl >= 9 ? "Expert" : lvl >= 7 ? "Advanced" : lvl >= 5 ? "Intermediate" : "Beginner";
    return (
      <View style={styles.panel}>
        <View style={styles.sectionHeader}>
          <View style={styles.accent} />
          <Text style={styles.sectionTitle}>Skills</Text>
        </View>
        <View style={{ gap: 8 }}>
          {data.skills.map((cat) => (
            <View key={cat.id} wrap={false} minPresenceAhead={30}>
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: palette.text,
                  marginBottom: 4,
                }}
              >
                {cat.category}
              </Text>
              <View style={{ gap: 4 }}>
                {cat.skills?.map(
                  (sk, idx) =>
                    sk?.name && (
                      <View key={idx} style={{ gap: 2 }}>
                        <View
                          style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                          }}
                        >
                          <Text style={styles.textBody}>{sk.name}</Text>
                          <Text style={styles.textMuted}>
                            {levelText(sk.level || 0)} ({(sk.level || 0) * 10}%)
                          </Text>
                        </View>
                        <View
                          style={{
                            height: 6,
                            backgroundColor: palette.border,
                            borderRadius: 3,
                          }}
                        >
                          <View
                            style={{
                              height: "100%",
                              width: `${(sk.level || 0) * 10}%`,
                              backgroundColor: palette.primary,
                              borderRadius: 3,
                            }}
                          />
                        </View>
                      </View>
                    )
                )}
              </View>
            </View>
          ))}
        </View>
      </View>
    );
  };

  return (
    <>
      <Personal />
      <Summary />
      <Work />
      <Education />
      <Projects />
      <Skills />
    </>
  );
};
