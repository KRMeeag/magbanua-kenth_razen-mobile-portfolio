import { StyleSheet } from "react-native";

export const skillsThemedStyles = (isDark: boolean) =>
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
      flexWrap: "wrap",         
      gap: 8,                    
    },

    skill: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 12,
      paddingVertical: 6,
      backgroundColor: isDark ? "#222" : "#e0e0e0",
      borderRadius: 20,
      alignSelf: "flex-start",   
    },

    skillText: {
      color: isDark ? "#fff" : "#000",
    },

    iconColor: {
      color: isDark ? "#64ffda" : "#2D8CFF",
    },
  });
