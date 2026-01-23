import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Linking,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { contactThemedStyles } from "../styles/contactCardStyles";

export default function ContactCard() {
  const { isDark } = useTheme();
  // Pass isDark to styles to handle specific borders or text colors if needed
  const styles = contactThemedStyles(isDark);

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
            <Text style={styles.cardText} numberOfLines={1}>@kenthrazenmagbanua</Text>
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
        onPress={() => openLink("https://www.linkedin.com/in/kenthrazenmagbanua/")}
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