import React from "react";
import { View, Text, StyleSheet, Image, Link } from "@react-pdf/renderer";
import type { CVData, TemplateTheme } from "../types/types";
import { getTemplateConfig } from "../templates/template-registry";
import dayjs from "dayjs";

export const CreativeTemplate = ({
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
    border: cfg.colorScheme.textLight || "#e4e4e7",
  };

  const styles = React.useMemo(
    () =>
      StyleSheet.create({
        hero: {
          backgroundColor: palette.primary,
          borderRadius: 18,
          padding: 18,
          marginBottom: 10,
        },
        name: {
          fontSize: 24,
          fontWeight: 800,
          color: "#fff",
          textAlign: "center",
          marginBottom: 4,
        },
        subtitle: {
          fontSize: 12,
          fontWeight: 600,
          color: "#e0e7ff",
          textAlign: "center",
        },
        twoCol: { flexDirection: "row", gap: 10 },
        colLeft: { flex: 1, gap: 10 },
        colRight: { flex: 1, gap: 10 },
        panel: {
          backgroundColor: palette.surface,
          borderWidth: 1,
          borderColor: palette.border,
          borderRadius: 12,
          padding: 14,
        },
        sectionHeader: {
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 6,
        },
        accent: {
          width: 3,
          height: 14,
          backgroundColor: palette.secondary,
          borderRadius: 2,
          marginRight: 6,
        },
        title: {
          fontSize: 11,
          fontWeight: 700,
          color: palette.text,
          textTransform: "uppercase",
        },
        textBody: { color: palette.text, fontSize: 10, lineHeight: 1.4 },
        textMuted: { color: palette.muted, fontSize: 9 },
        chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 6 },
        chip: {
          paddingHorizontal: 7,
          paddingVertical: 3,
          borderRadius: 8,
          backgroundColor: palette.background,
          borderWidth: 1,
          borderColor: palette.border,
          fontSize: 8,
          color: palette.text,
        },
      }),
    [palette]
  );

  const Personal = () => (
    <View style={styles.panel}>
      <View style={{ alignItems: "center", marginBottom: 8 }}>
        {data.personalInfo.profileImage ? (
          <Image
            src={data.personalInfo.profileImage}
            style={{ width: 90, height: 90, borderRadius: 45 }}
          />
        ) : (
          <View
            style={{
              width: 90,
              height: 90,
              borderRadius: 45,
              backgroundColor: palette.secondary,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#fff", fontSize: 26, fontWeight: 800 }}>
              {(data.personalInfo.fullName || "NN")
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()}
            </Text>
          </View>
        )}
      </View>
      <View style={{ alignItems: "center", gap: 4 }}>
        {data.personalInfo?.email && (
          <Text style={styles.textMuted}>{data.personalInfo?.email}</Text>
        )}
        {data.personalInfo?.phone && (
          <Text style={styles.textMuted}>{data.personalInfo?.phone}</Text>
        )}
        {data.personalInfo.location && (
          <Text style={styles.textMuted}>{data.personalInfo?.location}</Text>
        )}
      </View>
    </View>
  );

  const Summary = () =>
    data.personalInfo?.summary ? (
      <View style={styles.panel}>
        <View style={styles.sectionHeader}>
          <View style={styles.accent} />
          <Text style={styles.title}>About</Text>
        </View>
        <Text style={styles.textBody}>{data.personalInfo.summary}</Text>
      </View>
    ) : null;

  const Skills = () => {
    if (!data.skills?.length) return null;
    const levelText = (lvl: number) =>
      lvl >= 9 ? "Expert" : lvl >= 7 ? "Advanced" : lvl >= 5 ? "Intermediate" : "Beginner";
    return (
      <View style={styles.panel}>
        <View style={styles.sectionHeader}>
          <View style={styles.accent} />
          <Text style={styles.title}>Skills</Text>
        </View>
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
                          <Text style={styles.textBody}>{sk.name}</Text>
                          <Text style={styles.textMuted}>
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
                              backgroundColor: palette.secondary,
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

  const Education = () => {
    if (!data.education?.length) return null;
    const formatYear = (d?: string) => (d ? dayjs(d).format("YYYY") : "");
    return (
      <View style={styles.panel}>
        <View style={styles.sectionHeader}>
          <View style={styles.accent} />
          <Text style={styles.title}>Education</Text>
        </View>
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

  const Work = () => {
    if (!data.workExperience?.length) return null;
    const formatDate = (d?: string) => (d ? dayjs(d).format("MMM YYYY") : "");
    return (
      <View style={styles.panel}>
        <View style={styles.sectionHeader}>
          <View style={styles.accent} />
          <Text style={styles.title}>Work Experience</Text>
        </View>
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
                <View style={{ marginTop: 4, gap: 4 }}>
                  {exp.description.map(
                    (d, i) =>
                      d && (
                        <View key={i} style={{ flexDirection: "row", gap: 6 }}>
                          <View
                            style={{
                              width: 4,
                              height: 4,
                              marginTop: 4,
                              borderRadius: 2,
                              backgroundColor: palette.secondary,
                            }}
                          />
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

  const Projects = () => {
    if (!data.projects?.length) return null;
    const formatYear = (d?: string) => (d ? dayjs(d).format("YYYY") : "Present");
    return (
      <View style={styles.panel}>
        <View style={styles.sectionHeader}>
          <View style={styles.accent} />
          <Text style={styles.title}>Projects</Text>
        </View>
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
                <Text style={[styles.textMuted, { fontWeight: 600 }]}>
                  {formatYear(p.startDate)} - {formatYear(p.endDate)}
                </Text>
              </View>
              {p.description && (
                <Text style={styles.textBody}>{p.description}</Text>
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
                {p.link && (
                  <Link src={p.link} style={[styles.chip, { color: palette.secondary }]}>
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

  return (
    <>
      <View style={styles.hero}>
        <Text style={styles.name}>{data.personalInfo.fullName || "Your Name"}</Text>
        {data.personalInfo.jobTitle && (
          <Text style={styles.subtitle}>{data.personalInfo.jobTitle}</Text>
        )}
      </View>

      <View style={styles.twoCol}>
        <View style={styles.colLeft}>
          <Personal />
          <Skills />
          <Education />
        </View>
        <View style={styles.colRight}>
          <Summary />
          <Projects />
          <Work />
        </View>
      </View>
    </>
  );
};
