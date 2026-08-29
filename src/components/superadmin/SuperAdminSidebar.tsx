import React from "react";
import {
  LayoutDashboard,
  Users,
  Building,
  GraduationCap,
  FileCheck,
  Bot,
  CreditCard,
  CheckCircle2,
  Settings2,
  BarChart3,
  Megaphone,
  Bell,
  Shield,
  History,
  Palette,
  Sliders,
  HelpCircle,
  AlertTriangle,
  Lock,
  ChevronRight,
  LogOut,
  X,
} from "lucide-react";
import { ArvoraLogo } from "../common/ArvoraLogo";
import { useApp } from "../../context/AppContext";

interface SuperAdminSidebarProps {
  currentTab: string;
  onSelectTab: (tabId: string) => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export const SUPER_ADMIN_NAV_SECTIONS = [
  {
    title: "UTAMA & RINGKASAN",
    items: [
      { id: "overview", label: "Dashboard Ringkasan", icon: LayoutDashboard, badge: "Live" },
      { id: "analytics", label: "Analytics & Laporan", icon: BarChart3 },
    ],
  },
  {
    title: "MANAJEMEN EKOSISTEM",
    items: [
      { id: "users", label: "Manajemen Pengguna", icon: Users },
      { id: "schools", label: "Manajemen Sekolah", icon: Building },
      { id: "education", label: "Manajemen Pendidikan", icon: GraduationCap },
      { id: "assignments_quizzes", label: "Tugas & Kuis Ekosistem", icon: FileCheck },
    ],
  },
  {
    title: "AI & MONETISASI",
    items: [
      { id: "mentor_ai", label: "Mentor AI ARVORA", icon: Bot, badge: "AI Core" },
      { id: "subscriptions", label: "Premium & Langganan", icon: CreditCard },
      { id: "payments", label: "Verifikasi Pembayaran", icon: CheckCircle2, badgeKey: "pendingPayments" },
      { id: "payment_settings", label: "Pengaturan Pembayaran", icon: Settings2 },
    ],
  },
  {
    title: "KOMUNIKASI & OPERASIONAL",
    items: [
      { id: "announcements", label: "Pengumuman Ekosistem", icon: Megaphone },
      { id: "notifications", label: "Notifikasi Sistem", icon: Bell },
      { id: "support", label: "Pusat Bantuan & Tiket", icon: HelpCircle },
      { id: "moderation", label: "Moderasi & Laporan", icon: AlertTriangle },
    ],
  },
  {
    title: "SISTEM & KEAMANAN",
    items: [
      { id: "security", label: "Keamanan & Sesi", icon: Shield },
      { id: "audit_log", label: "Audit Trail Log", icon: History },
      { id: "branding", label: "Identitas ARVORA", icon: Palette },
      { id: "settings", label: "Pengaturan Platform", icon: Sliders },
      { id: "private_mentorku", label: "Private Online (Mentorku)", icon: Lock, badge: "Soon" },
    ],
  },
];

export const SuperAdminSidebar: React.FC<SuperAdminSidebarProps> = ({
  currentTab,
  onSelectTab,
  isOpenMobile,
  onCloseMobile,
}) => {
  const { currentUser, logout, paymentTransactions } = useApp();

  const pendingPaymentsCount = paymentTransactions.filter(
    (t) => t.status === "PENDING_VERIFICATION"
  ).length;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#E7EAF0]">
      {/* Header Brand */}
      <div className="p-4 border-b border-[#E7EAF0] flex items-center justify-between">
        <div>
          <ArvoraLogo size="sm" showSubtitle={true} />
          <div className="mt-1.5 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200 uppercase tracking-wider">
              SUPER ADMIN PANEL
            </span>
          </div>
        </div>

        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Nav Items List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5 scrollbar-thin">
        {SUPER_ADMIN_NAV_SECTIONS.map((section, idx) => (
          <div key={idx} className="space-y-1">
            <div className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              {section.title}
            </div>
            <div className="space-y-0.5 pt-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                const badgeCount =
                  item.badgeKey === "pendingPayments" ? pendingPaymentsCount : null;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectTab(item.id);
                      if (onCloseMobile) onCloseMobile();
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#1557D6] text-white shadow-2xs font-bold"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-white" : "text-slate-500"}`} />
                      <span className="truncate">{item.label}</span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {badgeCount !== null && badgeCount > 0 && (
                        <span
                          className={`text-[10px] font-black px-1.5 py-0.2 rounded-full ${
                            isActive
                              ? "bg-amber-400 text-amber-950"
                              : "bg-amber-100 text-amber-900 animate-pulse"
                          }`}
                        >
                          {badgeCount}
                        </span>
                      )}
                      {item.badge && (
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.2 rounded-md ${
                            isActive
                              ? "bg-white/20 text-white"
                              : "bg-slate-100 text-slate-600 border border-slate-200"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Account Info Footer */}
      <div className="p-3 border-t border-[#E7EAF0] bg-slate-50/70">
        <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-white border border-[#E7EAF0] shadow-2xs">
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-900 truncate">
              {currentUser.full_name || "Super Admin"}
            </div>
            <div className="text-[10px] text-slate-500 truncate font-mono">
              {currentUser.email}
            </div>
          </div>
          <button
            onClick={logout}
            title="Keluar dari sesi Super Admin"
            className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors shrink-0 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Fixed Left) */}
      <aside className="hidden md:flex flex-col w-64 h-[calc(100vh-64px)] sticky top-16 shrink-0 select-none z-20">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 md:hidden flex select-none">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative flex flex-col w-72 max-w-[85vw] h-full bg-white z-10 shadow-xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
