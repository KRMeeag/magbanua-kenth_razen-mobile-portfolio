import React from "react";
import { SafeAreaView, FlatList, View, Text, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";
import ProfileCard from "../components/ProfileCard";
import SkillsList from "../components/SkillsList";
import ContactCard from "../components/ContactCard";
import ProjectItem from "../components/ProjectsItem";
import ThemeToggle from "../components/ThemeToggle";
import { PROJECTS } from "../data/InfoData";

export default function HomePage() {
  const { isDark } = useTheme();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: isDark ? "#000" : "#fff" }]}
    >
      <FlatList
        data={PROJECTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <Text
                style={[styles.headerText, { color: isDark ? "#fff" : "#000" }]}
              >
                Portfolio
              </Text>
              <ThemeToggle />
            </View>
            <ProfileCard />
            <SkillsList />
            <ContactCard />
            <Text
              style={[styles.sectionTitle, { color: isDark ? "#fff" : "#000" }]}
            >
              Projects
            </Text>
          </View>
        }
        renderItem={({ item }) => <ProjectItem project={item} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerText: { fontSize: 22, fontWeight: "700" },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginVertical: 12,
  },
});
