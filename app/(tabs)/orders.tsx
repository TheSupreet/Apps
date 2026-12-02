import { StyleSheet, Text, View } from "react-native";

import { Screen } from "@/components/Screen";
import { theme } from "@/constants/theme";

export default function OrdersScreen() {
  return (
    <Screen title="Orders">
      <View style={styles.content}>
        <Text style={styles.title}>No orders yet</Text>
        <Text style={styles.body}>When you place an order, it will show up here.</Text>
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
