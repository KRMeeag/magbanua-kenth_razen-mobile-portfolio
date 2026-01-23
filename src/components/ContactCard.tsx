import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function ContactCard() {
  const { isDark } = useTheme();
  const styles = themedStyles(isDark);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact</Text>
      <Text style={styles.text}>Email: kenthrazenmagbanua@gmail.com</Text>
      <Text style={styles.text}>GitHub: github.com/krmeaag</Text>
      <Text style={styles.text}>LinkedIn: linkedin.com/in/kenthrazenmagbanua</Text>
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
