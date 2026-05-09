import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

// Layouts & Public Pages
import LoginPage from "../Pages/LoginPage"; //
import RoleBasedLayout from "../Layout/RoleBasedLayout"; //
import ResetPassword from "../Pages/ResetPassword"; //

// --- HRM MODULE PAGES (Updated Paths) ---
import HrDashboard from "../Pages/hrms/HrDashboard";
import AddEmployee from "../Pages/hrms/AddEmployee"; //
import ManageEmployee from "../Pages/hrms/ManageEmployee";
import DailyReport from "../Pages/hrms/DailyReport";
import MonthlyReport from "../Pages/hrms/MonthlyReport";
import AddLocation from "../Pages/hrms/AddLocation";
import InwardEntry from "../Pages/inventory/InwardEntry";
import OutwardEntry from "../Pages/inventory/OutwardEntry";

// ManageLocations is the same component as AddLocation (update route reuses it)
const ManageLocations = AddLocation;

// Inventory Pages (Lazy Loaded)
const ProductList = lazy(() => import("../Pages/inventory/ProductList"));
const WarehouseList = lazy(() => import("../Pages/inventory/WarehouseList"));
const PartnerList = lazy(() => import("../Pages/inventory/PartnerList"));
const ReportPage = lazy(() => import("../Pages/inventory/ReportPage"));
const InventoryDashboard = lazy(
  () => import("../Pages/inventory/InventoryDashboard"),
);

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth); //
  // 'replace' adds stability during redirects
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const MainRouter = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  // Role ko comparison ke liye hamesha uppercase mein rakhein
  const userRole = user?.role?.toUpperCase() || "GUEST";

  return (
    <Suspense
      fallback={
        <div className="h-screen w-full flex items-center justify-center font-black italic text-cyan-600 uppercase">
          Loading Star ERP...
        </div>
      }
    >
      <Routes>
        {/* --- PUBLIC ROUTES --- */}
        <Route
          path="/login"
          element={!isAuthenticated ? <LoginPage /> : <Navigate to="/app" replace />}
        />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/" element={<Navigate to="/app" replace />} />

        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <RoleBasedLayout />
            </ProtectedRoute>
          }
        >
          {/* Landing Page logic: Redirect based on role */}
          <Route
            index
            element={
              userRole === "ADMIN" ? (
                <Navigate to="inventory/dashboard" replace />
              ) : userRole === "HR" ? (
                <Navigate to="hrms/dashboard" replace />
              ) : userRole === "INVENTORY_MANAGER" ? (
                <Navigate to="inventory/dashboard" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* HRMS Module Routes */}
          <Route path="hrms">
            <Route path="dashboard" element={<HrDashboard />} />
            <Route path="employees">
              <Route path="add-employee" element={<AddEmployee />} />
              <Route path="update-employee" element={<ManageEmployee />} />
            </Route>
            <Route path="site-location">
              <Route path="add" element={<AddLocation />} />
              <Route path="update" element={<ManageLocations />} />
            </Route>
            <Route path="attendance">
              <Route path="daily-report" element={<DailyReport />} />
              <Route path="monthly-report" element={<MonthlyReport />} />
            </Route>
          </Route>

          {/* Inventory Module Routes */}
          <Route path="inventory">
            <Route path="dashboard" element={<InventoryDashboard />} />
            <Route path="products" element={<ProductList />} />
            <Route path="warehouses" element={<WarehouseList />} />
            <Route path="partners" element={<PartnerList />} />
            <Route path="available-stock" element={<ReportPage />} />
            <Route path="inward-entry" element={<InwardEntry />} />
            <Route path="outward-entry" element={<OutwardEntry />} />
          </Route>
        </Route>

        {/* 404 Redirect */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Suspense>
  );
};

export default MainRouter;
