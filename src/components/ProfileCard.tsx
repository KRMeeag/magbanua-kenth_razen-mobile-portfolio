import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";

export default function ProfileCard() {
  const { isDark } = useTheme();
  const styles = themedStyles(isDark);

  return (
    <View style={styles.container}>
      {/* Profile Image - Positioned Absolute to overlap */}
      <View style={styles.avatarContainer}>
        <Image
          source={{
            uri: 'https://media.licdn.com/dms/image/v2/D5603AQHfLsIDLqzKeA/profile-displayphoto-crop_800_800/B56Zvo3tpJHsAM-/0/1769138478222?e=1770854400&v=beta&t=aF72vMnO9WEFcOsy5_39oZ2iVw34jnWEOFoPckjfOl8',
          }}
          style={styles.avatar}
        />
      </View>

      {/* Main Content Card */}
      <View style={styles.card}>
        <Text style={styles.name}>Kenth Razen M. Magbanua</Text>
        <Text style={styles.handle}>@krmeaag</Text>

        <View style={styles.divider} />

        {/* Info Rows (Mimicking the list in your reference image) */}
        <View style={styles.infoRow}>
          <FontAwesome5 name="university" size={14} color={styles.iconColor.color} style={{ width: 20 }} />
          <Text style={styles.infoText}>CS Student at De La Salle Lipa</Text>
        </View>

        <View style={styles.infoRow}>
          <FontAwesome5 name="code" size={14} color={styles.iconColor.color} style={{ width: 20 }} />
          <Text style={styles.infoText}>Aspiring Software Engineer</Text>
        </View>

        <View style={styles.infoRow}>
          <FontAwesome5 name="brain" size={14} color={styles.iconColor.color} style={{ width: 20 }} />
          <Text style={styles.infoText}>ML & Data Science Specialist</Text>
        </View>

        {/* Footer Section */}
        <View style={styles.footer}>
            <View style={styles.footerItem}>
                <FontAwesome5 name="map-marker-alt" size={12} color={styles.subTextColor.color} />
                <Text style={styles.footerText}> Batangas, Philippines</Text>
            </View>
            <View style={styles.footerItem}>
                <FontAwesome5 name="calendar-alt" size={12} color={styles.subTextColor.color} />
                <Text style={styles.footerText}> October 31, 2005</Text>
            </View>
        </View>
      </View>
    </View>
  );
}

const themedStyles = (isDark: boolean) =>
  StyleSheet.create({
    container: {
      alignItems: "center",
      marginBottom: 24,
      // Ensure the container has enough space at the top for the half-sticking-out image
      marginTop: 60, 
    },
    avatarContainer: {
      position: "absolute",
      top: -60, // Move up by half the image height
      zIndex: 10, // Ensure it sits on top of the card
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 5,
      elevation: 10,
    },
    avatar: {
      width: 120,
      height: 120,
      borderRadius: 30, // Squircle shape like the design
      borderWidth: 4,
      borderColor: isDark ? "#172a45" : "#fff", // Match card bg or white
    },
    card: {
      width: "100%",
      paddingTop: 70, // Push content down to clear the avatar
      paddingBottom: 24,
      paddingHorizontal: 20,
      borderRadius: 30,
      // The "Gradient" substitute:
      backgroundColor: isDark ? "#172a45" : "#e3f2fd", // Deep Navy vs Light Blue
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 5,
    },
    name: {
      fontSize: 20,
      fontWeight: "800",
      color: isDark ? "#fff" : "#102a43",
      textAlign: "center",
    },
    handle: {
      fontSize: 14,
      fontWeight: "600",
      color: isDark ? "rgba(255,255,255,0.6)" : "rgba(16, 42, 67, 0.6)",
      marginTop: 2,
      marginBottom: 16,
    },
    divider: {
        height: 1,
        width: "80%",
        backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)",
        marginBottom: 16,
    },
    infoRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 8,
      width: "100%",
      // Centering the row content slightly looks better
      justifyContent: "center", 
    },
    iconColor: {
        color: isDark ? "#64ffda" : "#2D8CFF", // Teal for dark mode, Blue for light
    },
    infoText: {
      fontSize: 14,
      color: isDark ? "#ccc" : "#334e68",
      marginLeft: 8,
      fontWeight: "500",
    },
    subTextColor: {
        color: isDark ? "#8892b0" : "#829ab1",
    },
    footer: {
        flexDirection: 'row',
        marginTop: 20,
        gap: 16,
        opacity: 0.8
    },
    footerItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    footerText: {
        fontSize: 12,
        color: isDark ? "#8892b0" : "#829ab1",
        marginLeft: 4,
    }
  });