import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { PairChildModal } from "../common/PairChildModal";
import { ParentHomeView } from "../parent/ParentHomeView";
import { ParentChildrenView } from "../parent/ParentChildrenView";
import { ParentProgressView } from "../parent/ParentProgressView";
import { ParentTasksView } from "../parent/ParentTasksView";
import { ParentAcademicView } from "../parent/ParentAcademicView";
import { ParentActivityView } from "../parent/ParentActivityView";
import { ParentAchievementsView } from "../parent/ParentAchievementsView";
import { ParentMentorAIView } from "../parent/ParentMentorAIView";
import { ParentSchoolView } from "../parent/ParentSchoolView";
import { ParentTeachersView } from "../parent/ParentTeachersView";
import { ParentAnnouncementsView } from "../parent/ParentAnnouncementsView";
import { ParentNotificationsView } from "../parent/ParentNotificationsView";
import { ParentSubscriptionView } from "../parent/ParentSubscriptionView";
import { ParentProfileView } from "../parent/ParentProfileView";
import { ParentMoreMenuModal } from "../parent/ParentMoreMenuModal";

export const ParentDashboard: React.FC = () => {
  const {
    currentUser,
    students,
    parentLinks,
    school,
    assignments,
    announcements,
    subscription,
    trialDaysRemaining,
    selectedChildId,
    setSelectedChildId,
    activeTab,
    setActiveTab,
    unpairChild,
    setIsUpgradeModalOpen,
    setIsRoleSwitcherOpen,
    logout,
    updateCurrentUser,
    showToast,
  } = useApp();

  const [isPairModalOpen, setIsPairModalOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  // 1. Resolve real linked students for current parent
  const linkedStudents = students.filter((s) =>
    parentLinks.some((link) => link.student_id === s.student_id)
  );

  // 2. Active child resolution - STRICT: only from linkedStudents or null!
  const activeChild =
    linkedStudents.find((s) => s.student_id === selectedChildId) ||
    (linkedStudents.length > 0 ? linkedStudents[0] : null);

  const handleSelectChild = (studentId: string) => {
    setSelectedChildId(studentId);
    showToast("Profil anak aktif berhasil diubah.");
  };

  const handleUnpairChild = (studentId: string) => {
    unpairChild(studentId);
    if (selectedChildId === studentId) {
      const remaining = linkedStudents.filter((s) => s.student_id !== studentId);
      if (remaining.length > 0) {
        setSelectedChildId(remaining[0].student_id);
      }
    }
    showToast("Tautan akun anak berhasil dilepaskan.");
  };

  const handleNavigateTab = (tabId: string) => {
    if (tabId === "lainnya") {
      setIsMoreMenuOpen(true);
    } else {
      setActiveTab(tabId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Render Subview based on activeTab
  const renderCurrentView = () => {
    switch (activeTab) {
      case "anak_saya":
        return (
          <ParentChildrenView
            linkedStudents={linkedStudents}
            activeChildId={activeChild ? activeChild.student_id : ""}
            onSelectChild={handleSelectChild}
            onOpenPairModal={() => setIsPairModalOpen(true)}
            onUnpairChild={handleUnpairChild}
            onNavigateTab={handleNavigateTab}
            schoolName={school.name}
          />
        );

      case "perkembangan":
        return (
          <ParentProgressView
            activeChild={activeChild}
            onOpenPairModal={() => setIsPairModalOpen(true)}
            onNavigateTab={handleNavigateTab}
            schoolName={school.name}
          />
        );

      case "tugas_anak":
        return (
          <ParentTasksView
            activeChild={activeChild}
            assignments={assignments}
            onOpenPairModal={() => setIsPairModalOpen(true)}
            onNavigateTab={handleNavigateTab}
          />
        );

      case "akademik_anak":
      case "rapor_akademik":
        return (
          <ParentAcademicView
            activeChild={activeChild}
            onOpenPairModal={() => setIsPairModalOpen(true)}
            schoolName={school.name}
          />
        );

      case "aktivitas_anak":
        return (
          <ParentActivityView
            activeChild={activeChild}
            onOpenPairModal={() => setIsPairModalOpen(true)}
          />
        );

      case "prestasi_anak":
        return (
          <ParentAchievementsView
            activeChild={activeChild}
            onOpenPairModal={() => setIsPairModalOpen(true)}
          />
        );

      case "mentor_ai_parent":
      case "mentor_ai":
        return (
          <ParentMentorAIView
            activeChild={activeChild}
            assignments={assignments}
            parentName={currentUser.full_name}
            onOpenPairModal={() => setIsPairModalOpen(true)}
          />
        );

      case "sekolah_anak":
        return (
          <ParentSchoolView
            school={school}
            activeChild={activeChild}
          />
        );

      case "guru_anak":
        return (
          <ParentTeachersView
            activeChild={activeChild}
          />
        );

      case "pengumuman_anak":
      case "pengumuman":
        return (
          <ParentAnnouncementsView
            announcements={announcements}
            activeChild={activeChild}
          />
        );

      case "notifikasi_anak":
        return (
          <ParentNotificationsView
            activeChild={activeChild}
          />
        );

      case "langganan_anak":
        return (
          <ParentSubscriptionView
            subscription={subscription}
            trialDaysRemaining={trialDaysRemaining}
            onOpenUpgradeModal={() => setIsUpgradeModalOpen(true)}
          />
        );

      case "profil":
        return (
          <ParentProfileView
            currentUser={currentUser}
            linkedStudents={linkedStudents}
            onUpdateUser={updateCurrentUser}
            onLogout={logout}
            onOpenRoleSwitcher={() => setIsRoleSwitcherOpen(true)}
            onOpenPairModal={() => setIsPairModalOpen(true)}
          />
        );

      case "beranda":
      default:
        return (
          <ParentHomeView
            currentUser={currentUser}
            linkedStudents={linkedStudents}
            activeChild={activeChild}
            school={school}
            assignments={assignments}
            announcements={announcements}
            trialDaysRemaining={trialDaysRemaining}
            onSelectChild={handleSelectChild}
            onOpenPairModal={() => setIsPairModalOpen(true)}
            onNavigateTab={handleNavigateTab}
            onOpenMoreMenu={() => setIsMoreMenuOpen(true)}
            onOpenUpgradeModal={() => setIsUpgradeModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="space-y-6 pb-24 md:pb-12 select-none">
      {/* Pair Child Modal */}
      <PairChildModal
        isOpen={isPairModalOpen}
        onClose={() => setIsPairModalOpen(false)}
      />

      {/* More Menu Modal */}
      <ParentMoreMenuModal
        isOpen={isMoreMenuOpen}
        onClose={() => setIsMoreMenuOpen(false)}
        onNavigate={handleNavigateTab}
        activeTab={activeTab}
      />

      {/* Main Dynamic View Area */}
      {renderCurrentView()}
    </div>
  );
};
