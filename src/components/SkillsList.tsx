import React from "react";
import { View, Text } from "react-native";
import { SKILLS } from "../../assets/data/InfoData";
import { useTheme } from "../context/ThemeContext";
import { FontAwesome5 } from "@expo/vector-icons";
import { skillsThemedStyles } from "../styles/skillsListStyles";

export default function SkillsList() {
  const { isDark } = useTheme();
  const styles = skillsThemedStyles(isDark);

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

