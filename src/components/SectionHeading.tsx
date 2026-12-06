import { StyleSheet, Text, View } from "react-native";
import { theme } from "../theme";

export function SectionHeading({ title, detail }: { title: string; detail: string }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.titleRow}>
        <View style={styles.rule} />
        <Text style={styles.title}>{title}</Text>
      </View>
      <Text style={styles.detail}>{detail}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: theme.spacing.sm },
  titleRow: { alignItems: "center", flexDirection: "row", gap: theme.spacing.sm },
  rule: { backgroundColor: theme.colors.primary, height: 18, width: 3 },
  title: { color: theme.colors.text, fontSize: 18, fontWeight: "800", letterSpacing: -0.3 },
  detail: { color: theme.colors.muted, fontSize: theme.typography.body, lineHeight: 21 },
});
