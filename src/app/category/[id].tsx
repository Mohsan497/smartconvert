import { useEffect, useMemo, useRef, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";

import { getCategoryById } from "@/constants/categories";
import { convertValue } from "@/utils/convert";
import { ConversionCard } from "@/components/ConversionCard";
import { SwapButton } from "@/components/SwapButton";
import { UnitPicker } from "@/components/UnitPicker";
import { AnimatedPressable } from "@/components/AnimatedPressable";
import { useAppTheme } from "@/hooks/useAppTheme";
import { addEntry } from "@/store/slices/historySlice";
import { UnitDefinition } from "@/types";
import { spacing, fontSizes, radius, categoryGradients } from "@/constants/theme";

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = getCategoryById(id);
  const theme = useAppTheme();
  const dispatch = useDispatch();

  if (!category) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={{ color: theme.textPrimary }}>Category not found.</Text>
      </SafeAreaView>
    );
  }

  const gradient = categoryGradients[category.id] ?? [theme.accent, theme.accentSecondary];
  const accentColor = gradient[0];

  const [fromUnit, setFromUnit] = useState<UnitDefinition>(category.units[0]);
  const [toUnit, setToUnit] = useState<UnitDefinition>(
    category.units[1] ?? category.units[0]
  );
  const [inputValue, setInputValue] = useState("1");
  const [pickerFor, setPickerFor] = useState<"from" | "to" | null>(null);

  const outputValue = useMemo(
    () => convertValue(category, fromUnit, toUnit, inputValue),
    [category, fromUnit, toUnit, inputValue]
  );

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!inputValue || !outputValue) return;
    debounceRef.current = setTimeout(() => {
      dispatch(
        addEntry({
          categoryId: category.id,
          fromUnitId: fromUnit.id,
          toUnitId: toUnit.id,
          inputValue,
          outputValue,
        })
      );
    }, 900);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outputValue]);

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <LinearGradient colors={theme.backgroundGradient} style={StyleSheet.absoluteFill} />
      <View
        pointerEvents="none"
        style={[styles.glow, { backgroundColor: gradient[0], top: -100 }]}
      />

      <SafeAreaView style={styles.container}>
        <Animated.View entering={FadeIn.duration(300)} style={styles.header}>
          <AnimatedPressable onPress={() => router.back()}>
            <View
              style={[
                styles.backButton,
                { backgroundColor: theme.surface, borderColor: theme.surfaceBorder },
              ]}
            >
              <Ionicons name="chevron-back" size={20} color={theme.textPrimary} />
            </View>
          </AnimatedPressable>

          <Text style={[styles.title, { color: theme.textPrimary }]}>
            {category.name}
          </Text>

          <LinearGradient
            colors={gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.iconBadge}
          >
            <Ionicons name={category.icon} size={18} color="#0A0A1A" />
          </LinearGradient>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(80).springify().damping(16)}
          style={styles.body}
        >
          <ConversionCard
            label="From"
            unit={fromUnit}
            value={inputValue}
            editable
            theme={theme}
            accentColor={accentColor}
            onChangeValue={setInputValue}
            onPressUnit={() => setPickerFor("from")}
          />

          <SwapButton theme={theme} categoryId={category.id} onPress={handleSwap} />

          <ConversionCard
            label="To"
            unit={toUnit}
            value={outputValue}
            editable={false}
            theme={theme}
            accentColor={accentColor}
            onPressUnit={() => setPickerFor("to")}
          />

          <Text style={[styles.hint, { color: theme.textSecondary }]}>
            Long-press the result to copy it
          </Text>
        </Animated.View>
      </SafeAreaView>

      <UnitPicker
        visible={pickerFor !== null}
        units={category.units}
        selectedUnitId={pickerFor === "from" ? fromUnit.id : toUnit.id}
        theme={theme}
        accentColor={accentColor}
        onSelect={(unit) => {
          if (pickerFor === "from") setFromUnit(unit);
          else setToUnit(unit);
          setPickerFor(null);
        }}
        onClose={() => setPickerFor(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  glow: {
    position: "absolute",
    alignSelf: "center",
    width: 280,
    height: 280,
    borderRadius: 140,
    opacity: 0.16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: fontSizes.lg,
    fontWeight: "800",
  },
  iconBadge: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  hint: {
    fontSize: fontSizes.xs,
    textAlign: "center",
    marginTop: spacing.lg,
  },
});
