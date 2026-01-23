import React from "react";
import { View, Text, Image } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { profileThemedStyles } from "../styles/profileCardStyles";

export default function ProfileCard() {
  const { isDark } = useTheme();
  const styles = profileThemedStyles(isDark);

  return (
    <View style={styles.container}>
      {/* Profile Image - Positioned Absolute to overlap */}
      <View style={styles.avatarContainer}>
        <Image
          source={{
            uri: isDark ? "https://thumbs2.imgbox.com/95/1e/82JiYPU3_t.png" : "https://thumbs2.imgbox.com/1e/80/LJmYGgou_t.png"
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