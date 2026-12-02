import { ScrollView, StyleSheet } from "react-native";

import { CategoryGrid } from "@/components/CategoryGrid";
import { HelpCard } from "@/components/HelpCard";
import { Screen } from "@/components/Screen";

export default function CategoriesScreen() {
  return (
    <Screen title="Categories">
      <ScrollView contentContainerStyle={styles.content}>
        <CategoryGrid />
        <HelpCard />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: 16,
    gap: 20,
    paddingBottom: 28,
  },
});
