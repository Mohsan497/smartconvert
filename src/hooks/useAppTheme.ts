import { useColorScheme } from "react-native";
import { useSelector } from "react-redux";

import { darkTheme, lightTheme } from "@/constants/theme";
import { RootState } from "@/store/store";

export function useAppTheme() {
  const systemScheme = useColorScheme();
  const preference = useSelector(
    (state: RootState) => state.settings.themePreference
  );

  const resolvedMode =
    preference === "auto" ? systemScheme ?? "dark" : preference;

  return resolvedMode === "light" ? lightTheme : darkTheme;
}
