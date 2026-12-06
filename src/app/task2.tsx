import { Link, Stack } from "expo-router";
import { SymbolView } from "expo-symbols";
import { StatusBar } from "expo-status-bar";
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../theme";

const tabs = [
  { label: "Home", ios: "square.grid.2x2.fill", android: "dashboard" },
  { label: "Energy", ios: "bolt.fill", android: "bolt" },
  { label: "Invest", ios: "tree.fill", android: "forest" },
  { label: "Feed", ios: "newspaper.fill", android: "feed" },
] as const;

export default function Task2Screen() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="light" />
      <SafeAreaView style={styles.screen}>
        <View style={styles.summary}>
          <View style={styles.summaryCopy}>
            <View style={styles.growthPill}>
              <Text style={styles.growthText}>↗ 5.041% aggregated increase</Text>
            </View>
            <Text style={styles.summaryLabel}>Total investment</Text>
            <Text style={styles.amount}>$4,251.56</Text>
          </View>
          <Image source={require("../../assets/images/first.png")} resizeMode="contain" style={styles.growthImage} />
        </View>

        <ScrollView
          style={styles.body}
          contentContainerStyle={styles.bodyContent}
          showsVerticalScrollIndicator={false}
        >
          <ImageBackground
            source={require("../../assets/images/stufforsecondscreen.png")}
            resizeMode="cover"
            style={styles.feature}
            imageStyle={styles.featureImage}
          >
            <View style={styles.featureContent}>
              <Link href="/" asChild>
                <Pressable style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
                  <Text style={styles.backArrow}>‹</Text>
                </Pressable>
              </Link>

              <View style={styles.featureBottom}>
                <Text style={styles.headline}>Creating energy hurricanes in the environment.</Text>
                <View style={styles.progressTrack}>
                  <View style={styles.progressActive} />
                  <View style={styles.progressRest} />
                </View>
              </View>
            </View>
          </ImageBackground>

        </ScrollView>

        <View style={styles.footer}>
          {tabs.map((tab) => (
            <View key={tab.label} style={styles.tab}>
              <SymbolView
                name={{ ios: tab.ios, android: tab.android, web: tab.android }}
                tintColor={tab.label === "Feed" ? theme.colors.text : theme.colors.inactive}
                size={25}
                style={styles.tabIcon}
              />
              <Text style={[styles.tabLabel, tab.label === "Feed" && styles.activeTab]}>{tab.label}</Text>
            </View>
          ))}
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: theme.colors.background, flex: 1, paddingHorizontal: 14 },
  summary: {
    alignItems: "center",
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: 26,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
    minHeight: 142,
    overflow: "hidden",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  summaryCopy: { flex: 1, gap: 8 },
  growthPill: { alignSelf: "flex-start", backgroundColor: "#40564A", borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5 },
  growthText: { color: theme.colors.primary, fontSize: 12, fontWeight: "600" },
  summaryLabel: { color: theme.colors.text, fontSize: 15 },
  amount: { color: theme.colors.text, fontSize: 27, fontWeight: "800", letterSpacing: -0.5 },
  growthImage: { height: 104, width: 106 },
  body: { flex: 1 },
  bodyContent: { flexGrow: 1, paddingBottom: 18 },
  feature: { flex: 1, minHeight: 900, overflow: "hidden" },
  featureImage: { borderRadius: 28 },
  featureContent: { flex: 1, justifyContent: "space-between", padding: 20 },
  backButton: { alignItems: "center", backgroundColor: "rgba(80, 76, 59, 0.72)", borderRadius: 28, height: 52, justifyContent: "center", width: 52 },
  backArrow: { color: theme.colors.text, fontSize: 38, fontWeight: "300", lineHeight: 43, marginTop: -4 },
  featureBottom: { alignItems: "flex-end", flexDirection: "row", gap: 14 },
  headline: { color: theme.colors.text, flex: 1, fontSize: 35, fontWeight: "900", letterSpacing: -1.1, lineHeight: 39 },
  progressTrack: { alignItems: "center", backgroundColor: "rgba(255,255,255,0.38)", borderRadius: 3, flexDirection: "column", height: 170, overflow: "hidden", width: 4 },
  progressActive: { backgroundColor: theme.colors.text, height: 48, width: 4 },
  progressRest: { flex: 1 },
  footer: { alignItems: "center", backgroundColor: theme.colors.background, flexDirection: "row", justifyContent: "space-around", minHeight: 76, paddingTop: 8 },
  tab: { alignItems: "center", flex: 1, gap: 4 },
  tabIcon: { height: 25, width: 25 },
  tabLabel: { color: theme.colors.inactive, fontSize: 12 },
  activeTab: { color: theme.colors.text },
  pressed: { opacity: 0.7 },
});
