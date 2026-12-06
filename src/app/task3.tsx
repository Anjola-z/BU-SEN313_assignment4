import { Link } from "expo-router";
import type { ReactNode } from "react";
import { Platform, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ActionButton } from "../components/ActionButton";
import { SectionHeading } from "../components/SectionHeading";
import { theme } from "../theme";

const platformName = Platform.OS === "ios" ? "iOS" : Platform.OS === "android" ? "Android" : "Web / other";

function PlatformCard({ platform, active, children }: { platform: string; active: boolean; children: ReactNode }) {
  return (
    <View style={[styles.card, platform === "iOS" ? styles.iosCard : styles.androidCard]}>
      <View style={styles.cardHeading}>
        <Text style={styles.cardTitle}>{platform}</Text>
        <Text style={[styles.status, active ? styles.active : styles.inactive]}>{active ? "ACTIVE PLATFORM" : "PREVIEW STYLE"}</Text>
      </View>
      <Text style={styles.cardBody}>{children}</Text>
    </View>
  );
}

export default function PlatformStyling() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <SectionHeading title="Task 3 · Platform styling" detail={`This app is running on ${platformName}. Each card below documents and applies that platform's native shadow approach.`} />
        <PlatformCard platform="iOS" active={Platform.OS === "ios"}>
          Shadow props: red shadowColor, 0 × 8 offset, 0.28 opacity, and 14 radius.
        </PlatformCard>
        <PlatformCard platform="Android" active={Platform.OS === "android"}>
          Native elevation: 12. Android draws its system elevation shadow; iOS uses its separate shadow properties above.
        </PlatformCard>
        <Text style={styles.hint}>Run this route on an iOS simulator and an Android emulator to see each native shadow rendered by its platform.</Text>
        <Link href="/" asChild><ActionButton label="Back to tasks" onPress={() => {}} secondary /></Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: theme.colors.background, flex: 1 },
  content: { gap: theme.spacing.lg, padding: theme.spacing.lg },
  card: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: 10,
    borderWidth: 1,
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  iosCard: {
    borderRadius: 20,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 14,
  },
  androidCard: { borderRadius: 4, elevation: 12 },
  cardHeading: { alignItems: "center", flexDirection: "row", justifyContent: "space-between" },
  cardTitle: { color: theme.colors.text, fontSize: theme.typography.title, fontWeight: "800" },
  status: { fontSize: 10, fontWeight: "800", letterSpacing: 0.6 },
  active: { color: theme.colors.success },
  inactive: { color: theme.colors.muted },
  cardBody: { color: theme.colors.muted, fontSize: theme.typography.body, lineHeight: 22 },
  hint: { color: theme.colors.muted, fontSize: theme.typography.caption, lineHeight: 19 },
});
