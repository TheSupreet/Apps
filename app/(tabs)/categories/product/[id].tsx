import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { QtyStepper } from "@/components/QtyStepper";
import { Screen } from "@/components/Screen";
import { formatPrice, theme } from "@/constants/theme";
import { useCart } from "@/context/CartContext";
import { getProduct, products } from "@/data/catalog";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = typeof id === "string" ? getProduct(id) : undefined;
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [added, setAdded] = useState(false);

  const preview = useMemo(() => {
    if (!product) return "";
    if (expanded || product.description.length <= 160) return product.description;
    return `${product.description.slice(0, 160).trim()}...`;
  }, [expanded, product]);

  if (!product) {
    return (
      <Screen title="Product" onBack={() => router.back()}>
        <View style={styles.missing}>
          <Text style={styles.name}>This item is unavailable.</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen title={product.name} onBack={() => router.back()}>
      <ScrollView contentContainerStyle={styles.content}>
        <Image
          source={product.image}
          style={styles.image}
          contentFit="cover"
          transition={150}
          cachePolicy="memory-disk"
        />
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.weight}>{product.weight}</Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
        <QtyStepper qty={qty} onChange={(next) => setQty(Math.max(1, next))} />
        <View style={styles.descriptionBlock}>
          <Text style={styles.descriptionTitle}>Description</Text>
          <Text style={styles.descriptionBody}>{preview}</Text>
          {product.description.length > 160 ? (
            <Pressable accessibilityRole="button" onPress={() => setExpanded((value) => !value)}>
              <Text style={styles.readMore}>{expanded ? "Show less" : "Read more.."}</Text>
            </Pressable>
          ) : null}
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            add(product.id, qty);
            setAdded(true);
          }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>{added ? "Added to Cart" : "Add to Cart"}</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 10,
    paddingBottom: 28,
  },
  image: {
    width: "100%",
    height: 240,
    borderRadius: 18,
    backgroundColor: "#F6F6F6",
    marginBottom: 6,
  },
  name: {
    color: theme.text,
    fontSize: 22,
    fontWeight: "700",
  },
  weight: {
    color: theme.muted,
    fontSize: 15,
  },
  price: {
    color: theme.text,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  descriptionBlock: {
    marginTop: 8,
    gap: 6,
  },
  descriptionTitle: {
    color: theme.text,
    fontSize: 16,
    fontWeight: "700",
  },
  descriptionBody: {
    color: theme.muted,
    fontSize: 14,
    lineHeight: 22,
  },
  readMore: {
    color: theme.cta,
    fontSize: 14,
    fontWeight: "600",
  },
  button: {
    marginTop: 12,
    height: 52,
    borderRadius: 14,
    backgroundColor: theme.cta,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  missing: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
});
