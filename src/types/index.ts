export type UnitDefinition = {
  id: string;
  label: string;
  symbol: string;
  /** Multiply-by factor to convert this unit into the category's base unit. */
  toBase: number;
  /** Offset applied AFTER scaling (used for temperature only). */
  offset?: number;
};

export type CategoryId =
  | "length"
  | "weight"
  | "speed"
  | "time"
  | "temperature"
  | "volume"
  | "area"
  | "data"
  | "pressure"
  | "energy"
  | "power";

export type CategoryDefinition = {
  id: CategoryId;
  name: string;
  icon: keyof typeof import("@expo/vector-icons/build/Ionicons").default.glyphMap;
  color: string;
  units: UnitDefinition[];
};

export type HistoryEntry = {
  id: string;
  categoryId: CategoryId;
  fromUnitId: string;
  toUnitId: string;
  inputValue: string;
  outputValue: string;
  timestamp: number;
};
