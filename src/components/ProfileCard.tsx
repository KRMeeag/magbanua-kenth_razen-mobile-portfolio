import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function ProfileCard() {
  const { isDark } = useTheme();
  const styles = themedStyles(isDark);

  return (
    <View style={styles.card}>
      <Image
        source={require("../../assets/profile.jpg")}
        style={styles.avatar}
      />
      <Text style={styles.name}>Luna — Software Engineer</Text>
      <Text style={styles.bio}>
        Full-stack developer focused on mobile apps, ML prototypes, and systems
        work.
      </Text>
    </View>
  );
}

const themedStyles = (isDark: boolean) =>
  StyleSheet.create({
    card: {
      padding: 20,
      borderRadius: 16,
      backgroundColor: isDark ? "#111" : "#f2f2f2",
      alignItems: "center",
      marginBottom: 16,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
      marginBottom: 12,
    },
    name: {
      fontSize: 18,
      fontWeight: "700",
      color: isDark ? "#fff" : "#000",
    },
    bio: {
      marginTop: 8,
      textAlign: "center",
      color: isDark ? "#ccc" : "#333",
    },
  });
