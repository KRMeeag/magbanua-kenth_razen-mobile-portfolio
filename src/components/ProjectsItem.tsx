import React, { useState } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  LayoutAnimation, 
  Platform, 
  UIManager,
  Linking 
} from "react-native";
import { useTheme } from "../context/ThemeContext";

// Enable LayoutAnimation for Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function ProjectItem({ project }: any) {
  const { isDark } = useTheme();
  const styles = themedStyles(isDark);
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  const openLink = (url: string) => {
    if (url) Linking.openURL(url);
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      activeOpacity={0.9} 
      onPress={toggleExpand}
    >
      {/* HEADER: Title & Status */}
      <View style={styles.header}>
        <Text style={styles.title}>{project.title}</Text>
        <Text style={styles.expandIcon}>{expanded ? "−" : "+"}</Text>
      </View>

      {/* TECH CHIPS: Always visible for quick scanning */}
      <View style={styles.chipContainer}>
        {project.tech.map((tech: string, index: number) => (
          <View key={index} style={styles.chip}>
            <Text style={styles.chipText}>{tech}</Text>
          </View>
        ))}
      </View>

      {/* EXPANDABLE BODY */}
      {expanded && (
        <View style={styles.body}>
          <Text style={styles.desc}>{project.description}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const themedStyles = (isDark: boolean) => {
  const bg = isDark ? "#1e1e1e" : "#fff";
  const border = isDark ? "#333" : "#e0e0e0";
  const primary = "#007AFF"; 

  return StyleSheet.create({
    card: {
      padding: 16,
      borderRadius: 16,
      backgroundColor: bg,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: border,
      // Subtle shadow for depth
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.3 : 0.05,
      shadowRadius: 8,
      elevation: 3,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12,
    },
    title: {
      fontSize: 18,
      fontWeight: "700",
      color: isDark ? "#fff" : "#000",
    },
    expandIcon: {
      fontSize: 20,
      color: isDark ? "#888" : "#888",
      fontWeight: "300",
    },
    chipContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginBottom: 4,
    },
    chip: {
      backgroundColor: isDark ? "#333" : "#f0f2f5",
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 20,
      marginRight: 8,
      marginBottom: 8,
    },
    chipText: {
      fontSize: 12,
      fontWeight: "600",
      color: isDark ? "#ccc" : "#555",
    },
    body: {
      marginTop: 12,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: isDark ? "#333" : "#f0f0f0",
    },
    desc: {
      lineHeight: 22,
      color: isDark ? "#ccc" : "#444",
      marginBottom: 16,
    },
  });
};