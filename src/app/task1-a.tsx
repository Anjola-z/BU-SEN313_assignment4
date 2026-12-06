import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ActionButton } from "../components/ActionButton";
import { ListRow } from "../components/ListRow";
import { theme } from "../theme";

const items = Array.from({ length: 1000 }, (_, index) => index + 1);

export default function ScrollViewList() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.kicker}>EXPERIMENT 01A  /  RENDER ALL</Text>
        <Text style={styles.title}>ScrollView</Text>
        <Text style={styles.detail}>All 1,000 records mount together. Scroll at a steady pace and watch the frame rate in the Performance Monitor.</Text>
        <Link href="/" asChild><ActionButton label="Back to tasks" onPress={() => {}} secondary /></Link>
      </View>
      <ScrollView contentContainerStyle={styles.list}>
        {items.map((item) => <ListRow key={item} item={item} />)}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: theme.colors.background, flex: 1 },
  header: { gap: theme.spacing.sm, padding: theme.spacing.md },
  kicker: { color: theme.colors.primary, fontSize: 10, fontWeight: "800", letterSpacing: 1.1 },
  title: { color: theme.colors.text, fontSize: 30, fontWeight: "900", letterSpacing: -1 },
  detail: { color: theme.colors.muted, fontSize: theme.typography.body, lineHeight: 21 },
  list: { paddingHorizontal: theme.spacing.md, paddingBottom: theme.spacing.xl },
});
