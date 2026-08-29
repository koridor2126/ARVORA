import React from "react";
import { useApp } from "../../context/AppContext";
import { ArvoraLogo } from "./ArvoraLogo";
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
  Sparkles,
  Gift,
  LogOut,
  GraduationCap,
  Layers,
  Menu,
  Brain,
  Flame,
  Calendar,
  Bell,
  Crown,
  Trophy,
} from "lucide-react";

export const SidebarNav: React.FC = () => {
  const {
    currentRole,
    currentUser,
    studentProfile,
    activeTab,
    setActiveTab,
    setSubScreen,
    trialDaysRemaining,
    setIsUpgradeModalOpen,
    setIsRoleSwitcherOpen,
  } = useApp();

  const getNavItems = () => {
    switch (currentRole) {
      case "siswa":
        return [
          { id: "beranda", label: "Beranda Utama", icon: Home },
          { id: "belajar", label: "Ruang Belajar", icon: BookOpen },
          { id: "tugas", label: "Tugas & PR", icon: FileText },
          { id: "kuis", label: "Kuis & Ujian", icon: Brain },
          { id: "mentor_ai", label: "Mentor AI Cerdas", icon: Bot, highlight: true },
          { id: "nilai", label: "Buku Nilai & Rapor", icon: Award },
          { id: "progress", label: "Progress Belajar", icon: BarChart3 },
          { id: "target", label: "Target & Streak", icon: Flame },
          { id: "jadwal", label: "Jadwal Pelajaran", icon: Calendar },
          { id: "kelas_saya", label: "Kelas Saya", icon: Users },
          { id: "pengumuman", label: "Pengumuman", icon: Bell },
          { id: "prestasi", label: "Prestasi & Badges", icon: Trophy },
          { id: "langganan", label: "Status Langganan", icon: Crown },
          { id: "profil", label: "Profil & Akun", icon: User },
        ];
      case "guru":
        return [
          { id: "beranda", label: "Dashboard Guru", icon: LayoutDashboard },
          { id: "kelas_saya", label: "Kelas & Siswa", icon: Users },
          { id: "materi_guru", label: "Materi & Modul", icon: BookOpen },
          { id: "tugas_guru", label: "Tugas & Asesmen", icon: FileText },
          { id: "kuis_guru", label: "Kuis & Ujian", icon: BarChart3 },
          { id: "analitik_guru", label: "Buku Nilai & Rapor", icon: Award },
          { id: "mentor_ai_guru", label: "Mentor AI Guru", icon: Bot, highlight: true },
          { id: "lainnya", label: "Menu Lengkap", icon: Menu },
          { id: "profil", label: "Profil Guru", icon: User },
        ];
      case "orang_tua":
        return [
          { id: "beranda", label: "Beranda & Pantauan", icon: Home },
          { id: "anak_saya", label: "Anak Saya", icon: Users },
          { id: "perkembangan", label: "Perkembangan & Nilai", icon: BarChart3 },
          { id: "tugas_anak", label: "Tugas & PR", icon: FileText },
          { id: "mentor_ai_parent", label: "Mentor AI Orang Tua", icon: Bot },
          { id: "lainnya", label: "Menu Lengkap", icon: Menu },
          { id: "profil", label: "Pengaturan Akun", icon: User },
        ];
      case "kepala_sekolah":
        return [
          { id: "beranda", label: "Eksekutif Sekolah", icon: LayoutDashboard },
          { id: "akademik_sekolah", label: "Analitik Kurikulum", icon: BarChart3 },
          { id: "sdm_guru", label: "Manajemen Pendidik", icon: Users },
          { id: "profil", label: "Profil Sekolah", icon: User },
        ];
      case "staf_tu":
        return [
          { id: "beranda", label: "Beranda Utama", icon: LayoutDashboard },
          { id: "siswa", label: "Buku Induk Siswa", icon: GraduationCap },
          { id: "guru", label: "Direktori Guru & Staf", icon: Users },
          { id: "administrasi", label: "Layanan Administrasi", icon: FileText },
          { id: "profil", label: "Pengaturan Akun", icon: User },
        ];
      case "admin_sekolah":
        return [
          { id: "beranda", label: "Dashboard Admin", icon: LayoutDashboard },
          { id: "manajemen_user", label: "Hak Akses & User", icon: Users },
          { id: "konfigurasi", label: "Konfigurasi Sekolah", icon: ShieldCheck },
          { id: "profil", label: "Profil Admin", icon: User },
        ];
      case "super_admin":
        return [
          { id: "beranda", label: "Platform Overview", icon: LayoutDashboard },
          { id: "sekolah_nasional", label: "Jaringan Sekolah", icon: Users },
          { id: "ai_analytics", label: "Pengawasan AI & Billing", icon: Sliders },
          { id: "profil", label: "Super Admin Settings", icon: User },
        ];
      default:
        return [
          { id: "beranda", label: "Beranda", icon: Home },
          { id: "belajar", label: "Belajar", icon: BookOpen },
          { id: "mentor_ai", label: "Mentor AI", icon: Bot },
          { id: "prestasi", label: "Prestasi", icon: Award },
          { id: "profil", label: "Profil", icon: User },
        ];
    }
  };

  const navItems = getNavItems();

  return (
    <aside className="hidden md:flex flex-col w-64 border-r border-[#E7EAF0] bg-white h-screen sticky top-0 justify-between shrink-0 overflow-y-auto">
      <div className="flex flex-col">
        {/* Brand Header */}
        <div className="p-6 pb-4 border-b border-[#E7EAF0]/60 mb-3">
          <button
            onClick={() => {
              setActiveTab("beranda");
              setSubScreen(null);
            }}
            className="flex items-start text-left focus:outline-none hover:opacity-90 transition-opacity"
            title="ARVORA BY. ARVIN ERLANGGA"
          >
            <ArvoraLogo size="md" showSubtitle={true} showTagline={false} />
          </button>
        </div>

        {/* Current Active Mode / Role Switcher Pill */}
        <div className="mx-4 mb-3 p-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[9px] font-bold uppercase tracking-wider text-[#667085]">
              Role Aktif
            </span>
            <button
              onClick={() => setIsRoleSwitcherOpen(true)}
              className="text-[10px] font-bold text-[#1557D6] hover:underline"
            >
              Ganti Role
            </button>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-[#1557D6] text-white flex items-center justify-center text-[10px] font-bold shrink-0">
              {currentRole.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold text-[#172033] truncate capitalize">
                {currentRole.replace("_", " ")}
              </div>
              {currentRole === "siswa" && (
                <div className="text-[9px] text-[#667085] truncate">
                  {studentProfile.education_level.toUpperCase()} • {studentProfile.grade}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="px-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSubScreen(null);
                }}
                className={`w-full flex items-center gap-3 p-3 rounded-xl text-xs font-semibold transition-colors text-left ${
                  isActive
                    ? "bg-blue-50 text-[#1557D6]"
                    : item.highlight
                    ? "text-[#6C4CE8] hover:bg-purple-50"
                    : "text-[#667085] hover:bg-[#F7F9FC] hover:text-[#172033]"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-[#1557D6]" : item.highlight ? "text-[#6C4CE8]" : "text-[#667085]"}`} />
                <span className="truncate flex-1">{item.label}</span>
                {item.highlight && !isActive && (
                  <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-purple-100 text-[#6C4CE8]">
                    AI
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Promo & Account info */}
      <div className="mt-auto">
        {/* Trial Status Box (Gradient Card matching Editorial Aesthetic) */}
        <div className="p-4 m-4 bg-gradient-to-br from-[#6C4CE8] to-[#1557D6] rounded-2xl text-white shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold tracking-wide">
              PREMIUM TRIAL
            </span>
            <span className="text-[10px] opacity-90 font-semibold">
              {trialDaysRemaining} Hari Tersisa
            </span>
          </div>
          <p className="text-xs font-medium leading-relaxed mb-3 text-white/90">
            Buka semua fitur Mentor AI dan materi eksklusif sekarang.
          </p>
          <button
            onClick={() => setIsUpgradeModalOpen(true)}
            className="w-full bg-white hover:bg-blue-50 text-[#1557D6] py-2 rounded-lg text-xs font-bold shadow-sm transition-all"
          >
            Upgrade Sekarang
          </button>
        </div>

        {/* User Card matching Editorial Aesthetic */}
        <div
          onClick={() => setActiveTab("profil")}
          className="p-5 border-t border-[#E7EAF0] flex items-center gap-3 hover:bg-[#F7F9FC] cursor-pointer transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-[#18B7D9] border-2 border-white shadow-sm flex items-center justify-center text-white font-bold shrink-0">
            {currentUser.full_name.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[#172033] truncate">
              {currentUser.full_name}
            </p>
            <p className="text-[10px] text-[#667085] uppercase tracking-wide truncate">
              {currentRole === "siswa" ? `${studentProfile.education_level.toUpperCase()} ${studentProfile.grade}` : currentRole.replace("_", " ")}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
