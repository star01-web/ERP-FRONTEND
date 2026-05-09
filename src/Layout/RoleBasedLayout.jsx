import React from "react";
import { Outlet, Navigate } from "react-router-dom";
import { useSelector } from "react-redux"; //
import AdminSidebar from "../Component/AdminSidebar"; //
import HrSidebar from "../Component/HrSidebar";
import Navbar from "../Component/Navbar"; //

const RoleBasedLayout = () => {
  // Redux store se user aur role nikalna
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const userRole = user?.role || "GUEST";

  // Auth Guard: Agar login nahi hai toh redirect
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen w-full bg-[#F8FAFC] overflow-hidden">
      {/* 1. Dynamic Sidebar logic based on User Role */}
      {userRole === "ADMIN" ? (
        <AdminSidebar />
      ) : (
        /* HrSidebar ke andar humne logic dala hai jo HR aur Inventory Manager 
           ke menus ko automatically switch karta hai */
        <HrSidebar />
      )}

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Navbar />

        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-8 custom-scrollbar">
          <div className="max-w-[1600px] mx-auto w-full">
            {/* Dashboard redirect yahan load hoga */}
            <Outlet />
          </div>

          <footer className="mt-12 py-6 border-t border-gray-100 text-center">
            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.3em]">
              Star Multiventure ERP System v1.0.2
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default RoleBasedLayout;
