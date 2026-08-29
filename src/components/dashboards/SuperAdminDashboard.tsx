import React, { useState, useEffect } from "react";
import { useApp, SUPER_ADMIN_EMAIL } from "../../context/AppContext";
import { SuperAdminSidebar, SUPER_ADMIN_NAV_SECTIONS } from "../superadmin/SuperAdminSidebar";
import { SuperAdminHeader } from "../superadmin/SuperAdminHeader";
import { SuperAdminOverview } from "../superadmin/SuperAdminOverview";
import { SuperAdminUserManager } from "../superadmin/SuperAdminUserManager";
import { SuperAdminSchoolManager } from "../superadmin/SuperAdminSchoolManager";
import { SuperAdminEducationManager } from "../superadmin/SuperAdminEducationManager";
import { SuperAdminAssignmentsQuizzes } from "../superadmin/SuperAdminAssignmentsQuizzes";
import { SuperAdminMentorAI } from "../superadmin/SuperAdminMentorAI";
import { SuperAdminSubscriptions } from "../superadmin/SuperAdminSubscriptions";
import { PaymentVerificationManager } from "../admin/PaymentVerificationManager";
import { SuperAdminPaymentSettings } from "../superadmin/SuperAdminPaymentSettings";
import { SuperAdminAnalytics } from "../superadmin/SuperAdminAnalytics";
import { SuperAdminAnnouncements } from "../superadmin/SuperAdminAnnouncements";
import { SuperAdminNotifications } from "../superadmin/SuperAdminNotifications";
import { SuperAdminSecurity } from "../superadmin/SuperAdminSecurity";
import { SuperAdminAuditLog } from "../superadmin/SuperAdminAuditLog";
import { SuperAdminBranding } from "../superadmin/SuperAdminBranding";
import { SuperAdminSystemSettings } from "../superadmin/SuperAdminSystemSettings";
import { SuperAdminSupport } from "../superadmin/SuperAdminSupport";
import { SuperAdminModeration } from "../superadmin/SuperAdminModeration";
import { SuperAdminPrivateMentorku } from "../superadmin/SuperAdminPrivateMentorku";
import { ShieldAlert, LogOut } from "lucide-react";

export const SuperAdminDashboard: React.FC = () => {
  const {
    currentUser,
    currentRole,
    superAdminActiveTab,
    setSuperAdminActiveTab,
    logout,
  } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Security guard: Ensure only Super Admin can access
  const isAuthorized =
    currentUser.role === "super_admin" || currentUser.email === SUPER_ADMIN_EMAIL;

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-[#F7F9FC] flex items-center justify-center p-4 select-none">
        <div className="bg-white p-8 rounded-3xl border border-rose-200 shadow-xl max-w-md w-full text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 font-display">
            Akses Ditolak (403 Forbidden)
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Anda tidak memiliki hak otorisasi untuk mengakses Konsol Super Admin ARVORA.
          </p>
          <div className="pt-2">
            <button
              onClick={logout}
              className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Kembali ke Halaman Masuk</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Find active tab title
  let activeTabTitle = "Dashboard Super Admin";
  for (const sec of SUPER_ADMIN_NAV_SECTIONS) {
    const found = sec.items.find((it) => it.id === superAdminActiveTab);
    if (found) {
      activeTabTitle = found.label;
      break;
    }
  }

  // Render Submodule content
  const renderActiveModule = () => {
    switch (superAdminActiveTab) {
      case "overview":
        return <SuperAdminOverview onNavigate={setSuperAdminActiveTab} />;
      case "users":
        return <SuperAdminUserManager />;
      case "schools":
        return <SuperAdminSchoolManager />;
      case "education":
        return <SuperAdminEducationManager />;
      case "assignments_quizzes":
        return <SuperAdminAssignmentsQuizzes />;
      case "mentor_ai":
        return <SuperAdminMentorAI />;
      case "subscriptions":
        return <SuperAdminSubscriptions />;
      case "payments":
        return <PaymentVerificationManager />;
      case "payment_settings":
        return <SuperAdminPaymentSettings />;
      case "analytics":
        return <SuperAdminAnalytics />;
      case "announcements":
        return <SuperAdminAnnouncements />;
      case "notifications":
        return <SuperAdminNotifications />;
      case "security":
        return <SuperAdminSecurity />;
      case "audit_log":
        return <SuperAdminAuditLog />;
      case "branding":
        return <SuperAdminBranding />;
      case "settings":
        return <SuperAdminSystemSettings />;
      case "support":
        return <SuperAdminSupport />;
      case "moderation":
        return <SuperAdminModeration />;
      case "private_mentorku":
        return <SuperAdminPrivateMentorku />;
      default:
        return <SuperAdminOverview onNavigate={setSuperAdminActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex flex-col">
      {/* Top Header */}
      <SuperAdminHeader
        activeTabTitle={activeTabTitle}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />

      {/* Body: Sidebar + Main Content */}
      <div className="flex-1 flex w-full max-w-[1600px] mx-auto">
        {/* Left Sidebar */}
        <SuperAdminSidebar
          currentTab={superAdminActiveTab}
          onSelectTab={setSuperAdminActiveTab}
          isOpenMobile={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        {/* Center Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 max-w-full">
          {renderActiveModule()}
        </main>
      </div>
    </div>
  );
};
