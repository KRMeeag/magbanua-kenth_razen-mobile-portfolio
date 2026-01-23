import { StyleSheet } from "react-native";

export const contactThemedStyles = (isDark: boolean) =>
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
