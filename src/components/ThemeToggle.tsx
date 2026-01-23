import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Feather } from "@expo/vector-icons";

export default function ThemeToggle() {
  const { isDark, setIsDark } = useTheme();
  return (
    <Pressable onPress={() => setIsDark(!isDark)}>
      <Feather
        name={isDark ? "moon" : "sun"}
        style={[styles.button, { color: isDark ? "#fff" : "#102a43" }]}
        size={20}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
});
