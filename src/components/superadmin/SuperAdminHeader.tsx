import React from "react";
import { useApp } from "../../context/AppContext";
import { ArvoraLogo } from "../common/ArvoraLogo";
import {
  Menu,
  ShieldAlert,
  ShieldCheck,
  Bell,
  LogOut,
  RefreshCw,
  Server,
  Zap,
} from "lucide-react";

interface SuperAdminHeaderProps {
  onToggleMobileMenu: () => void;
  activeTabTitle: string;
}

export const SuperAdminHeader: React.FC<SuperAdminHeaderProps> = ({
  onToggleMobileMenu,
  activeTabTitle,
}) => {
  const {
    currentUser,
    logout,
    unreadNotificationsCount,
    setIsNotificationModalOpen,
    showToast,
  } = useApp();

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E7EAF0] px-4 sm:px-6 py-3 select-none">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Mobile Toggle & Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleMobileMenu}
            className="md:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            title="Buka Menu Super Admin"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                SUPER ADMIN
              </span>
              <span className="text-xs text-slate-400 hidden sm:inline">•</span>
              <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
                ARVORA Master Console
              </span>
            </div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900 font-display">
              {activeTabTitle}
            </h1>
          </div>
        </div>

        {/* Right: Status Pill, Notifications, Account Badge, Logout */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Health Status */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Sistem Operasional 100%</span>
          </div>

          {/* Quick Refresh Cache */}
          <button
            onClick={() => {
              showToast("✓ Sinkronisasi data ekosistem nasional selesai.");
            }}
            className="hidden sm:flex p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
            title="Sinkronisasi Data Ekosistem"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* In-App Notifications */}
          <button
            onClick={() => setIsNotificationModalOpen(true)}
            className="relative p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
            title="Pusat Notifikasi"
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-black flex items-center justify-center ring-2 ring-white">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {/* User Account Capsule */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
            <div className="w-8 h-8 rounded-full bg-rose-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
              SA
            </div>
            <div className="hidden md:block text-left">
              <div className="text-xs font-bold text-slate-900 leading-tight">
                {currentUser.full_name || "Super Admin"}
              </div>
              <div className="text-[10px] text-slate-500 font-mono leading-tight">
                {currentUser.email}
              </div>
            </div>

            <button
              onClick={logout}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
              title="Keluar"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
