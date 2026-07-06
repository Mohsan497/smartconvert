import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { CategoryDefinition } from "@/types";
import { AppTheme, radius, spacing, fontSizes, categoryGradients } from "@/constants/theme";
import { AnimatedPressable } from "@/components/AnimatedPressable";

type Props = {
  category: CategoryDefinition;
  theme: AppTheme;
  index?: number;
  onPress: () => void;
};

export function CategoryCard({ category, theme, index = 0, onPress }: Props) {
  const gradient = categoryGradients[category.id] ?? [category.color, category.color];

  const handlePress = () => {
    Haptics.selectionAsync();
    onPress();
  };

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 60).springify().damping(16)}
      style={{ flex: 1 }}
    >
      <AnimatedPressable onPress={handlePress} scaleTo={0.95}>
        <View
          style={[
            styles.card,
            {
              backgroundColor: theme.surface,
              borderColor: theme.surfaceBorder,
            },
          ]}
        >
          <LinearGradient
            colors={[gradient[0], gradient[1], "transparent"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1.1 }}
            style={styles.glow}
          />
          <LinearGradient
            colors={gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.iconWrap}
          >
            <Ionicons name={category.icon} size={22} color="#0A0A1A" />
          </LinearGradient>

          <Text
            style={[styles.label, { color: theme.textPrimary }]}
            numberOfLines={1}
          >
            {category.name}
          </Text>
          <Text style={[styles.count, { color: theme.textSecondary }]}>
            {category.units.length} units
          </Text>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    minHeight: 128,
    justifyContent: "space-between",
    overflow: "hidden",
  },
  glow: {
    position: "absolute",
    top: -40,
    right: -40,
    width: 110,
    height: 110,
    borderRadius: 55,
    opacity: 0.28,
  },
  iconWrap: {
    width: 46,
    height: 46,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: fontSizes.md,
    fontWeight: "700",
    marginTop: spacing.sm,
  },
  count: {
    fontSize: fontSizes.xs,
    marginTop: 2,
  },
});
