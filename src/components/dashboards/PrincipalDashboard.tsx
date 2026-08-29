import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import {
  LayoutDashboard,
  BarChart3,
  GraduationCap,
  Users,
  School,
  BookOpen,
  Activity,
  Trophy,
  HeartHandshake,
  Megaphone,
  FileSpreadsheet,
  ChevronRight,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

import { PrincipalHomeView } from "../principal/PrincipalHomeView";
import { PrincipalAnalyticsView } from "../principal/PrincipalAnalyticsView";
import { PrincipalStudentsView } from "../principal/PrincipalStudentsView";
import { PrincipalTeachersView } from "../principal/PrincipalTeachersView";
import { PrincipalClassesView } from "../principal/PrincipalClassesView";
import { PrincipalAcademicView } from "../principal/PrincipalAcademicView";
import { PrincipalLearningMonitoringView } from "../principal/PrincipalLearningMonitoringView";
import { PrincipalAchievementsView } from "../principal/PrincipalAchievementsView";
import { PrincipalParentsView } from "../principal/PrincipalParentsView";
import { PrincipalAnnouncementsView } from "../principal/PrincipalAnnouncementsView";
import { PrincipalReportsView } from "../principal/PrincipalReportsView";

export type PrincipalSubView =
  | "home"
  | "analitik"
  | "siswa"
  | "guru"
  | "kelas"
  | "akademik"
  | "monitoring_belajar"
  | "prestasi"
  | "orang_tua"
  | "pengumuman"
  | "laporan";

export const PrincipalDashboard: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();
  const [currentView, setCurrentView] = useState<PrincipalSubView>("home");
  const [directCreateAnnouncement, setDirectCreateAnnouncement] = useState(false);

  // Synchronize with external activeTab from Sidebar/BottomNav
  useEffect(() => {
    if (activeTab === "akademik_sekolah") {
      setCurrentView("analitik");
    } else if (activeTab === "sdm_guru") {
      setCurrentView("guru");
    } else if (activeTab === "beranda" && (currentView === "analitik" || currentView === "guru")) {
      // Keep state or allow view switching
    }
  }, [activeTab]);

  const handleNavigate = (viewId: string) => {
    if (viewId === "pengumuman_create") {
      setCurrentView("pengumuman");
      setDirectCreateAnnouncement(true);
    } else {
      setDirectCreateAnnouncement(false);
      setCurrentView(viewId as PrincipalSubView);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navTabs: { id: PrincipalSubView; label: string; icon: React.ComponentType<any> }[] = [
    { id: "home", label: "Ikhtisar Utama", icon: LayoutDashboard },
    { id: "analitik", label: "Analitik Mutu", icon: BarChart3 },
    { id: "siswa", label: "Siswa", icon: GraduationCap },
    { id: "guru", label: "Guru", icon: Users },
    { id: "kelas", label: "Rombel Kelas", icon: School },
    { id: "akademik", label: "Struktur Kurikulum", icon: BookOpen },
    { id: "monitoring_belajar", label: "Dinamika Belajar", icon: Activity },
    { id: "prestasi", label: "Prestasi Siswa", icon: Trophy },
    { id: "orang_tua", label: "Kemitraan Ortu", icon: HeartHandshake },
    { id: "pengumuman", label: "Pengumuman", icon: Megaphone },
    { id: "laporan", label: "Pusat Laporan", icon: FileSpreadsheet },
  ];

  return (
    <div className="space-y-5 pb-20 md:pb-10 select-none">
      {/* Top Executive Navigation Bar */}
      <div className="bg-white p-1.5 rounded-3xl border border-[#E7EAF0] shadow-xs flex items-center gap-1 overflow-x-auto no-scrollbar">
        {navTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentView === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setDirectCreateAnnouncement(false);
                setCurrentView(tab.id);
              }}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? "bg-[#1557D6] text-white shadow-xs"
                  : "text-[#667085] hover:text-[#172033] hover:bg-[#F7F9FC]"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-[#667085]"}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-view Breadcrumb when not on home */}
      {currentView !== "home" && (
        <div className="flex items-center justify-between px-2">
          <button
            onClick={() => setCurrentView("home")}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1557D6] hover:text-blue-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda Eksekutif</span>
          </button>
          <div className="text-[11px] text-[#667085] flex items-center gap-1.5 font-medium">
            <span>Portal Kepala Sekolah</span>
            <ChevronRight className="w-3 h-3 text-[#667085]" />
            <span className="capitalize font-bold text-[#172033]">
              {navTabs.find((t) => t.id === currentView)?.label}
            </span>
          </div>
        </div>
      )}

      {/* View Router */}
      <div className="min-h-[500px]">
        {currentView === "home" && <PrincipalHomeView onNavigate={handleNavigate} />}
        {currentView === "analitik" && <PrincipalAnalyticsView />}
        {currentView === "siswa" && <PrincipalStudentsView />}
        {currentView === "guru" && <PrincipalTeachersView />}
        {currentView === "kelas" && <PrincipalClassesView />}
        {currentView === "akademik" && <PrincipalAcademicView />}
        {currentView === "monitoring_belajar" && <PrincipalLearningMonitoringView />}
        {currentView === "prestasi" && <PrincipalAchievementsView />}
        {currentView === "orang_tua" && <PrincipalParentsView />}
        {currentView === "pengumuman" && (
          <PrincipalAnnouncementsView
            isCreateModalOpenDirectly={directCreateAnnouncement}
            onCloseDirectCreateModal={() => setDirectCreateAnnouncement(false)}
          />
        )}
        {currentView === "laporan" && <PrincipalReportsView />}
      </div>
    </div>
  );
};
