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
import { projectsThemedStyles } from "../styles/projectsItemStyles";

// Enable LayoutAnimation for Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function ProjectItem({ project }: any) {
  const { isDark } = useTheme();
  const styles = projectsThemedStyles(isDark);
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
