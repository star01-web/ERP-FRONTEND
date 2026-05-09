import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/slices/authSlice";
import {
  LayoutDashboard,
  Users,
  MapPin,
  FileText,
  UserPlus,
  UserCog,
  PlusCircle,
  RefreshCcw,
  BarChart3,
  PieChart,
  LogOut,
  Package,
  Warehouse,
  Truck,
} from "lucide-react";
import Logo from "../assets/icon.png"; //

// 1. HR Menu Data
const HR_MENU = [
  {
    label: "HR Dashboard",
    icon: <LayoutDashboard size={20} />,
    path: "/app/hrms/dashboard",
    type: "link",
  },
  {
    label: "Staff Control",
    icon: <Users size={20} />,
    type: "group",
    subItems: [
      {
        label: "Register Staff",
        path: "/app/hrms/employees/add-employee",
        icon: <UserPlus size={16} />,
      },
      {
        label: "Management",
        path: "/app/hrms/employees/update-employee",
        icon: <UserCog size={16} />,
      },
    ],
  },
  {
    label: "Attendance & Logs",
    icon: <FileText size={20} />,
    type: "group",
    subItems: [
      {
        label: "Daily Activity",
        path: "/app/hrms/attendance/daily-report",
        icon: <BarChart3 size={16} />,
      },
      {
        label: "Payroll Data",
        path: "/app/hrms/attendance/monthly-report",
        icon: <PieChart size={16} />,
      },
    ],
  },
];

// 2. Inventory Menu Data
const INVENTORY_MENU = [
  {
    label: " Inventory Dashboard",
    icon: <LayoutDashboard size={20} />,
    path: "/app/inventory/dashboard",
    type: "link",
  },
  {
    label: "Stock Control",
    icon: <Package size={20} />,
    type: "group",
    subItems: [
      {
        label: "Products Master",
        path: "/app/inventory/products",
        icon: <Package size={16} />,
      },
      {
        label: "Warehouses",
        path: "/app/inventory/warehouses",
        icon: <Warehouse size={16} />,
      },
      {
        label: "Partners",
        path: "/app/inventory/partners",
        icon: <MapPin size={16} />,
      },
      {
        label: "Available Stock",
        path: "/app/inventory/available-stock",
        icon: <FileText size={16} />,
      },
    ],
  },
  {
    label: "Movement Logs",
    icon: <Truck size={20} />,
    type: "group",
    subItems: [
      {
        label: "Inward Entry",
        path: "/app/inventory/inward-entry",
        icon: <PlusCircle size={16} />,
      },
      {
        label: "Outward Entry",
        path: "/app/inventory/outward-entry",
        icon: <RefreshCcw size={16} />,
      },
    ],
  },
];

const HrSidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user) || { name: "User", role: "GUEST" };

  // 3. IMPORTANT: Case-Insensitive Role Check
  // Aapki screenshot mein role 'INVENTORY_MANAGER' (Caps) dikh raha hai
  const userRole = user.role?.toUpperCase();
  const currentMenu =
    userRole === "INVENTORY_MANAGER" ? INVENTORY_MENU : HR_MENU;

  return (
    <aside
      className={`bg-white border-r border-gray-100 flex flex-col transition-all duration-300 h-screen sticky top-0 shadow-sm ${isSidebarOpen ? "w-64" : "w-20"}`}
    >
      {/* Logo Section */}
      <div className="h-20 flex items-center px-6 shrink-0 border-b border-gray-50">
        <div
          className={`flex items-center gap-3 ${!isSidebarOpen && "mx-auto"}`}
        >
          <div className="w-10 h-10 rounded-2xl bg-black flex items-center justify-center shadow-lg">
            <img src={Logo} alt="Logo" className="w-6 h-6 object-contain" />
          </div>
          {isSidebarOpen && (
            <span className="text-xl font-black text-gray-800 italic tracking-tighter">
              STAR ERP
            </span>
          )}
        </div>
      </div>

      {/* Nav Menu - Ab yeh currentMenu use karega */}
      <nav className="flex-1 px-4 py-6 space-y-4 overflow-y-auto no-scrollbar">
        {currentMenu.map((item, i) => (
          <div key={i}>
            <div
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${item.type === "link" && location.pathname === item.path ? "bg-cyan-50 text-cyan-700 font-bold shadow-sm" : "text-gray-500 hover:bg-gray-50"}`}
            >
              {item.type === "link" ? (
                <Link to={item.path} className="flex items-center gap-3 w-full">
                  <span
                    className={
                      location.pathname === item.path
                        ? "text-cyan-600"
                        : "text-gray-400"
                    }
                  >
                    {item.icon}
                  </span>
                  {isSidebarOpen && (
                    <span className="text-sm font-bold tracking-tight">
                      {item.label}
                    </span>
                  )}
                </Link>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="text-gray-400">{item.icon}</span>
                  {isSidebarOpen && (
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic">
                      {item.label}
                    </span>
                  )}
                </div>
              )}
            </div>
            {isSidebarOpen && item.subItems && (
              <div className="ml-6 pl-4 border-l border-gray-100 mt-2 space-y-1">
                {item.subItems.map((sub, j) => (
                  <Link
                    key={j}
                    to={sub.path}
                    className={`flex items-center gap-3 px-3 py-2 text-xs rounded-lg transition-all ${location.pathname === sub.path ? "text-cyan-600 bg-cyan-50 font-bold" : "text-gray-400 hover:text-cyan-600"}`}
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Profile & Logout Section */}
      <div className="p-4 border-t border-gray-50 bg-gray-50/50">
        {isSidebarOpen && (
          <div className="mb-4 px-2">
            <p className="text-[9px] font-black text-cyan-600 uppercase tracking-widest">
              {user.role}
            </p>
            <p className="text-xs font-bold text-gray-800 truncate uppercase italic">
              {user.name}
            </p>
          </div>
        )}
        <button
          onClick={() => {
            dispatch(logout());
            navigate("/login");
          }}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-white border border-gray-100 text-red-500 hover:bg-red-50 transition-all shadow-sm group"
        >
          <LogOut
            size={18}
            className="group-hover:translate-x-1 transition-transform"
          />
          {isSidebarOpen && (
            <span className="text-xs font-black uppercase tracking-widest italic">
              Log Out
            </span>
          )}
        </button>
      </div>
    </aside>
  );
};

export default HrSidebar;
