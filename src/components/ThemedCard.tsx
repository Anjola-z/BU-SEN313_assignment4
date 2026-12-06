import { StyleSheet, View, type ViewProps } from "react-native";
import { theme } from "../theme";

export function ThemedCard({ style, ...props }: ViewProps) {
  return <View {...props} style={[styles.card, style]} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: 10,
    borderWidth: 1,
    padding: theme.spacing.lg,
  },
});
