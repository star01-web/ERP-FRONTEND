import React, { useState, useEffect } from "react";
import {
  Search,
  Bell,
  Settings,
  User,
  Maximize,
  ChevronDown,
  Globe,
  LayoutGrid,
} from "lucide-react";
import { useSelector } from "react-redux";

const Navbar = () => {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const reduxUser = useSelector((state) => state.auth.user);

  const userData = reduxUser
    ? {
        name: reduxUser.name || "User",
        role: reduxUser.role || "Staff",
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(reduxUser.name || "User")}&background=0891b2&color=fff`,
      }
    : { name: "User", role: "Staff", avatar: "" };

  return (
    <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-[90] shadow-sm">
      {/* 1. Left Side: Global Search (Industrial Standard) */}
      <div className="flex-1 max-w-md hidden md:block">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search
              size={18}
              className="text-gray-400 group-focus-within:text-cyan-600 transition-colors"
            />
          </div>
          <input
            type="text"
            placeholder="Search Inventory, Employees or Sales..."
            className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-transparent rounded-2xl outline-none focus:ring-2 focus:ring-cyan-500 focus:bg-white transition-all text-sm font-medium"
          />
        </div>
      </div>

      {/* 2. Right Side: Utilities & Profile */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Module Switcher (Aapke Monolithic Backend ke liye) */}
        <button
          className="p-2.5 text-gray-400 hover:text-cyan-600 hover:bg-cyan-50 rounded-xl transition-all hidden sm:flex"
          title="Switch Modules"
        >
          <LayoutGrid size={20} />
        </button>

        {/* Global Notifications */}
        <div className="relative">
          <button
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="p-2.5 text-gray-400 hover:text-cyan-600 hover:bg-cyan-50 rounded-xl transition-all relative"
          >
            <Bell size={20} />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          {isNotificationsOpen && (
            <div className="absolute right-0 mt-4 w-80 bg-white border border-gray-100 rounded-2xl shadow-2xl p-4 animate-in fade-in slide-in-from-top-2">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-800 italic">
                  Notifications
                </h4>
                <span className="text-[10px] text-cyan-600 font-bold cursor-pointer">
                  Mark all as read
                </span>
              </div>
              <div className="space-y-3">
                <p className="text-[11px] text-gray-500 bg-gray-50 p-2 rounded-lg">
                  No new system alerts.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="h-8 w-[1px] bg-gray-100 mx-2 hidden sm:block"></div>

        {/* User Profile Dropdown */}
        <div className="flex items-center gap-3 pl-2 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-black text-gray-800 uppercase italic leading-none tracking-tight">
              {userData.name}
            </p>
            <p className="text-[9px] text-cyan-600 font-bold uppercase tracking-widest mt-1">
              {userData.role}
            </p>
          </div>
          <div className="relative">
            <img
              src={userData.avatar}
              alt="Profile"
              className="w-10 h-10 rounded-2xl object-cover ring-2 ring-transparent group-hover:ring-cyan-100 transition-all shadow-sm"
            />
            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <ChevronDown
            size={14}
            className="text-gray-400 group-hover:text-cyan-600 transition-colors"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
