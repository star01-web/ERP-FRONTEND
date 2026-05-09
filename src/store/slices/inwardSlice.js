import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../client/API";

// 1. Bulk Inward
export const recordBulkInward = createAsyncThunk(
  "inward/recordBulk",
  async (data, { rejectWithValue }) => {
    try {
      const res = await apiClient.post("/v2/api/inventory/bulkmovement", data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  },
);

// 2. Fetch All
export const fetchInwardTransactions = createAsyncThunk(
  "inward/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiClient.get("/v2/api/inventory/transactions");
      return res.data; // Ensure backend sends { data: [...] }
    } catch (err) {
      return rejectWithValue(err.message || "Failed to fetch data");
    }
  },
);

const inwardSlice = createSlice({
  name: "inward",
  initialState: { loading: false, entries: [], error: null },
  reducers: {
    clearInwardError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Logic
      .addCase(fetchInwardTransactions.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchInwardTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.entries = action.payload.data || action.payload || [];
      })
      .addCase(fetchInwardTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Bulk Inward Logic
      .addCase(recordBulkInward.pending, (state) => {
        state.loading = true;
      })
      .addCase(recordBulkInward.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(recordBulkInward.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearInwardError } = inwardSlice.actions;
export default inwardSlice.reducer;
