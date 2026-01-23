import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { SKILLS } from "../data/InfoData";
import { useTheme } from "../context/ThemeContext";

export default function SkillsList() {
  const { isDark } = useTheme();
  const styles = themedStyles(isDark);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Skills</Text>
      <FlatList
        data={SKILLS}
        keyExtractor={(item) => item}
        numColumns={3}
        columnWrapperStyle={{ gap: 3 }}
        contentContainerStyle={{ gap: 3 }}
        renderItem={({ item }) => (
          <View style={styles.skill}>
            <Text style={styles.skillText}>{item}</Text>
          </View>
        )}
      />
    </View>
  );
}

const themedStyles = (isDark: boolean) =>
  StyleSheet.create({
    container: { marginBottom: 16 },
    title: {
      fontSize: 16,
      fontWeight: "600",
      marginBottom: 8,
      color: isDark ? "#fff" : "#000",
    },
    skill: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      backgroundColor: isDark ? "#222" : "#e0e0e0",
      borderRadius: 20,
      marginRight: 8,
      marginTop: 8,
      alignSelf: "flex-start",
    },
    skillText: { color: isDark ? "#fff" : "#000" },
  });
