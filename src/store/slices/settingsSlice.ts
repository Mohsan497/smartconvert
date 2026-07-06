import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ThemePreference = "auto" | "light" | "dark";

type SettingsState = {
  themePreference: ThemePreference;
  favoriteCategoryIds: string[];
};

const initialState: SettingsState = {
  themePreference: "auto",
  favoriteCategoryIds: [],
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setThemePreference(state, action: PayloadAction<ThemePreference>) {
      state.themePreference = action.payload;
    },
    toggleFavoriteCategory(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.favoriteCategoryIds = state.favoriteCategoryIds.includes(id)
        ? state.favoriteCategoryIds.filter((c) => c !== id)
        : [...state.favoriteCategoryIds, id];
    },
  },
});

export const { setThemePreference, toggleFavoriteCategory } =
  settingsSlice.actions;
export default settingsSlice.reducer;
