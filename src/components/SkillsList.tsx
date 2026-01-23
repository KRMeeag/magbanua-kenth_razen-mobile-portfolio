import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SKILLS } from "../data/InfoData";
import { useTheme } from "../context/ThemeContext";
import { FontAwesome5 } from "@expo/vector-icons";

export default function SkillsList() {
  const { isDark } = useTheme();
  const styles = themedStyles(isDark);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Skills</Text>

      <View style={styles.skillsWrapper}>
        {SKILLS.map((item) => (
          <View key={item.id} style={styles.skill}>
            <FontAwesome5
              name={item.icon}
              size={14}
              color={styles.iconColor.color}
              style={{ marginRight: 6 }}
            />
            <Text style={styles.skillText}>{item.skill}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const themedStyles = (isDark: boolean) =>
  StyleSheet.create({
    container: { marginBottom: 16 },

    title: {
      fontSize: 20,
      fontWeight: "600",
      marginBottom: 8,
      color: isDark ? "#fff" : "#000",
    },

    skillsWrapper: {
      flexDirection: "row",
      flexWrap: "wrap",          // 🔑 enables wrapping
      gap: 8,                    // RN 0.71+ (Expo supports this)
    },

    skill: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 12,
      paddingVertical: 6,
      backgroundColor: isDark ? "#222" : "#e0e0e0",
      borderRadius: 20,
      alignSelf: "flex-start",   // 🔑 prevents stretching
    },

    skillText: {
      color: isDark ? "#fff" : "#000",
    },

    iconColor: {
      color: isDark ? "#64ffda" : "#2D8CFF",
    },
  });
