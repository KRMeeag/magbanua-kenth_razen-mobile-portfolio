import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { isDark, setIsDark } = useTheme();
  return (
    <Pressable
      style={[
        styles.button,
        { backgroundColor: isDark ? "#facc15" : "#f97316" },
      ]}
      onPress={() => setIsDark(!isDark)}
    >
      <Text style={styles.text}>{isDark ? "Light" : "Dark"}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  text: { color: "#fff", fontWeight: "600" },
});
