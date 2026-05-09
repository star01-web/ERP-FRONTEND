import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../client/API";

// 1. Fetch Outward Transactions (API se data laane ke liye)
export const fetchOutwardTransactions = createAsyncThunk(
  "outward/fetchTransactions",
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiClient.get("/v2/api/inventory/transactions");
      return res.data; // Ensure backend sends { data: [...] }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch data",
      );
    }
  },
);

// 2. Record Bulk Outward (Nayi dispatch entry save karne ke liye)
export const recordBulkOutward = createAsyncThunk(
  "outward/recordBulk",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await apiClient.post("/v2/api/inventory/bulkmovement", payload);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to save entry",
      );
    }
  },
);

const outwardSlice = createSlice({
  name: "outward",
  initialState: {
    entries: [],
    loading: false,
    error: null,
  },
  reducers: {}, // Agar koi local (non-API) action banana ho toh yaha aayega
  extraReducers: (builder) => {
    builder
      // Fetch Transactions Cases
      .addCase(fetchOutwardTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOutwardTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.entries = action.payload.data || action.payload || [];
      })
      .addCase(fetchOutwardTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Record Bulk Cases (Zarurat pade toh state immediately update kar sakte ho bina refresh ke)
      .addCase(recordBulkOutward.pending, (state) => {
        // Form confirmLoading handle kar hi raha hai
      })
      .addCase(recordBulkOutward.fulfilled, (state, action) => {
        // Success hone par aap chaho toh directly state me push kar sakte ho
        // state.entries.push(...action.payload);
      })
      .addCase(recordBulkOutward.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default outwardSlice.reducer;
