import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Home,
  BookOpen,
  Bot,
  Award,
  User,
  LayoutDashboard,
  Users,
  BarChart3,
  FileText,
  ShieldCheck,
  Sliders,
  GraduationCap,
  Menu,
} from "lucide-react";
import { StudentMoreMenuModal } from "../student/StudentMoreMenuModal";

export const BottomNav: React.FC = () => {
  const { currentRole, activeTab, setActiveTab, setSubScreen } = useApp();
  const [isStudentMoreOpen, setIsStudentMoreOpen] = useState(false);

  // Menu definitions per role
  const getNavItems = () => {
    switch (currentRole) {
      case "siswa":
        return [
          { id: "beranda", label: "Beranda", icon: Home },
          { id: "belajar", label: "Belajar", icon: BookOpen },
          { id: "tugas", label: "Tugas", icon: FileText },
          { id: "mentor_ai", label: "Mentor AI", icon: Bot, isSpecial: true },
          { id: "lainnya_siswa", label: "Lainnya", icon: Menu },
        ];
      case "guru":
        return [
          { id: "beranda", label: "Dashboard", icon: LayoutDashboard },
          { id: "kelas_saya", label: "Kelas", icon: Users },
          { id: "materi_guru", label: "Materi", icon: BookOpen },
          { id: "analitik_guru", label: "Nilai", icon: BarChart3 },
          { id: "lainnya", label: "Lainnya", icon: Menu },
        ];
      case "orang_tua":
        return [
          { id: "beranda", label: "Beranda", icon: Home },
          { id: "perkembangan", label: "Nilai", icon: BarChart3 },
          { id: "mentor_ai_parent", label: "Mentor AI", icon: Bot, isSpecial: true },
          { id: "tugas_anak", label: "Tugas", icon: FileText },
          { id: "lainnya", label: "Lainnya", icon: Menu },
        ];
      case "kepala_sekolah":
        return [
          { id: "beranda", label: "Eksekutif", icon: LayoutDashboard },
          { id: "akademik_sekolah", label: "Akademik", icon: BarChart3 },
          { id: "sdm_guru", label: "Guru & Siswa", icon: Users },
          { id: "profil", label: "Profil", icon: User },
        ];
      case "staf_tu":
        return [
          { id: "beranda", label: "Beranda", icon: Home },
          { id: "siswa", label: "Siswa", icon: GraduationCap },
          { id: "guru", label: "Guru", icon: Users },
          { id: "administrasi", label: "Administrasi", icon: FileText },
          { id: "profil", label: "Lainnya", icon: Menu },
        ];
      case "admin_sekolah":
        return [
          { id: "beranda", label: "Kelola", icon: LayoutDashboard },
          { id: "manajemen_user", label: "Pengguna", icon: Users },
          { id: "konfigurasi", label: "Sistem", icon: ShieldCheck },
          { id: "profil", label: "Profil", icon: User },
        ];
      case "super_admin":
        return [
          { id: "beranda", label: "Platform", icon: LayoutDashboard },
          { id: "sekolah_nasional", label: "Sekolah", icon: Users },
          { id: "ai_analytics", label: "Analitik AI", icon: Sliders },
          { id: "profil", label: "Profil", icon: User },
        ];
      default:
        return [
          { id: "beranda", label: "Beranda", icon: Home },
          { id: "belajar", label: "Belajar", icon: BookOpen },
          { id: "mentor_ai", label: "Mentor AI", icon: Bot, isSpecial: true },
          { id: "prestasi", label: "Prestasi", icon: Award },
          { id: "profil", label: "Profil", icon: User },
        ];
    }
  };

  const navItems = getNavItems();

  const handleTabClick = (tabId: string) => {
    if (tabId === "lainnya_siswa") {
      setIsStudentMoreOpen(true);
      return;
    }
    setActiveTab(tabId);
    setSubScreen(null);
  };

  return (
    <>
      <StudentMoreMenuModal
        isOpen={isStudentMoreOpen}
        onClose={() => setIsStudentMoreOpen(false)}
      />

      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E7EAF0]/90 pb-safe pt-1.5 px-2 md:hidden shadow-[0_-4px_16px_rgba(0,0,0,0.04)] select-none">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`flex flex-col items-center justify-center min-w-[54px] min-h-[46px] py-1 px-1 rounded-2xl transition-all cursor-pointer ${
                  isActive
                    ? item.isSpecial
                      ? "text-[#6C4CE8] font-bold"
                      : "text-[#1557D6] font-bold"
                    : "text-[#667085] hover:text-[#172033] font-medium"
                }`}
              >
                {/* Icon Container with subtle pill */}
                <div
                  className={`relative px-3 py-1 rounded-full transition-all ${
                    isActive
                      ? item.isSpecial
                        ? "bg-purple-100/80 text-[#6C4CE8]"
                        : "bg-blue-50 text-[#1557D6]"
                      : item.isSpecial
                      ? "bg-purple-50/60 text-[#6C4CE8]"
                      : "text-[#667085]"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 transition-transform ${
                      isActive ? "scale-110 stroke-[2.4]" : "stroke-[1.8]"
                    }`}
                  />
                  {item.isSpecial && !isActive && (
                    <span className="absolute top-0.5 right-2 w-2 h-2 rounded-full bg-[#6C4CE8] ring-2 ring-white" />
                  )}
                </div>
                <span className="text-[10px] tracking-tight mt-0.5 whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
