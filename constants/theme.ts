export const theme = {
  header: "#ffd700",
  background: "#FFFFFF",
  text: "#2C292C",
  muted: "#6C6C6C",
  primary: "#5dbe7e",
  secondary: "#ffd700",
  cta: "#ff7f3c",
  mint: "#E8F7EE",
  line: "#E6E6E6",
  stepper: "#F2F2F2",
  pillText: "#FFFFFF",
};

export function formatPrice(value: number) {
  return `₹ ${Math.round(value)}`;
}
