import { StyleSheet, Text, View } from "react-native";
import { theme } from "../theme";

export function ListRow({ item }: { item: number }) {
  return (
    <View style={styles.row}>
      <Text style={styles.number}>{String(item).padStart(3, "0")}</Text>
      <Text style={styles.title}>Record {String(item).padStart(3, "0")}</Text>
      <View style={styles.marker} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: "center", borderBottomColor: theme.colors.border, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: "row", gap: theme.spacing.md, minHeight: 54, paddingHorizontal: theme.spacing.sm },
  number: { color: theme.colors.primary, fontSize: theme.typography.caption, fontVariant: ["tabular-nums"], fontWeight: "800", width: 34 },
  title: { color: theme.colors.text, flex: 1, fontSize: theme.typography.body, fontWeight: "600" },
  marker: { backgroundColor: theme.colors.primary, height: 5, width: 5 },
});
