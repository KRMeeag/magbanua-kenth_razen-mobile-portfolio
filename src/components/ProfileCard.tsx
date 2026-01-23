import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function ProfileCard() {
  const { isDark } = useTheme();
  const styles = themedStyles(isDark);

  return (
    <View style={styles.card}>
      <Image
        source={{
          uri: 'https://media.licdn.com/dms/image/v2/D5603AQHfLsIDLqzKeA/profile-displayphoto-crop_800_800/B56Zvo3tpJHsAM-/0/1769138478222?e=1770854400&v=beta&t=aF72vMnO9WEFcOsy5_39oZ2iVw34jnWEOFoPckjfOl8',
        }}
        style={styles.avatar}
      />
      <Text style={styles.name}>Kenth Razen M. Magbanua</Text>
      <Text style={styles.bio}>
        Hello! I am a 3rd Year Computer Science Student at De La Salle Lipa. I am an aspiring software engineer with a specialization of integrating data science insights through machine learning.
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
