import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import Animated, { FadeInDown } from "react-native-reanimated";

import { RootState } from "@/store/store";
import { clearHistory, removeEntry } from "@/store/slices/historySlice";
import { getCategoryById } from "@/constants/categories";
import { EmptyState } from "@/components/EmptyState";
import { useAppTheme } from "@/hooks/useAppTheme";
import { spacing, fontSizes, radius, categoryGradients } from "@/constants/theme";

export default function HistoryScreen() {
  const theme = useAppTheme();
  const dispatch = useDispatch();
  const entries = useSelector((state: RootState) => state.history.entries);

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <LinearGradient colors={theme.backgroundGradient} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.textPrimary }]}>History</Text>
          <View style={styles.headerActions}>
            {entries.length > 0 && (
              <Pressable onPress={() => dispatch(clearHistory())} hitSlop={8}>
                <Text style={[styles.clearText, { color: theme.danger }]}>
                  Clear all
                </Text>
              </Pressable>
            )}
            <Pressable onPress={() => router.back()} hitSlop={12}>
              <Ionicons name="close" size={24} color={theme.textPrimary} />
            </Pressable>
          </View>
        </View>

        {entries.length === 0 ? (
          <EmptyState
            theme={theme}
            icon="time-outline"
            title="No conversions yet"
            subtitle="Your recent conversions will show up here."
          />
        ) : (
          <FlatList
            data={entries}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => {
              const category = getCategoryById(item.categoryId);
              const fromUnit = category?.units.find((u) => u.id === item.fromUnitId);
              const toUnit = category?.units.find((u) => u.id === item.toUnitId);
              const gradient = category ? categoryGradients[category.id] : [theme.accent, theme.accentSecondary];
              return (
                <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 40)}>
                  <View
                    style={[
                      styles.row,
                      { backgroundColor: theme.surface, borderColor: theme.surfaceBorder },
                    ]}
                  >
                    <LinearGradient
                      colors={gradient as [string, string]}
                      style={styles.dot}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.rowText, { color: theme.textPrimary }]}>
                        {item.inputValue} {fromUnit?.symbol} → {item.outputValue}{" "}
                        {toUnit?.symbol}
                      </Text>
                      <Text style={[styles.rowMeta, { color: theme.textSecondary }]}>
                        {category?.name}
                      </Text>
                    </View>
                    <Pressable onPress={() => dispatch(removeEntry(item.id))} hitSlop={10}>
                      <Ionicons name="trash-outline" size={18} color={theme.textSecondary} />
                    </Pressable>
                  </View>
                </Animated.View>
              );
            }}
          />
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  title: {
    fontSize: fontSizes.lg,
    fontWeight: "800",
  },
  clearText: {
    fontSize: fontSizes.sm,
    fontWeight: "700",
  },
  list: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    paddingBottom: spacing.xl,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 32,
    borderRadius: 4,
  },
  rowText: {
    fontSize: fontSizes.sm,
    fontWeight: "700",
  },
  rowMeta: {
    fontSize: fontSizes.xs,
    marginTop: 2,
  },
});
