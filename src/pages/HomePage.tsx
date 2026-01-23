import React from "react";
import { SafeAreaView, FlatList, View, Text, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";
import ProfileCard from "../components/ProfileCard";
import SkillsList from "../components/SkillsList";
import ContactCard from "../components/ContactCard";
import ProjectItem from "../components/ProjectsItem";
import ThemeToggle from "../components/ThemeToggle";
import { PROJECTS } from "../../assets/data/InfoData";
import { homeStyles } from "../styles/homepageStyles";

export default function HomePage() {
  const { isDark } = useTheme();

  return (
    <SafeAreaView
      style={[homeStyles.container, { backgroundColor: isDark ? "#000" : "#F3F4F6" }]}
    >
      <FlatList
        data={PROJECTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={homeStyles.content}
        ListHeaderComponent={
          <View>
            <View style={homeStyles.header}>
              <Text
                style={[homeStyles.headerText, { color: isDark ? "#fff" : "#000" }]}
              >
                Welcome!
              </Text>
              <ThemeToggle />
            </View>
            <ProfileCard />
            <SkillsList />
            <ContactCard />
            <Text
              style={[homeStyles.sectionTitle, { color: isDark ? "#fff" : "#000" }]}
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

