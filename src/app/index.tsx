import { Link } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SectionHeading } from "../components/SectionHeading";
import { theme } from "../theme";

function TaskLink({ href, title, detail }: { href: "/task1-a" | "/task1-b" | "/task2" | "/task3" | "/task4"; title: string; detail: string }) {
  return (
    <Link href={href} asChild>
      <Pressable style={({ pressed }) => [styles.link, pressed && styles.pressed]}>
        <View style={styles.linkText}>
          <Text style={styles.linkTitle}>{title}</Text>
          <Text style={styles.linkDetail}>{detail}</Text>
        </View>
        <Text style={styles.arrow}>›</Text>
      </Pressable>
    </Link>
  );
}

export default function Index() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Assignment 4</Text>
          <Text style={styles.subtitle}>React Native practice</Text>
        </View>

        <View style={styles.section}>
          <SectionHeading title="1. List performance" detail="Compare two ways to render 1,000 items." />
          <View style={styles.list}>
            <TaskLink href="/task1-a" title="1A · ScrollView" detail="Render all items" />
            <TaskLink href="/task1-b" title="1B · FlatList" detail="Render items as needed" />
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeading title="2. Flexbox layout" detail="Fixed header and footer around a scrollable story." />
          <TaskLink href="/task2" title="Open task 2" detail="View the investment story screen" />
        </View>

        <View style={styles.section}>
          <SectionHeading title="3. Platform styling" detail="iOS shadows and Android elevation." />
          <TaskLink href="/task3" title="Open task 3" detail="View the platform examples" />
        </View>

        <View style={styles.section}>
          <SectionHeading title="4. Design tokens" detail="A shared theme used by three components." />
          <TaskLink href="/task4" title="Open task 4" detail="View the themed components" />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: theme.colors.background, flex: 1 },
  content: { gap: theme.spacing.lg, padding: theme.spacing.lg, paddingBottom: theme.spacing.xl },
  header: { gap: 4, paddingBottom: theme.spacing.sm },
  title: { color: theme.colors.text, fontSize: 30, fontWeight: "800" },
  subtitle: { color: theme.colors.muted, fontSize: theme.typography.body },
  section: { gap: theme.spacing.sm },
  list: { borderTopColor: theme.colors.border, borderTopWidth: StyleSheet.hairlineWidth },
  link: { alignItems: "center", borderBottomColor: theme.colors.border, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: "row", minHeight: 58, paddingVertical: theme.spacing.sm },
  linkText: { flex: 1, gap: 3 },
  linkTitle: { color: theme.colors.text, fontSize: theme.typography.body, fontWeight: "700" },
  linkDetail: { color: theme.colors.muted, fontSize: theme.typography.caption },
  arrow: { color: theme.colors.primary, fontSize: 24, paddingLeft: theme.spacing.md },
  pressed: { opacity: 0.65 },
});
