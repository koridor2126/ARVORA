import React from "react";
import { ArvoraLogo } from "./ArvoraLogo";
import { useApp } from "../../context/AppContext";
import { StudentGirl3DAvatar } from "../student/StudentVisuals";
import { Bell } from "lucide-react";

export const Header: React.FC = () => {
  const {
    currentUser,
    trialDaysRemaining,
    setIsUpgradeModalOpen,
    setActiveTab,
    unreadNotificationsCount,
    setIsNotificationModalOpen,
  } = useApp();

  const isPremiumActive = trialDaysRemaining <= 0;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E7EAF0]/80 px-4 sm:px-6 py-2.5 transition-all select-none">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-3 min-h-[46px]">
        {/* Left: Official ARVORA Logo (ARVORA + BY. ARVIN ERLANGGA) */}
        <div className="flex items-center">
          <button
            onClick={() => setActiveTab("beranda")}
            className="flex items-center text-left focus:outline-none hover:opacity-90 transition-opacity cursor-pointer"
            title="ARVORA - BY. ARVIN ERLANGGA"
          >
            <ArvoraLogo size="header" showSubtitle={true} />
          </button>
        </div>

        {/* Right: [ NOTIFICATION BELL ] [ TRIAL PILL ] [ PROFILE AVATAR ] */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Notification Center Bell */}
          <button
            onClick={() => setIsNotificationModalOpen(true)}
            className="relative p-2 rounded-full hover:bg-slate-100 text-[#4B5563] hover:text-[#111827] transition-all cursor-pointer"
            title="Pusat Notifikasi"
          >
            <Bell className="w-5 h-5" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-black flex items-center justify-center ring-2 ring-white animate-pulse">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {/* Subtle Trial Badge: ● Trial • 1 Hari */}
          <button
            onClick={() => setIsUpgradeModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EFF6FF] hover:bg-blue-100/80 border border-[#DBEAFE] text-[#1D4ED8] text-xs font-bold transition-all shadow-2xs cursor-pointer"
            title={isPremiumActive ? "Status Langganan Premium" : "Status Masa Percobaan Premium"}
          >
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
            <span className="whitespace-nowrap">
              {isPremiumActive ? "Premium" : `Trial • ${trialDaysRemaining || 1} Hari`}
            </span>
          </button>

          {/* 3D Profile Circle Avatar */}
          <button
            onClick={() => setActiveTab("profil")}
            className="flex items-center justify-center p-0.5 rounded-full hover:ring-2 hover:ring-[#1557D6]/20 transition-all focus:outline-none cursor-pointer"
            title="Profil Pengguna"
          >
            <div className="w-[38px] h-[38px] sm:w-[40px] sm:h-[40px] rounded-full overflow-hidden border border-[#DBEAFE] bg-blue-50 flex items-center justify-center shrink-0 shadow-2xs">
              <StudentGirl3DAvatar className="w-full h-full object-cover" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};


