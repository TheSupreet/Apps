import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { CategoryGrid } from "@/components/CategoryGrid";
import { Screen } from "@/components/Screen";
import { theme } from "@/constants/theme";

export default function HomeScreen() {
  return (
    <Screen title="Home">
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.title}>Fresh picks for today</Text>
          <Text style={styles.body}>
            Browse categories and fill your cart with groceries, fruit, and dairy.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push("/categories")}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Shop Categories</Text>
          </Pressable>
        </View>
        <Text style={styles.section}>Categories</Text>
        <CategoryGrid />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: 16,
    gap: 16,
    paddingBottom: 28,
  },
  hero: {
    gap: 10,
    marginBottom: 4,
  },
  title: {
    color: theme.text,
    fontSize: 24,
    fontWeight: "700",
  },
  body: {
    color: theme.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  button: {
    marginTop: 4,
    alignSelf: "flex-start",
    backgroundColor: theme.cta,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  section: {
    color: theme.text,
    fontSize: 18,
    fontWeight: "700",
  },
});
