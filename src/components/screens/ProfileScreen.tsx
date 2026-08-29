import React from "react";
import { useApp } from "../../context/AppContext";
import {
  User,
  Shield,
  Gift,
  GraduationCap,
  Sparkles,
  LogOut,
  ChevronRight,
  Bell,
  HelpCircle,
  Lock,
  Layers,
  Settings,
  CreditCard,
} from "lucide-react";
import { ArvoraLogo } from "../common/ArvoraLogo";
import { StudentGirl3DAvatar } from "../student/StudentVisuals";

export const ProfileScreen: React.FC = () => {
  const {
    currentUser,
    currentRole,
    studentProfile,
    trialDaysRemaining,
    setIsUpgradeModalOpen,
    setIsRoleSwitcherOpen,
    logout,
    showToast,
  } = useApp();

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* 1. USER CARD */}
      <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#1557D6]/20 bg-blue-50 flex items-center justify-center shrink-0 shadow-xs">
              <StudentGirl3DAvatar className="w-full h-full object-cover" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold font-display text-[#111827]">
                  {currentUser.full_name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-50 text-[#1557D6] uppercase border border-blue-200">
                  {currentRole.replace("_", " ")}
                </span>
              </div>
              <p className="text-xs text-[#6B7280] mt-0.5">{currentUser.email}</p>
              {currentRole === "siswa" && (
                <p className="text-xs text-[#1557D6] font-semibold mt-1">
                  {studentProfile.education_level.toUpperCase()} • {studentProfile.grade} • {studentProfile.school_name}
                </p>
              )}
            </div>
          </div>

          <button
            onClick={() => setIsRoleSwitcherOpen(true)}
            className="px-4 py-2.5 rounded-full bg-slate-50 hover:bg-slate-100 border border-[#E5E7EB] text-xs font-bold text-[#111827] transition-colors cursor-pointer"
          >
            Ganti Peran / Jenjang
          </button>
        </div>
      </div>

      {/* 2. TRIAL 3 HARI & SUBSCRIPTION STATUS */}
      <div className="bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent p-6 rounded-3xl border border-amber-300/60 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Gift className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-950">
                Masa Uji Coba Trial 3 Hari
              </h3>
              <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900 border border-amber-300">
                {trialDaysRemaining} Hari Tersisa
              </span>
            </div>
            <p className="text-xs text-amber-900/80 mt-1 max-w-md">
              Akses seluruh materi kurikulum lengkap dan interaksi Mentor AI tanpa batas.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsUpgradeModalOpen(true)}
          className="px-5 py-3 rounded-full bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-xs transition-all shrink-0 cursor-pointer"
        >
          Lihat Paket Langganan
        </button>
      </div>

      {/* 3. MENU LIST */}
      <div className="bg-white rounded-3xl border border-[#E5E7EB] shadow-xs divide-y divide-slate-100 overflow-hidden">
        <button
          onClick={() => showToast("Pengaturan notifikasi dibuka")}
          className="w-full flex items-center justify-between p-4.5 sm:p-5 hover:bg-slate-50 text-left transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1557D6] flex items-center justify-center">
              <Bell className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-bold text-[#111827]">Pengingat & Notifikasi Belajar</div>
              <div className="text-[11px] text-[#6B7280]">Atur jadwal belajar harianmu</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
        </button>

        <button
          onClick={() => showToast("Keamanan akun & password dibuka")}
          className="w-full flex items-center justify-between p-4.5 sm:p-5 hover:bg-slate-50 text-left transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-[#7C3AED] flex items-center justify-center">
              <Lock className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-bold text-[#111827]">Keamanan & Kata Sandi</div>
              <div className="text-[11px] text-[#6B7280]">Ubah kata sandi dan keamanan akun</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
        </button>

        <button
          onClick={() => showToast("Pusat bantuan ARVORA dibuka")}
          className="w-full flex items-center justify-between p-4.5 sm:p-5 hover:bg-slate-50 text-left transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <HelpCircle className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-bold text-[#111827]">Pusat Bantuan & Panduan</div>
              <div className="text-[11px] text-[#6B7280]">Panduan penggunaan ekosistem ARVORA</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
        </button>
      </div>

      {/* 4. BRAND FOOTER & LOGOUT */}
      <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ArvoraLogo size="sm" showSubtitle={true} />
        </div>

        <button
          onClick={logout}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-all cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar dari Akun</span>
        </button>
      </div>
    </div>
  );
};
