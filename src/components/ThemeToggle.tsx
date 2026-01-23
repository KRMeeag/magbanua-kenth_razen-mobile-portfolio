import React from "react";
import { Pressable } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Feather } from "@expo/vector-icons";
import { themeStyles } from "../styles/themeToggleStyles";

export default function ThemeToggle() {
  const { isDark, setIsDark } = useTheme();
  return (
    <Pressable onPress={() => setIsDark(!isDark)}>
      <Feather
        name={isDark ? "moon" : "sun"}
        style={[themeStyles.button, { color: isDark ? "#fff" : "#102a43" }]}
        size={20}
      />
    </Pressable>
  );
}


