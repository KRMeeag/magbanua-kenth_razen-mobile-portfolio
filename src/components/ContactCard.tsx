import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function ContactCard() {
  const { isDark } = useTheme();
  const styles = themedStyles(isDark);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact</Text>
      <Text style={styles.text}>Email: your.email@example.com</Text>
      <Text style={styles.text}>GitHub: github.com/yourusername</Text>
      <Text style={styles.text}>LinkedIn: linkedin.com/in/yourusername</Text>
    </View>
  );
}

const themedStyles = (isDark: boolean) =>
  StyleSheet.create({
    container: { marginBottom: 16 },
    title: {
      fontSize: 16,
      fontWeight: "600",
      marginBottom: 6,
      color: isDark ? "#fff" : "#000",
    },
    text: { color: isDark ? "#ccc" : "#333" },
  });
