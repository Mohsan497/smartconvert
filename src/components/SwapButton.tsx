import { useState } from "react";
import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { AppTheme, categoryGradients } from "@/constants/theme";

type Props = {
  theme: AppTheme;
  categoryId?: string;
  onPress: () => void;
};

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

export function SwapButton({ theme, categoryId, onPress }: Props) {
  const rotation = useSharedValue(0);
  const [flipped, setFlipped] = useState(false);
  const gradient = categoryGradients[categoryId ?? ""] ?? [theme.accent, theme.accentSecondary];

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    rotation.value = withSpring(flipped ? 0 : 180, { damping: 12, stiffness: 160 });
    setFlipped((f) => !f);
    onPress();
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <Pressable onPress={handlePress} style={styles.touchArea}>
      <AnimatedGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.button, { borderColor: theme.background }, animatedStyle]}
      >
        <Ionicons name="swap-vertical" size={20} color="#0A0A1A" />
      </AnimatedGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  touchArea: {
    alignSelf: "center",
    zIndex: 2,
  },
  button: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 4,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -23,
    marginBottom: -23,
  },
});
