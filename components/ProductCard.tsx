import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { formatPrice, theme } from "@/constants/theme";
import { Product } from "@/data/catalog";

type ProductCardProps = {
  product: Product;
  onPress: () => void;
  onAdd: () => void;
};

export function ProductCard({ product, onPress, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Pressable accessibilityRole="button" onPress={onPress}>
        <Image
          source={product.image}
          style={styles.image}
          contentFit="cover"
          transition={150}
          cachePolicy="memory-disk"
        />
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.weight}>{product.weight}</Text>
      </Pressable>
      <View style={styles.row}>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}
          onPress={onAdd}
          style={styles.add}
        >
          <Text style={styles.addText}>Add</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    gap: 4,
  },
  image: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 16,
    backgroundColor: "#F6F6F6",
    marginBottom: 4,
  },
  name: {
    color: theme.text,
    fontSize: 15,
    fontWeight: "700",
  },
  weight: {
    color: theme.muted,
    fontSize: 13,
  },
  row: {
    marginTop: 6,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  price: {
    flexShrink: 1,
    color: theme.text,
    fontSize: 14,
    fontWeight: "700",
  },
  add: {
    backgroundColor: theme.cta,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
    minWidth: 56,
    alignItems: "center",
  },
  addText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
});
