import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../client/API";

// 1. Fetch Partners with Error Handling
export const fetchPartners = createAsyncThunk(
  "partners/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get("/v2/api/inventory/partners");
      return response.data.partners || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch partners",
      );
    }
  },
);

// 2. Add Partner with Error Handling
export const addPartner = createAsyncThunk(
  "partners/add",
  async (partnerData, { rejectWithValue }) => {
    try {
      const response = await apiClient.post(
        "/v2/api/inventory/partners",
        partnerData,
      );
      return response.data.partner;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to add partner",
      );
    }
  },
);

// 3. Delete Partner with Error Handling
export const deletePartner = createAsyncThunk(
  "partners/delete",
  async (id, { rejectWithValue }) => {
    try {
      await apiClient.delete(`/v2/api/inventory/delete-partner/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete partner",
      );
    }
  },
);

const partnerSlice = createSlice({
  name: "partners",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    // Ye woh function hai jo error ko reset karega
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchPartners.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPartners.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchPartners.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add
      .addCase(addPartner.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(addPartner.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Delete
      .addCase(deletePartner.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (item) => (item.id || item._id) !== action.payload,
        );
      })
      .addCase(deletePartner.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

// ✅ Ab clearError export ho gaya hai, PartnerList.jsx mein error nahi aayega
export const { clearError } = partnerSlice.actions;
export default partnerSlice.reducer;
