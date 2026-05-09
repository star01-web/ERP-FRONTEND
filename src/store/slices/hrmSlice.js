import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  employees: [],
  locations: [],
  // Naye fields jo reports ke liye zaroori hain
  attendanceReport: [],
  monthlyPayroll: [],
  loading: false, // Global loading state
  lastUpdated: null,
};

const hrmSlice = createSlice({
  name: "hrm",
  initialState,
  reducers: {
    // Basic Data Setters
    setEmployees: (state, action) => {
      state.employees = action.payload;
      state.lastUpdated = new Date().toISOString();
    },
    setLocations: (state, action) => {
      state.locations = action.payload;
    },

    // Reports ke liye naye reducers
    setAttendanceReport: (state, action) => {
      state.attendanceReport = action.payload;
    },
    setMonthlyPayroll: (state, action) => {
      state.monthlyPayroll = action.payload;
    },

    // Loading State toggle karne ke liye
    setHrmLoading: (state, action) => {
      state.loading = action.payload;
    },

    // ManageEmployee mein jab data update ho toh store ko sync rakhne ke liye
    updateEmployeeInStore: (state, action) => {
      const index = state.employees.findIndex(
        (emp) => emp.employee_master_id === action.payload.employee_master_id,
      );
      if (index !== -1) {
        state.employees[index] = {
          ...state.employees[index],
          ...action.payload,
        };
      }
    },

    // Logout par data clear karne ke liye
    resetHrmStore: () => initialState,
  },
});

export const {
  setEmployees,
  setLocations,
  setAttendanceReport,
  setMonthlyPayroll,
  setHrmLoading,
  updateEmployeeInStore,
  resetHrmStore,
} = hrmSlice.actions;

export default hrmSlice.reducer;
