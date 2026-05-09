import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import hrmReducer from "./slices/hrmSlice";
import invReducer from "./slices/inventorySlice";
import productReducer from "./slices/productSlice";
import partnerReducer from "./slices/partnerSlice";
import warehouseReducer from "./slices/warehouseSlice";
import reportReducer from "./slices/reportSlice";
import inwardReducer from "./slices/inwardSlice";
import outwardReducer from "./slices/outwordSlice"; // Outward slice import karna mat bhoolna
export const store = configureStore({
  reducer: {
    auth: authReducer,
    hrm: hrmReducer,
    inventory: invReducer,
    products: productReducer,
    partners: partnerReducer,
    warehouses: warehouseReducer,
    report: reportReducer,
    inward: inwardReducer,
    outward: outwardReducer,

    // Future mein aap yahan 'inventory: invReducer' add kar sakte hain
  },
  // DevTools enable rakhein development ke liye
  devTools: import.meta.env.MODE !== "production",
});
