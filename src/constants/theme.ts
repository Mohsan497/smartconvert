export const palette = {
  violet: "#7C5CFF",
  indigo: "#6366F1",
  sky: "#38BDF8",
  mint: "#34D399",
  amber: "#FBBF24",
  rose: "#FB7185",
  coral: "#FF6B6B",
  teal: "#14B8A6",
  slate: "#94A3B8",
};

export const darkTheme = {
  mode: "dark" as const,
  background: "#07070F",
  backgroundGradient: ["#0B0B1E", "#161033", "#1D1440"] as const,
  surface: "rgba(255,255,255,0.055)",
  surfaceElevated: "rgba(255,255,255,0.09)",
  surfaceBorder: "rgba(255,255,255,0.10)",
  border: "rgba(255,255,255,0.09)",
  textPrimary: "#F8F7FF",
  textSecondary: "#9997BC",
  accent: palette.violet,
  accentSecondary: palette.sky,
  danger: palette.rose,
  glassOverlay: "rgba(255,255,255,0.04)",
};

export const lightTheme = {
  mode: "light" as const,
  background: "#F4F3FB",
  backgroundGradient: ["#EFEDFB", "#F7F5FF", "#FFFFFF"] as const,
  surface: "rgba(255,255,255,0.75)",
  surfaceElevated: "#FFFFFF",
  surfaceBorder: "rgba(23,23,39,0.06)",
  border: "rgba(23,23,39,0.07)",
  textPrimary: "#171727",
  textSecondary: "#6B6A87",
  accent: palette.violet,
  accentSecondary: "#2563EB",
  danger: "#DC2626",
  glassOverlay: "rgba(23,23,39,0.02)",
};

export type AppTheme = typeof darkTheme;

/** Duotone gradient per category, used for hero headers, icon badges, glows. */
export const categoryGradients: Record<string, readonly [string, string]> = {
  length: ["#7C5CFF", "#B18CFF"],
  weight: ["#38BDF8", "#7DD3FC"],
  speed: ["#34D399", "#6EE7B7"],
  time: ["#FBBF24", "#FDE68A"],
  temperature: ["#FB7185", "#FDA4AF"],
  volume: ["#0EA5E9", "#67E8F9"],
  area: ["#8B5CF6", "#C4B5FD"],
  data: ["#10B981", "#6EE7B7"],
  pressure: ["#F59E0B", "#FCD34D"],
  energy: ["#F43F5E", "#FDA4AF"],
  power: ["#6366F1", "#A5B4FC"],
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 10,
  md: 16,
  lg: 22,
  xl: 30,
  pill: 999,
};

export const fontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 30,
  xxl: 40,
};
