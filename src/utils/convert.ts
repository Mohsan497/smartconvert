import { CategoryDefinition, UnitDefinition } from "@/types";

/** Convert Celsius <-> target unit. Internally everything routes through Celsius. */
function toCelsius(value: number, unitId: string): number {
  switch (unitId) {
    case "c":
      return value;
    case "f":
      return ((value - 32) * 5) / 9;
    case "k":
      return value - 273.15;
    default:
      return value;
  }
}

function fromCelsius(value: number, unitId: string): number {
  switch (unitId) {
    case "c":
      return value;
    case "f":
      return (value * 9) / 5 + 32;
    case "k":
      return value + 273.15;
    default:
      return value;
  }
}

export function convertValue(
  category: CategoryDefinition,
  fromUnit: UnitDefinition,
  toUnit: UnitDefinition,
  rawInput: string
): string {
  const input = Number(rawInput);
  if (rawInput.trim() === "" || Number.isNaN(input)) return "";

  let result: number;

  if (category.id === "temperature") {
    const celsius = toCelsius(input, fromUnit.id);
    result = fromCelsius(celsius, toUnit.id);
  } else {
    const base = input * fromUnit.toBase;
    result = base / toUnit.toBase;
  }

  return formatResult(result);
}

export function formatResult(value: number): string {
  if (!Number.isFinite(value)) return "";
  // Avoid ugly float noise, keep up to 6 significant decimals, trim zeros.
  const rounded = Math.abs(value) < 1e-9 ? 0 : value;
  let str = rounded.toFixed(6);
  str = str.replace(/0+$/, "").replace(/\.$/, "");
  if (str === "" || str === "-0") str = "0";
  return str;
}
