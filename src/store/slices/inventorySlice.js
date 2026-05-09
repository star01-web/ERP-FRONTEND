  import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
  import apiClient from "../../client/API";

  export const fetchInventoryData = createAsyncThunk(
    "inventory/fetchData",
    async (_, { rejectWithValue }) => {
      try {
        const response = await apiClient.get("/inventory/dashboard");
        return response.data;
      } catch (error) {
        return rejectWithValue(error.response?.data || "Network Error");
      }
    },
  );

  const inventorySlice = createSlice({
    name: "inventory",
    initialState: {
      summary: { totalStock: 0, alerts: 0, warehouses: 0, netWorth: "0" },
      movements: [],
      loading: false,
    },
    reducers: {},
    extraReducers: (builder) => {
      builder
        .addCase(fetchInventoryData.pending, (state) => {
          state.loading = true;
        })
        .addCase(fetchInventoryData.fulfilled, (state, action) => {
          state.loading = false;
          state.summary = action.payload.summary || { totalStock: 0, alerts: 0, warehouses: 0, netWorth: "0" };
          state.movements = action.payload.movements || [];
        })
        .addCase(fetchInventoryData.rejected, (state) => {
          state.loading = false;
        });
    },
  });

  export default inventorySlice.reducer;
