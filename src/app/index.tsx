import { router } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";

import { categories } from "@/constants/categories";
import { CategoryCard } from "@/components/CategoryCard";
import { AnimatedPressable } from "@/components/AnimatedPressable";
import { useAppTheme } from "@/hooks/useAppTheme";
import { spacing, fontSizes, radius } from "@/constants/theme";

export default function HomeScreen() {
  const theme = useAppTheme();

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <LinearGradient
        colors={theme.backgroundGradient}
        style={StyleSheet.absoluteFill}
      />
      {/* decorative glow blobs */}
      <View pointerEvents="none" style={[styles.blob, styles.blobA, { backgroundColor: theme.accent }]} />
      <View pointerEvents="none" style={[styles.blob, styles.blobB, { backgroundColor: theme.accentSecondary }]} />

      <SafeAreaView style={styles.container} edges={["top"]}>
        <Animated.View entering={FadeIn.duration(400)} style={styles.header}>
          <View>
            <Text style={[styles.eyebrow, { color: theme.accentSecondary }]}>
              WELCOME
            </Text>
            <Text style={[styles.title, { color: theme.textPrimary }]}>
              SmartConvert
            </Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              {categories.length} categories · instant results
            </Text>
          </View>

          <View style={styles.headerActions}>
            <AnimatedPressable onPress={() => router.push("/history")}>
              <View
                style={[
                  styles.iconButton,
                  { backgroundColor: theme.surface, borderColor: theme.surfaceBorder },
                ]}
              >
                <Ionicons name="time-outline" size={19} color={theme.textPrimary} />
              </View>
            </AnimatedPressable>
            <AnimatedPressable onPress={() => router.push("/settings")}>
              <View
                style={[
                  styles.iconButton,
                  { backgroundColor: theme.surface, borderColor: theme.surfaceBorder },
                ]}
              >
                <Ionicons name="settings-outline" size={19} color={theme.textPrimary} />
              </View>
            </AnimatedPressable>
          </View>
        </Animated.View>

        <FlatList
          data={categories}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ gap: spacing.md }}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <CategoryCard
              category={item}
              theme={theme}
              index={index}
              onPress={() => router.push(`/category/${item.id}`)}
            />
          )}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  blob: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    opacity: 0.16,
  },
  blobA: {
    top: -80,
    right: -60,
  },
  blobB: {
    top: 260,
    left: -100,
    opacity: 0.12,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
  },
  eyebrow: {
    fontSize: fontSizes.xs,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 2,
  },
  title: {
    fontSize: fontSizes.xxl,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: fontSizes.sm,
    marginTop: 4,
  },
  headerActions: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  grid: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
});
