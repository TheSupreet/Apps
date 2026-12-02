import { Image } from "expo-image";
import { Pressable, StyleSheet, Text } from "react-native";

import { theme } from "@/constants/theme";
import { Category } from "@/data/catalog";

type CategoryCardProps = {
  category: Category;
  onPress: () => void;
};

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.card}>
      <Image
        source={category.image}
        style={styles.image}
        contentFit="cover"
        transition={150}
        cachePolicy="memory-disk"
      />
      <Text style={styles.name}>{category.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    gap: 8,
  },
  image: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 18,
    backgroundColor: theme.mint,
  },
  name: {
    color: theme.text,
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
  },
});
