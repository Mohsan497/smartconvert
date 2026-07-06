import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

import { UnitDefinition } from "@/types";
import { AppTheme, radius, spacing, fontSizes } from "@/constants/theme";
import { AnimatedPressable } from "@/components/AnimatedPressable";

type Props = {
  label: string;
  unit: UnitDefinition;
  value: string;
  editable: boolean;
  theme: AppTheme;
  accentColor: string;
  onChangeValue?: (text: string) => void;
  onPressUnit: () => void;
};

export function ConversionCard({
  label,
  unit,
  value,
  editable,
  theme,
  accentColor,
  onChangeValue,
  onPressUnit,
}: Props) {
  const handleCopy = async () => {
    if (!value) return;
    await Clipboard.setStringAsync(value);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.surface, borderColor: theme.surfaceBorder },
      ]}
    >
      <BlurView
        intensity={theme.mode === "dark" ? 30 : 40}
        tint={theme.mode}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.contentRow}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>
          {label}
        </Text>

        <View style={styles.row}>
          {editable ? (
            <TextInput
              value={value}
              onChangeText={onChangeValue}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor={theme.textSecondary}
              style={[styles.input, { color: theme.textPrimary }]}
            />
          ) : (
            <Pressable onLongPress={handleCopy} style={{ flex: 1, overflow: "hidden" }}>
              <Animated.Text
                key={value}
                entering={FadeIn.duration(220)}
                exiting={FadeOut.duration(120)}
                style={[styles.input, { color: theme.textPrimary }]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {value || "0"}
              </Animated.Text>
            </Pressable>
          )}

          <AnimatedPressable onPress={onPressUnit} scaleTo={0.92}>
            <View style={[styles.unitPill, { backgroundColor: accentColor + "26" }]}>
              <Text style={[styles.unitText, { color: accentColor }]}>
                {unit.symbol}
              </Text>
              <Ionicons name="chevron-down" size={14} color={accentColor} />
            </View>
          </AnimatedPressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: radius.lg,
    overflow: "hidden",
  },
  contentRow: {
    padding: spacing.md,
  },
  label: {
    fontSize: fontSizes.xs,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: fontSizes.xxl,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  unitPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  unitText: {
    fontSize: fontSizes.md,
    fontWeight: "700",
  },
});
