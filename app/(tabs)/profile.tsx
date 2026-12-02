import { StyleSheet, Text, View } from "react-native";

import { Screen } from "@/components/Screen";
import { formatPrice, theme } from "@/constants/theme";
import { useCart } from "@/context/CartContext";
import { getProduct } from "@/data/catalog";

export default function ProfileScreen() {
  const { lines, count } = useCart();
  const subtotal = lines.reduce((sum, line) => {
    const product = getProduct(line.productId);
    return product ? sum + product.price * line.qty : sum;
  }, 0);

  return (
    <Screen title="Profile">
      <View style={styles.content}>
        <Text style={styles.title}>Your profile</Text>
        <Text style={styles.body}>Cart items: {count}</Text>
        <Text style={styles.body}>Cart total: {formatPrice(subtotal)}</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    gap: 8,
  },
  title: {
    color: theme.text,
    fontSize: 20,
    fontWeight: "700",
  },
  body: {
    color: theme.muted,
    fontSize: 15,
    lineHeight: 22,
  },
});
