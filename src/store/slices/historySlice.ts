import { createSlice, PayloadAction, nanoid } from "@reduxjs/toolkit";
import { HistoryEntry } from "@/types";

type HistoryState = {
  entries: HistoryEntry[];
};

const initialState: HistoryState = {
  entries: [],
};

const MAX_ENTRIES = 100;

const historySlice = createSlice({
  name: "history",
  initialState,
  reducers: {
    addEntry: {
      reducer(state, action: PayloadAction<HistoryEntry>) {
        state.entries.unshift(action.payload);
        if (state.entries.length > MAX_ENTRIES) {
          state.entries.length = MAX_ENTRIES;
        }
      },
      prepare(entry: Omit<HistoryEntry, "id" | "timestamp">) {
        return {
          payload: {
            ...entry,
            id: nanoid(),
            timestamp: Date.now(),
          } as HistoryEntry,
        };
      },
    },
    removeEntry(state, action: PayloadAction<string>) {
      state.entries = state.entries.filter((e) => e.id !== action.payload);
    },
    clearHistory(state) {
      state.entries = [];
    },
  },
});

export const { addEntry, removeEntry, clearHistory } = historySlice.actions;
export default historySlice.reducer;
