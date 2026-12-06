import { Link } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ActionButton } from "../components/ActionButton";
import { ListRow } from "../components/ListRow";
import { theme } from "../theme";

const items = Array.from({ length: 1000 }, (_, index) => index + 1);

export default function FlatListScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={items}
        keyExtractor={(item) => String(item)}
        renderItem={({ item }) => <ListRow item={item} />}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.kicker}>EXPERIMENT 01B  /  VIRTUALIZED</Text>
            <Text style={styles.title}>FlatList</Text>
            <Text style={styles.detail}>Rows mount as they enter the render window. Repeat the same scroll and compare frame rate with 01A.</Text>
            <Link href="/" asChild><ActionButton label="Back to tasks" onPress={() => {}} secondary /></Link>
          </View>
        }
        initialNumToRender={12}
        windowSize={7}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: theme.colors.background, flex: 1 },
  header: { gap: theme.spacing.sm, paddingBottom: theme.spacing.md },
  kicker: { color: theme.colors.primary, fontSize: 10, fontWeight: "800", letterSpacing: 1.1 },
  title: { color: theme.colors.text, fontSize: 30, fontWeight: "900", letterSpacing: -1 },
  detail: { color: theme.colors.muted, fontSize: theme.typography.body, lineHeight: 21 },
  list: { padding: theme.spacing.md, paddingBottom: theme.spacing.xl },
});
