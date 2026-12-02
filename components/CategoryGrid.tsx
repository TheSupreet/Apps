import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

import { CategoryCard } from "@/components/CategoryCard";
import { categories } from "@/data/catalog";

export function CategoryGrid() {
  return (
    <View style={styles.grid}>
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
          onPress={() => router.push(`/categories/${category.id}`)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 16,
  },
});
