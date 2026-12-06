import { Pressable, StyleSheet, Text } from "react-native";
import { theme } from "../theme";

type Props = { label: string; onPress: () => void; secondary?: boolean };

export function ActionButton({ label, onPress, secondary = false }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, secondary && styles.secondary, pressed && styles.pressed]}
    >
      <Text style={[styles.label, secondary && styles.secondaryLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: theme.colors.primary,
    borderRadius: 8,
    minHeight: 46,
    justifyContent: "center",
    paddingHorizontal: theme.spacing.lg,
  },
  secondary: { backgroundColor: "transparent", borderColor: theme.colors.border, borderWidth: 1 },
  label: { color: "#111111", fontSize: theme.typography.body, fontWeight: "800", letterSpacing: 0.2 },
  secondaryLabel: { color: theme.colors.primary },
  pressed: { opacity: 0.62, transform: [{ scale: 0.98 }] },
});
