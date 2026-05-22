"use client";

import { useAuth } from "../context/AuthContext";

import {
  Home,
  BarChart3,
  FileText,
  Bell,
  User,
  Settings,
  HelpCircle,
  LogOut,
  Search,
} from "lucide-react";

const navigationItems = [
  { id: "dashboard", name: "Dashboard", icon: Home },
  { id: "analytics", name: "Analytics", icon: BarChart3 },
  { id: "documents", name: "Documents", icon: FileText },
  { id: "notifications", name: "Notifications", icon: Bell },
  { id: "profile", name: "Profile", icon: User },
  { id: "settings", name: "Settings", icon: Settings },
  { id: "help", name: "Help & Support", icon: HelpCircle },
];

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export default function Sidebar({
  activePage,
  setActivePage,
}: SidebarProps) {

  const { user, logout } = useAuth();

  return (
    <aside className="fixed left-0 top-0 w-64 h-screen bg-white border-r border-gray-200 flex flex-col">

      {/* Logo */}
      <div className="p-6 border-b border-gray-200">

        <h1 className="text-3xl font-bold text-gray-800">
          AI SaaS
        </h1>

        <p className="text-gray-500 mt-1">
          Dashboard
        </p>

      </div>

      {/* Search */}
      <div className="p-4">

        <div className="flex items-center bg-gray-100 rounded-xl px-4 py-3">

          <Search
            size={18}
            className="text-gray-500"
          />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none ml-3 text-gray-700 placeholder-gray-500 w-full"
          />

        </div>

      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-2">

        {navigationItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={index}
              onClick={() => setActivePage(item.id)}
              className={`
                w-full flex items-center gap-4 px-4 py-4 rounded-xl transition-all
                ${
                  activePage === item.id
                    ? "bg-black text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }
              `}
            >
              <Icon size={20} />

              <span className="font-medium">
                {item.name}
              </span>

            </button>
          );
        })}

      </nav>

      {/* Bottom User Section */}
      <div className="p-4 border-t border-gray-200">

        <div className="flex items-center gap-3 mb-5">

          {/* Avatar */}
          <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white font-bold text-lg">

            {user?.name?.charAt(0).toUpperCase() || "G"}

          </div>

          {/* User Info */}
          <div className="overflow-hidden">

            <p className="text-gray-800 font-semibold truncate">
              {user?.name || "Guest User"}
            </p>

            <p className="text-gray-500 text-sm truncate">
              {user?.email || "guest@example.com"}
            </p>

          </div>

        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-4 rounded-xl text-red-500 hover:bg-red-50 transition"
        >

          <LogOut size={20} />

          <span>
            Logout
          </span>

        </button>

      </div>

    </aside>
  );
}