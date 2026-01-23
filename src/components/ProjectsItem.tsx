import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function ProjectItem({ project }: any) {
  const { isDark } = useTheme();
  const styles = themedStyles(isDark);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{project.title}</Text>
      <Text style={styles.desc}>{project.description}</Text>
      <Text style={styles.tech}>{project.tech.join(", ")}</Text>
    </View>
  );
}

const themedStyles = (isDark: boolean) =>
  StyleSheet.create({
    card: {
      padding: 16,
      borderRadius: 12,
      backgroundColor: isDark ? "#1e1e1e" : "#f3f3f3",
      marginBottom: 12,
    },
    title: {
      fontWeight: "700",
      color: isDark ? "#fff" : "#000",
    },
    desc: {
      marginTop: 4,
      color: isDark ? "#ccc" : "#333",
    },
    tech: {
      marginTop: 6,
      fontSize: 12,
      color: isDark ? "#aaa" : "#555",
    },
  });
