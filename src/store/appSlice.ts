import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { HealthReport, UserInput } from "../types/health";

interface AppState {
  userInput: UserInput | null;
  healthReport: HealthReport | null;
  loading: boolean;
  error: string | null;
}

const initialState: AppState = {
  userInput: null,
  healthReport: null,
  loading: false,
  error: null,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setUserInput(state, action: PayloadAction<UserInput>) {
      state.userInput = action.payload;
    },
    setHealthReport(state, action: PayloadAction<HealthReport>) {
      state.healthReport = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    resetReport(state) {
      state.healthReport = null;
      state.error = null;
    },
  },
});

export const {
  setUserInput,
  setHealthReport,
  setLoading,
  setError,
  resetReport,
} = appSlice.actions;

export default appSlice.reducer;
