import React from "react";
import { View, Text, StyleSheet } from "@react-pdf/renderer";
import type { CVData, TemplateTheme } from "../types/types";
import { getTemplateConfig } from "../templates/template-registry";
import dayjs from "dayjs";

export const MinimalistTemplate = ({
  data,
  template,
}: {
  data: CVData;
  template: TemplateTheme;
}) => {
  const cfg = getTemplateConfig(template);
  const palette = {
    primary: cfg.colorScheme.accent || "#10b981",
    text: cfg.colorScheme.text,
    muted: cfg.colorScheme.textLight,
    border: cfg.colorScheme.textLight || "#e2e8f0",
    surface: cfg.colorScheme.surface,
  };

  const styles = React.useMemo(
    () =>
      StyleSheet.create({
        twoCol: { flexDirection: "row", gap: 10 },
        colLeft: { flex: 1, gap: 10 },
        colRight: { flex: 1, gap: 10 },
        section: {
          padding: 10,
          backgroundColor: palette.surface,
          borderRadius: 10,
          borderWidth: 1,
          borderColor: palette.border,
        },
        title: {
          fontSize: 11,
          fontWeight: 700,
          color: palette.text,
          textTransform: "uppercase",
          marginBottom: 6,
        },
        text: { fontSize: 10, color: palette.text, lineHeight: 1.4 },
        muted: { fontSize: 9, color: palette.muted },
        chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 6 },
        chip: {
          paddingHorizontal: 6,
          paddingVertical: 3,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: palette.border,
          fontSize: 8,
          color: palette.text,
        },
      }),
    [palette]
  );

  const Summary = () =>
    data.personalInfo?.summary ? (
      <View style={styles.section}>
        <Text style={styles.title}>Summary</Text>
        <Text style={styles.text}>{data.personalInfo.summary}</Text>
      </View>
    ) : null;

  const Work = () => {
    if (!data.workExperience?.length) return null;
    const formatDate = (d?: string) => (d ? dayjs(d).format("MMM YYYY") : "");
    return (
      <View style={styles.section}>
        <Text style={styles.title}>Work Experience</Text>
        <View style={{ gap: 8 }}>
          {data.workExperience.map((exp) => (
            <View key={exp.id} wrap={false} minPresenceAhead={45}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Text style={{ fontSize: 11, fontWeight: 700, color: palette.text }}>
                  {exp.position}
                </Text>
                <Text style={[styles.muted, { fontWeight: 600 }]}>
                  {formatDate(exp.startDate ?? "")} -{" "}
                  {exp.currentlyWorking ? "Present" : formatDate(exp.endDate ?? "")}
                </Text>
              </View>
              <Text style={[styles.muted, { fontWeight: 700 }]}>
                {exp.company}
                {exp.location ? ` • ${exp.location}` : ""}
              </Text>
              {exp.description?.length ? (
                <View style={{ marginTop: 4, gap: 4 }}>
                  {exp.description.map(
                    (d, i) =>
                      d && (
                        <View key={i} style={{ flexDirection: "row", gap: 6 }}>
                          <View
                            style={{
                              width: 3,
                              height: 3,
                              marginTop: 4,
                              borderRadius: 2,
                              backgroundColor: palette.primary,
                            }}
                          />
                          <Text style={styles.text}>{d}</Text>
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
      <View style={styles.section}>
        <Text style={styles.title}>Education</Text>
        <View style={{ gap: 8 }}>
          {data.education.map((edu) => (
            <View key={edu.id} wrap={false} minPresenceAhead={35}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Text style={{ fontSize: 11, fontWeight: 700, color: palette.text }}>
                  {edu.degreeTitle}
                </Text>
                <Text style={[styles.muted, { fontWeight: 600 }]}>
                  {formatYear(edu.startDate)} -{" "}
                  {edu.isCurrent ? "Present" : formatYear(edu.endDate)}
                </Text>
              </View>
              <Text style={[styles.muted, { fontWeight: 700 }]}>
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
      <View style={styles.section}>
        <Text style={styles.title}>Projects</Text>
        <View style={{ gap: 8 }}>
          {data.projects.map((p) => (
            <View key={p.id} wrap={false} minPresenceAhead={35}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Text style={{ fontSize: 11, fontWeight: 700, color: palette.text }}>
                  {p.title}
                </Text>
                <Text style={[styles.muted, { fontWeight: 600 }]}>
                  {formatYear(p.startDate)} - {formatYear(p.endDate)}
                </Text>
              </View>
              {p.description && (
                <Text style={styles.text}>{p.description}</Text>
              )}
              <View style={styles.chipRow}>
                {p.technologies?.map(
                  (tech, i) =>
                    tech && (
                      <Text key={i} style={styles.chip}>
                        {tech}
                      </Text>
                    )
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
      <View style={styles.section}>
        <Text style={styles.title}>Skills</Text>
        <View style={{ gap: 8 }}>
          {data.skills.map((cat) => (
            <View key={cat.id} wrap={false} minPresenceAhead={30}>
              <Text style={{ fontSize: 11, fontWeight: 700, color: palette.text }}>
                {cat.category}
              </Text>
              <View style={{ gap: 3, marginTop: 3 }}>
                {cat.skills?.map(
                  (sk, idx) =>
                    sk?.name && (
                      <View key={idx}>
                        <View
                          style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                          }}
                        >
                          <Text style={styles.text}>{sk.name}</Text>
                          <Text style={styles.muted}>
                            {levelText(sk.level || 0)} ({(sk.level || 0) * 10}%)
                          </Text>
                        </View>
                        <View
                          style={{
                            height: 5,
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
      <View
        style={{
          paddingBottom: 8,
          marginBottom: 8,
          borderBottomWidth: 1,
          borderBottomColor: palette.border,
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: 800, color: palette.text }}>
          {data.personalInfo.fullName || "Your Name"}
        </Text>
        {data.personalInfo.jobTitle && (
          <Text style={{ fontSize: 11, color: palette.muted }}>
            {data.personalInfo.jobTitle}
          </Text>
        )}
      </View>

      <Summary />

      <View style={styles.twoCol}>
        <View style={styles.colLeft}>
          <Work />
          <Projects />
        </View>
        <View style={styles.colRight}>
          <Education />
          <Skills />
        </View>
      </View>
    </>
  );
};
