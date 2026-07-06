import { CategoryDefinition } from "@/types";
import { palette } from "@/constants/theme";

/**
 * Every category converts through a single "base unit" (toBase = 1).
 * value_in_base = input * fromUnit.toBase
 * output = value_in_base / toUnit.toBase
 * Temperature is handled specially in utils/convert.ts because it needs offsets.
 */
export const categories: CategoryDefinition[] = [
  {
    id: "length",
    name: "Length",
    icon: "resize-outline",
    color: palette.violet,
    units: [
      { id: "mm", label: "Millimeter", symbol: "mm", toBase: 0.001 },
      { id: "cm", label: "Centimeter", symbol: "cm", toBase: 0.01 },
      { id: "m", label: "Meter", symbol: "m", toBase: 1 },
      { id: "km", label: "Kilometer", symbol: "km", toBase: 1000 },
      { id: "in", label: "Inch", symbol: "in", toBase: 0.0254 },
      { id: "ft", label: "Foot", symbol: "ft", toBase: 0.3048 },
      { id: "yd", label: "Yard", symbol: "yd", toBase: 0.9144 },
      { id: "mi", label: "Mile", symbol: "mi", toBase: 1609.344 },
      { id: "nmi", label: "Nautical Mile", symbol: "nmi", toBase: 1852 },
    ],
  },
  {
    id: "weight",
    name: "Weight",
    icon: "barbell-outline",
    color: palette.sky,
    units: [
      { id: "mg", label: "Milligram", symbol: "mg", toBase: 0.000001 },
      { id: "g", label: "Gram", symbol: "g", toBase: 0.001 },
      { id: "kg", label: "Kilogram", symbol: "kg", toBase: 1 },
      { id: "t", label: "Metric Ton", symbol: "t", toBase: 1000 },
      { id: "oz", label: "Ounce", symbol: "oz", toBase: 0.0283495 },
      { id: "lb", label: "Pound", symbol: "lb", toBase: 0.453592 },
      { id: "st", label: "Stone", symbol: "st", toBase: 6.35029 },
    ],
  },
  {
    id: "speed",
    name: "Speed",
    icon: "speedometer-outline",
    color: palette.mint,
    units: [
      { id: "mps", label: "Meters/second", symbol: "m/s", toBase: 1 },
      { id: "kph", label: "Kilometers/hour", symbol: "km/h", toBase: 0.277778 },
      { id: "mph", label: "Miles/hour", symbol: "mph", toBase: 0.44704 },
      { id: "knot", label: "Knot", symbol: "kn", toBase: 0.514444 },
      { id: "fps", label: "Feet/second", symbol: "ft/s", toBase: 0.3048 },
    ],
  },
  {
    id: "time",
    name: "Time",
    icon: "time-outline",
    color: palette.amber,
    units: [
      { id: "ms", label: "Millisecond", symbol: "ms", toBase: 0.001 },
      { id: "s", label: "Second", symbol: "s", toBase: 1 },
      { id: "min", label: "Minute", symbol: "min", toBase: 60 },
      { id: "hr", label: "Hour", symbol: "hr", toBase: 3600 },
      { id: "day", label: "Day", symbol: "day", toBase: 86400 },
      { id: "week", label: "Week", symbol: "wk", toBase: 604800 },
      { id: "month", label: "Month (30d)", symbol: "mo", toBase: 2592000 },
      { id: "year", label: "Year (365d)", symbol: "yr", toBase: 31536000 },
    ],
  },
  {
    id: "temperature",
    name: "Temperature",
    icon: "thermometer-outline",
    color: palette.rose,
    units: [
      { id: "c", label: "Celsius", symbol: "°C", toBase: 1, offset: 0 },
      { id: "f", label: "Fahrenheit", symbol: "°F", toBase: 1, offset: 0 },
      { id: "k", label: "Kelvin", symbol: "K", toBase: 1, offset: 0 },
    ],
  },
  {
    id: "volume",
    name: "Volume",
    icon: "water-outline",
    color: palette.sky,
    units: [
      { id: "ml", label: "Milliliter", symbol: "ml", toBase: 0.001 },
      { id: "l", label: "Liter", symbol: "L", toBase: 1 },
      { id: "cup", label: "Cup", symbol: "cup", toBase: 0.24 },
      { id: "pt", label: "Pint", symbol: "pt", toBase: 0.473176 },
      { id: "qt", label: "Quart", symbol: "qt", toBase: 0.946353 },
      { id: "gal", label: "Gallon", symbol: "gal", toBase: 3.78541 },
      { id: "floz", label: "Fluid Ounce", symbol: "fl oz", toBase: 0.0295735 },
      { id: "m3", label: "Cubic Meter", symbol: "m³", toBase: 1000 },
    ],
  },
  {
    id: "area",
    name: "Area",
    icon: "square-outline",
    color: palette.violet,
    units: [
      { id: "sqm", label: "Square Meter", symbol: "m²", toBase: 1 },
      { id: "sqkm", label: "Square Kilometer", symbol: "km²", toBase: 1000000 },
      { id: "sqft", label: "Square Foot", symbol: "ft²", toBase: 0.092903 },
      { id: "sqyd", label: "Square Yard", symbol: "yd²", toBase: 0.836127 },
      { id: "acre", label: "Acre", symbol: "ac", toBase: 4046.86 },
      { id: "hectare", label: "Hectare", symbol: "ha", toBase: 10000 },
      { id: "sqmi", label: "Square Mile", symbol: "mi²", toBase: 2589988.11 },
    ],
  },
  {
    id: "data",
    name: "Data Storage",
    icon: "server-outline",
    color: palette.mint,
    units: [
      { id: "bit", label: "Bit", symbol: "bit", toBase: 0.125 },
      { id: "byte", label: "Byte", symbol: "B", toBase: 1 },
      { id: "kb", label: "Kilobyte", symbol: "KB", toBase: 1024 },
      { id: "mb", label: "Megabyte", symbol: "MB", toBase: 1048576 },
      { id: "gb", label: "Gigabyte", symbol: "GB", toBase: 1073741824 },
      { id: "tb", label: "Terabyte", symbol: "TB", toBase: 1099511627776 },
    ],
  },
  {
    id: "pressure",
    name: "Pressure",
    icon: "analytics-outline",
    color: palette.amber,
    units: [
      { id: "pa", label: "Pascal", symbol: "Pa", toBase: 1 },
      { id: "kpa", label: "Kilopascal", symbol: "kPa", toBase: 1000 },
      { id: "bar", label: "Bar", symbol: "bar", toBase: 100000 },
      { id: "atm", label: "Atmosphere", symbol: "atm", toBase: 101325 },
      { id: "psi", label: "PSI", symbol: "psi", toBase: 6894.76 },
      { id: "mmhg", label: "mmHg", symbol: "mmHg", toBase: 133.322 },
    ],
  },
  {
    id: "power",
    name: "Power",
    icon: "battery-charging-outline",
    color: palette.sky,
    units: [
      { id: "w", label: "Watt", symbol: "W", toBase: 1 },
      { id: "kw", label: "Kilowatt", symbol: "kW", toBase: 1000 },
      { id: "hp", label: "Horsepower", symbol: "hp", toBase: 745.7 },
      { id: "mw", label: "Megawatt", symbol: "MW", toBase: 1000000 },
    ],
  },
];

export const getCategoryById = (id: string) =>
  categories.find((c) => c.id === id);
