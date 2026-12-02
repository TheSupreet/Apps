import { router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { ProductCard } from "@/components/ProductCard";
import { Screen } from "@/components/Screen";
import { theme } from "@/constants/theme";
import { useCart } from "@/context/CartContext";
import { getCategory, getProductsByCategory } from "@/data/catalog";

export function generateStaticParams() {
  return [
    { id: "groceries" },
    { id: "vegetables" },
    { id: "fruits" },
    { id: "dairy" },
  ];
}

function readParam(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0];
  return value;
}

export default function CategoryProductsScreen() {
  const params = useLocalSearchParams<{ id?: string | string[] }>();
  const categoryId = readParam(params.id);
  const category = categoryId ? getCategory(categoryId) : undefined;
  const items = categoryId ? getProductsByCategory(categoryId) : [];
  const { add } = useCart();

  return (
    <Screen title={category?.name ?? "Category"} onBack={() => router.back()}>
      {items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No products here</Text>
          <Text style={styles.emptyText}>
            {category
              ? "This category has no items yet."
              : "Pick a category from the list to browse products."}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace("/categories")}
            style={styles.emptyButton}
          >
            <Text style={styles.emptyButtonText}>Browse Categories</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.grid}>
            {items.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onPress={() => router.push(`/categories/product/${product.id}`)}
                onAdd={() => add(product.id, 1)}
              />
            ))}
          </View>
        </ScrollView>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    paddingBottom: 28,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 18,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 10,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.text,
    textAlign: "center",
  },
  emptyText: {
    fontSize: 15,
    color: theme.muted,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 6,
  },
  emptyButton: {
    marginTop: 4,
    backgroundColor: theme.cta,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  emptyButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});
