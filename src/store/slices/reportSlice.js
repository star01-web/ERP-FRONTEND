import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../client/API";

export const fetchStockReport = createAsyncThunk(
  "report/fetchStock",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get("/v2/api/inventory/dashboard");
      return response.data.products || [];
    } catch (error) {
      return rejectWithValue("Failed to fetch stock report");
    }
  },
);

const reportSlice = createSlice({
  name: "report",
  initialState: { items: [], loading: false, error: null },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStockReport.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchStockReport.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchStockReport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError } = reportSlice.actions;
export default reportSlice.reducer;
