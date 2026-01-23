import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";

export default function ContactCard() {
  const { isDark } = useTheme();
  // Pass isDark to styles to handle specific borders or text colors if needed
  const styles = themedStyles(isDark);

  const openLink = (url: string) =>
    Linking.openURL(url).catch((err) =>
      console.error("Couldn't load page", err),
    );

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Contact</Text>

      {/* Top Row: Email and Facebook */}
      <View style={styles.row}>
        {/* Email Card - Wider (flex: 1.5) */}
        <TouchableOpacity
          style={[styles.card, styles.cardEmail]}
          onPress={() => openLink("mailto:kenthrazenmagbanua@gmail.com")}
        >
          <View style={styles.cardHeader}>
            <View style={styles.iconContainer}>
              <FontAwesome5 name="envelope" size={24} color="#fff" />
            </View>
            <FontAwesome5
              name="external-link-alt"
              size={14}
              color="rgba(255,255,255,0.6)"
            />
          </View>
          <View>
            <Text style={styles.cardTitle}>Email</Text>
            <Text style={styles.cardText} numberOfLines={1}>
              kenthrazenmagbanua@gmail.com
            </Text>
          </View>
        </TouchableOpacity>

        {/* Facebook Card - Narrower (flex: 1) */}
        <TouchableOpacity
          style={[styles.card, styles.cardFb]}
          onPress={() => openLink("https://facebook.com/kenthrazenmagbanua")}
        >
          <View style={styles.cardHeader}>
            <View style={styles.iconContainer}>
              <FontAwesome5 name="facebook-f" size={24} color="#fff" />
            </View>
            <FontAwesome5
              name="external-link-alt"
              size={14}
              color="rgba(255,255,255,0.6)"
            />
          </View>
          <View>
            <Text style={styles.cardTitle}>Facebook</Text>
            <Text style={styles.cardText}>@kenthrazenmagbanua</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Bottom Row: GitHub (Full Width) */}
      <TouchableOpacity
        style={[styles.card, styles.cardGithub]}
        onPress={() => openLink("https://github.com/krmeeag")}
      >
        <View style={styles.cardHeader}>
          <View style={styles.githubHeaderLeft}>
            <FontAwesome5 name="github" size={28} color="#fff" />
            {/* "Follow" Badge specific to the design */}
            <View style={styles.followBadge}>
              <Text style={styles.followText}>Follow</Text>
            </View>
          </View>
          <FontAwesome5
            name="external-link-alt"
            size={14}
            color="rgba(255,255,255,0.6)"
          />
        </View>
        <View>
          <Text style={styles.cardTitle}>GitHub</Text>
          <Text style={styles.cardText}>github.com/krmeeag</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, styles.cardLinkedin, { marginTop: 12 }]}
      >
        <View style={styles.cardHeader}>
          <FontAwesome5 name="linkedin-in" size={24} color="#fff" />
          <FontAwesome5
            name="external-link-alt"
            size={14}
            color="rgba(255,255,255,0.6)"
          />
        </View>
        <View>
          <Text style={styles.cardTitle}>LinkedIn</Text>
          <Text style={styles.cardText}>in/kenthrazenmagbanua</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const themedStyles = (isDark: boolean) =>
  StyleSheet.create({
    container: {
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "700",
      marginBottom: 12,
      color: isDark ? "#fff" : "#000",
    },
    row: {
      flexDirection: "row",
      gap: 12, // Requires React Native 0.71+, use marginLeft on the second item if older
      marginBottom: 12,
    },
    card: {
      borderRadius: 24,
      padding: 16,
      justifyContent: "space-between",
      height: 140,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 4.65,
      elevation: 8,
    },
    // Specific Card Colors (Approximations of the gradients)
    cardEmail: {
      flex: 1.5, // Takes up approx 60% of the row
      backgroundColor: "#102a43", // Dark Blue
    },
    cardFb: {
      flex: 1, // Takes up approx 40% of the row
      backgroundColor: "#2D8CFF", // Bright Blue
    },
    cardGithub: {
      width: "100%",
      backgroundColor: "#171717", // Very Dark Grey/Black
      height: 120, // Slightly shorter if desired
    },
    cardLinkedin: {
      backgroundColor: "#0077b5",
      height: 100,
    },
    // Inner Content Styles
    cardHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },
    iconContainer: {
      // Optional: add background shape behind icon if strictly following the 3D look
    },
    cardTitle: {
      fontSize: 16,
      fontWeight: "700",
      color: "#fff",
      marginTop: 8,
    },
    cardText: {
      fontSize: 12,
      color: "rgba(255,255,255,0.7)",
      marginTop: 2,
    },
    // Github Specific
    githubHeaderLeft: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    followBadge: {
      backgroundColor: "#333",
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 8,
    },
    followText: {
      color: "#fff",
      fontSize: 12,
      fontWeight: "600",
    },
  });
