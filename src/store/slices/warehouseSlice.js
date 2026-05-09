import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../client/API";

// 1. Fetch Warehouses
export const fetchWarehouses = createAsyncThunk(
  "warehouses/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get("/v2/api/inventory/warehouses");
      return response.data.warehouses || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch warehouses",
      );
    }
  },
);

// 2. Add Warehouse (Naya Thunk)
export const addWarehouse = createAsyncThunk(
  "warehouses/add",
  async (warehouseData, { rejectWithValue }) => {
    try {
      const response = await apiClient.post(
        "/v2/api/inventory/warehouses",
        warehouseData,
      );
      return response.data.warehouse;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to add warehouse",
      );
    }
  },
);

const warehouseSlice = createSlice({
  name: "warehouses",
  initialState: { items: [], loading: false, error: null },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Cases
      .addCase(fetchWarehouses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWarehouses.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchWarehouses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add Cases
      .addCase(addWarehouse.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(addWarehouse.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearError } = warehouseSlice.actions;
export default warehouseSlice.reducer;
