import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ActionButton } from "../components/ActionButton";
import { SectionHeading } from "../components/SectionHeading";
import { ThemedCard } from "../components/ThemedCard";
import { theme } from "../theme";

export default function DesignTokens() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <SectionHeading title="Task 4 · Design tokens" detail="A theme file to control color, spacing, type scale, and corrner radii." />
        <ThemedCard style={styles.card}>
          <Text style={styles.cardTitle}>Three themed components</Text>
          <Text style={styles.copy}>ActionButton uses theme colors and radius. SectionHeading uses theme typography and spacing. ThemedCard uses surface, border, spacing, and radius tokens.</Text>
          <View style={styles.swatches}>
            <View style={[styles.swatch, { backgroundColor: theme.colors.primary }]} />
            <View style={[styles.swatch, { backgroundColor: theme.colors.primarySoft }]} />
            <View style={[styles.swatch, { backgroundColor: theme.colors.background }]} />
            <Text style={styles.tokenLabel}>Primary · Primary soft · Background</Text>
          </View>
        </ThemedCard>
        <SectionHeading title="Current spacing scale" detail={`xs ${theme.spacing.xs} · sm ${theme.spacing.sm} · md ${theme.spacing.md} · lg ${theme.spacing.lg} · xl ${theme.spacing.xl}`} />
        <ActionButton label="Themed primary action" onPress={() => {}} />
        <ActionButton label="Themed secondary action" onPress={() => {}} secondary />
        <Link href="/" asChild><ActionButton label="Back to tasks" onPress={() => {}} secondary /></Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: theme.colors.background, flex: 1 },
  content: { gap: theme.spacing.lg, padding: theme.spacing.lg },
  card: { gap: theme.spacing.md },
  cardTitle: { color: theme.colors.text, fontSize: theme.typography.title, fontWeight: "800" },
  copy: { color: theme.colors.muted, fontSize: theme.typography.body, lineHeight: 23 },
  swatches: { alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm },
  swatch: { borderColor: theme.colors.border, borderRadius: 99, borderWidth: 1, height: 25, width: 25 },
  tokenLabel: { color: theme.colors.muted, fontSize: theme.typography.caption },
});
