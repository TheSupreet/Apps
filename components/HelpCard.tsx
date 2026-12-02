import { Linking, Pressable, StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";

export function HelpCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Need Help?</Text>
      <Text style={styles.body}>
        our support team is ready to assist you with any questions or concerns.
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => Linking.openURL("mailto:uiuxudyant@gmail.com")}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Contact Us</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.mint,
    borderRadius: 16,
    padding: 16,
    gap: 10,
  },
  title: {
    color: theme.text,
    fontSize: 18,
    fontWeight: "700",
  },
  body: {
    color: theme.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    alignSelf: "flex-start",
    marginTop: 8,
    backgroundColor: theme.primary,
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 11,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
});
