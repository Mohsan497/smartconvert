import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import Animated, { FadeInDown } from "react-native-reanimated";

import { RootState } from "@/store/store";
import {
  setThemePreference,
  ThemePreference,
} from "@/store/slices/settingsSlice";
import { useAppTheme } from "@/hooks/useAppTheme";
import { spacing, fontSizes, radius } from "@/constants/theme";

const OPTIONS: { id: ThemePreference; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { id: "auto", label: "Automatic", icon: "phone-portrait-outline" },
  { id: "light", label: "Light", icon: "sunny-outline" },
  { id: "dark", label: "Dark", icon: "moon-outline" },
];

export default function SettingsScreen() {
  const theme = useAppTheme();
  const dispatch = useDispatch();
  const preference = useSelector(
    (state: RootState) => state.settings.themePreference
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <LinearGradient colors={theme.backgroundGradient} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.textPrimary }]}>Settings</Text>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Ionicons name="close" size={24} color={theme.textPrimary} />
          </Pressable>
        </View>

        <Animated.View entering={FadeInDown.delay(40)}>
          <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>
            Appearance
          </Text>
          <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.surfaceBorder }]}>
            {OPTIONS.map((option, index) => {
              const selected = preference === option.id;
              return (
                <Pressable
                  key={option.id}
                  onPress={() => dispatch(setThemePreference(option.id))}
                  style={[
                    styles.row,
                    index !== OPTIONS.length - 1 && {
                      borderBottomWidth: 1,
                      borderBottomColor: theme.surfaceBorder,
                    },
                  ]}
                >
                  <View style={styles.rowLeft}>
                    <Ionicons name={option.icon} size={18} color={theme.textPrimary} />
                    <Text style={[styles.rowLabel, { color: theme.textPrimary }]}>
                      {option.label}
                    </Text>
                  </View>
                  {selected && (
                    <Ionicons name="checkmark-circle" size={20} color={theme.accent} />
                  )}
                </Pressable>
              );
            })}
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(100)}>
          <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>About</Text>
          <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.surfaceBorder }]}>
            <View style={styles.row}>
              <Text style={[styles.rowLabel, { color: theme.textPrimary }]}>Version</Text>
              <Text style={[styles.rowValue, { color: theme.textSecondary }]}>1.0.0</Text>
            </View>
          </View>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: spacing.lg },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: fontSizes.lg,
    fontWeight: "800",
  },
  sectionLabel: {
    fontSize: fontSizes.xs,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  card: {
    borderWidth: 1,
    borderRadius: radius.md,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  rowLabel: {
    fontSize: fontSizes.sm,
    fontWeight: "700",
  },
  rowValue: {
    fontSize: fontSizes.sm,
  },
});
