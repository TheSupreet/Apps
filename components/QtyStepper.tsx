import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";

type QtyStepperProps = {
  qty: number;
  onChange: (qty: number) => void;
};

export function QtyStepper({ qty, onChange }: QtyStepperProps) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Decrease quantity"
        onPress={() => onChange(qty - 1)}
        style={styles.minus}
      >
        <Text style={styles.minusText}>−</Text>
      </Pressable>
      <Text style={styles.qty}>{qty}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Increase quantity"
        onPress={() => onChange(qty + 1)}
        style={styles.plus}
      >
        <Text style={styles.plusText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "stretch",
    backgroundColor: theme.stepper,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 16,
  },
  minus: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.background,
  },
  plus: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.cta,
  },
  minusText: {
    color: theme.text,
    fontSize: 22,
    fontWeight: "600",
    lineHeight: 24,
  },
  plusText: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "600",
    lineHeight: 24,
  },
  qty: {
    flex: 1,
    textAlign: "center",
    color: theme.text,
    fontSize: 16,
    fontWeight: "700",
  },
});
