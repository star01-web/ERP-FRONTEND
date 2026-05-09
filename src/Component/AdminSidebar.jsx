import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../store/slices/authSlice";
import {
  Rocket,
  Coffee,
  Briefcase,
  Lock,
  ChevronDown,
  Paintbrush,
  Menu,
  LogOut,
  User,
} from "lucide-react";

const MENU_ITEMS = [
  {
    label: "HRMS",
    icon: <Rocket size={20} />,
    subItems: [
      { label: "Dashboard", path: "/app/hrms/dashboard" },
      { label: "Employees", path: "/app/hrms/employees/update-employee" },
      { label: "Attendance", path: "/app/hrms/attendance/daily-report" },
    ],
  },
  {
    label: "Inventory Management",
    icon: <Briefcase size={20} />,
    subItems: [
      { label: "Dashboard", path: "/app/inventory/dashboard" },
      { label: "Products", path: "/app/inventory/products" },
      { label: "Warehouses", path: "/app/inventory/warehouses" },
      { label: "Partners", path: "/app/inventory/partners" },
    ],
  },
  {
    label: "Sales Management",
    icon: <Coffee size={20} />,
    subItems: [
      { label: "Leads", path: "/app/sales/leads" },
      { label: "Invoices", path: "/app/sales/invoices" },
    ],
  },
];

const AdminSidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <aside
      className={`relative h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 flex flex-col ${isSidebarOpen ? "w-64" : "w-20"}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 h-20 border-b border-gray-50 dark:border-gray-800">
        <div
          className={`flex items-center gap-3 transition-all ${isSidebarOpen ? "opacity-100" : "opacity-0 hidden"}`}
        >
          <div className="w-9 h-9 bg-cyan-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-cyan-100">
            S
          </div>
          <span className="font-black text-lg text-gray-800 dark:text-white italic tracking-tighter">
            STAR ERP
          </span>
        </div>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-400 mx-auto"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-2">
        {MENU_ITEMS.map((item, index) => (
          <NavGroup key={index} item={item} isSidebarOpen={isSidebarOpen} />
        ))}
      </nav>

      {/* Footer / Profile */}
      <div className="p-4 border-t border-gray-50 dark:border-gray-800 space-y-2">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 p-3 w-full rounded-xl hover:bg-red-50 text-gray-500 hover:text-red-600 transition-all"
        >
          <LogOut size={20} />
          {isSidebarOpen && (
            <span className="text-xs font-black uppercase tracking-widest italic">
              Logout
            </span>
          )}
        </button>
      </div>
    </aside>
  );
};

const NavGroup = ({ item, isSidebarOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => isSidebarOpen && setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${isOpen ? "bg-cyan-50 text-cyan-700" : "text-gray-500 hover:bg-gray-50"}`}
      >
        <div className="flex items-center gap-3">
          <span className={isOpen ? "text-cyan-600" : "text-gray-400"}>
            {item.icon}
          </span>
          {isSidebarOpen && (
            <span className="font-bold text-sm tracking-tight">
              {item.label}
            </span>
          )}
        </div>
        {isSidebarOpen && (
          <ChevronDown
            size={16}
            className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        )}
      </button>
      {isOpen && isSidebarOpen && (
        <div className="ml-9 mt-1 space-y-1 border-l-2 border-gray-50 pl-4">
          {item.subItems.map((sub, i) => (
            <Link
              key={i}
              to={sub.path}
              className="block py-2 text-xs font-medium text-gray-400 hover:text-cyan-600 transition-colors"
            >
              {sub.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminSidebar;
