import { StyleSheet } from "react-native";

export const profileThemedStyles = (isDark: boolean) =>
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
      justifyContent: "center", 
    },
    iconColor: {
        color: isDark ? "#64ffda" : "#2D8CFF", 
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