import { useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { FadeIn, SlideInDown } from "react-native-reanimated";

import { UnitDefinition } from "@/types";
import { AppTheme, radius, spacing, fontSizes } from "@/constants/theme";

type Props = {
  visible: boolean;
  units: UnitDefinition[];
  selectedUnitId: string;
  theme: AppTheme;
  accentColor: string;
  onSelect: (unit: UnitDefinition) => void;
  onClose: () => void;
};

export function UnitPicker({
  visible,
  units,
  selectedUnitId,
  theme,
  accentColor,
  onSelect,
  onClose,
}: Props) {
  const [query, setQuery] = useState("");

  const filtered = units.filter(
    (u) =>
      u.label.toLowerCase().includes(query.toLowerCase()) ||
      u.symbol.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <Animated.View entering={FadeIn.duration(180)} style={StyleSheet.absoluteFill}>
        <Pressable style={styles.backdropTouch} onPress={onClose} />
        <BlurView
          intensity={theme.mode === "dark" ? 40 : 30}
          tint={theme.mode}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />
      </Animated.View>

      <View style={styles.sheetWrap} pointerEvents="box-none">
        <Animated.View entering={SlideInDown.springify().damping(18)}>
          <SafeAreaView
            edges={["bottom"]}
            style={[styles.sheet, { backgroundColor: theme.surfaceElevated }]}
          >
            <View style={styles.grabber} />
            <View style={styles.header}>
              <Text style={[styles.title, { color: theme.textPrimary }]}>
                Choose unit
              </Text>
              <Pressable onPress={onClose} hitSlop={12}>
                <Ionicons name="close" size={22} color={theme.textSecondary} />
              </Pressable>
            </View>

            <View
              style={[
                styles.searchBox,
                { backgroundColor: theme.background, borderColor: theme.surfaceBorder },
              ]}
            >
              <Ionicons name="search" size={16} color={theme.textSecondary} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search units"
                placeholderTextColor={theme.textSecondary}
                style={[styles.searchInput, { color: theme.textPrimary }]}
              />
            </View>

            <FlatList
              data={filtered}
              keyExtractor={(item) => item.id}
              style={{ maxHeight: 420 }}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => {
                const isSelected = item.id === selectedUnitId;
                return (
                  <Pressable
                    onPress={() => onSelect(item)}
                    style={[
                      styles.row,
                      isSelected && { backgroundColor: accentColor + "1E" },
                    ]}
                  >
                    <View>
                      <Text style={[styles.rowLabel, { color: theme.textPrimary }]}>
                        {item.label}
                      </Text>
                      <Text style={[styles.rowSymbol, { color: theme.textSecondary }]}>
                        {item.symbol}
                      </Text>
                    </View>
                    {isSelected && (
                      <Ionicons name="checkmark-circle" size={20} color={accentColor} />
                    )}
                  </Pressable>
                );
              }}
            />
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdropTouch: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  sheetWrap: {
    flex: 1,
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: spacing.lg,
  },
  grabber: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(150,150,170,0.4)",
    alignSelf: "center",
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  title: {
    fontSize: fontSizes.lg,
    fontWeight: "800",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
    height: 44,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSizes.sm,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
  },
  rowLabel: {
    fontSize: fontSizes.sm,
    fontWeight: "700",
  },
  rowSymbol: {
    fontSize: fontSizes.xs,
    marginTop: 2,
  },
});
