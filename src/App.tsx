import React from "react";
import { AppContextProvider, useApp } from "./context/AppContext";
import { SplashScreen } from "./components/screens/SplashScreen";
import { OnboardingScreen } from "./components/screens/OnboardingScreen";
import { AuthScreen } from "./components/screens/AuthScreen";
import { StudentSetupScreen } from "./components/screens/StudentSetupScreen";
import { Header } from "./components/common/Header";
import { BottomNav } from "./components/common/BottomNav";
import { SidebarNav } from "./components/common/SidebarNav";
import { SubscriptionModal } from "./components/common/SubscriptionModal";
import { InteractiveQuizModal } from "./components/student/InteractiveQuizModal";
import { CategoryLevelsModal } from "./components/student/CategoryLevelsModal";
import { NotificationModal } from "./components/student/NotificationModal";
import { LevelUpModal } from "./components/student/LevelUpModal";
import { StudentProfileDetailModal } from "./components/common/StudentProfileDetailModal";

// Student Views
import { StudentDashboard } from "./components/student/StudentDashboard";
import { LearningScreen } from "./components/student/LearningScreen";
import { MentorAIScreen } from "./components/student/MentorAIScreen";
import { AchievementsScreen } from "./components/student/AchievementsScreen";
import { StudentAssignmentsView } from "./components/student/StudentAssignmentsView";
import { StudentQuizzesView } from "./components/student/StudentQuizzesView";
import { StudentGradesView } from "./components/student/StudentGradesView";
import { StudentProgressView } from "./components/student/StudentProgressView";
import { StudentScheduleView } from "./components/student/StudentScheduleView";
import { StudentClassView } from "./components/student/StudentClassView";
import { StudentAnnouncementsView } from "./components/student/StudentAnnouncementsView";
import { StudentNotificationsView } from "./components/student/StudentNotificationsView";
import { StudentGoalsView } from "./components/student/StudentGoalsView";
import { StudentSubscriptionView } from "./components/student/StudentSubscriptionView";
import { ProfileScreen } from "./components/screens/ProfileScreen";

// Role Dashboards
import { TeacherDashboard } from "./components/dashboards/TeacherDashboard";
import { ParentDashboard } from "./components/dashboards/ParentDashboard";
import { PrincipalDashboard } from "./components/dashboards/PrincipalDashboard";
import { TUDashboard } from "./components/dashboards/TUDashboard";
import { SchoolAdminDashboard } from "./components/dashboards/SchoolAdminDashboard";
import { SuperAdminDashboard } from "./components/dashboards/SuperAdminDashboard";

const MainAppContent: React.FC = () => {
  const {
    currentScreen,
    setCurrentScreen,
    currentRole,
    activeTab,
    toastMessage,
    hasCompletedOnboarding,
    setHasCompletedOnboarding,
  } = useApp();

  // 1. Initial Launch Sequences
  if (currentScreen === "splash") {
    return (
      <SplashScreen
        onFinish={() => {
          if (!hasCompletedOnboarding) {
            setCurrentScreen("onboarding");
          } else {
            setCurrentScreen("main");
          }
        }}
      />
    );
  }

  if (currentScreen === "onboarding") {
    return (
      <OnboardingScreen
        onComplete={() => {
          setHasCompletedOnboarding(true);
          setCurrentScreen("auth");
        }}
        onLoginClick={() => {
          setHasCompletedOnboarding(true);
          setCurrentScreen("auth");
        }}
      />
    );
  }

  if (currentScreen === "auth") {
    return (
      <AuthScreen
        onSuccess={(isStudentSetupRequired) => {
          if (isStudentSetupRequired) {
            setCurrentScreen("setup_student");
          } else {
            setCurrentScreen("main");
          }
        }}
      />
    );
  }

  if (currentScreen === "setup_student") {
    return (
      <StudentSetupScreen
        onComplete={() => {
          setCurrentScreen("main");
        }}
      />
    );
  }

  // 2. Main Dashboard & Workspace Routing
  const renderMainContent = () => {
    // If on Profile Tab (roles other than orang_tua)
    if (activeTab === "profil" && currentRole !== "orang_tua") {
      return <ProfileScreen />;
    }

    // Role-specific screens
    switch (currentRole) {
      case "siswa":
        switch (activeTab) {
          case "beranda":
            return <StudentDashboard />;
          case "belajar":
            return <LearningScreen />;
          case "mentor_ai":
            return <MentorAIScreen />;
          case "tugas":
            return <StudentAssignmentsView />;
          case "kuis":
            return <StudentQuizzesView />;
          case "nilai":
            return <StudentGradesView />;
          case "progress":
            return <StudentProgressView />;
          case "target":
            return <StudentGoalsView />;
          case "jadwal":
            return <StudentScheduleView />;
          case "kelas_saya":
            return <StudentClassView />;
          case "pengumuman":
            return <StudentAnnouncementsView />;
          case "notifikasi":
            return <StudentNotificationsView />;
          case "langganan":
            return <StudentSubscriptionView />;
          case "prestasi":
            return <AchievementsScreen />;
          case "profil":
            return <ProfileScreen />;
          default:
            return <StudentDashboard />;
        }

      case "guru":
        return <TeacherDashboard />;

      case "orang_tua":
        return <ParentDashboard />;

      case "kepala_sekolah":
        return <PrincipalDashboard />;

      case "staf_tu":
        return <TUDashboard />;

      case "admin_sekolah":
        return <SchoolAdminDashboard />;

      case "super_admin":
        return <SuperAdminDashboard />;

      default:
        return <StudentDashboard />;
    }
  };

  // If user is logged in as Super Admin, render the dedicated Super Admin Console
  if (currentRole === "super_admin") {
    return (
      <div className="min-h-screen bg-[#F7F9FC] text-[#172033] flex flex-col antialiased selection:bg-[#1557D6] selection:text-white">
        {toastMessage && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-[#172033] text-white text-xs font-bold rounded-full shadow-lg border border-white/10 animate-fade-in flex items-center gap-2">
            <span>{toastMessage}</span>
          </div>
        )}
        <NotificationModal />
        <SuperAdminDashboard />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#172033] flex flex-col antialiased selection:bg-[#1557D6] selection:text-white">
      {/* Toast Feedback Notification */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-[#172033] text-white text-xs font-bold rounded-full shadow-lg border border-white/10 animate-fade-in flex items-center gap-2">
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Modals */}
      <SubscriptionModal />
      <InteractiveQuizModal />
      <CategoryLevelsModal />
      <NotificationModal />
      <LevelUpModal />
      <StudentProfileDetailModal />

      <div className="flex flex-1">
        {/* Desktop Sidebar Navigation */}
        <SidebarNav />

        {/* Main Content Viewport */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Sticky Header */}
          <Header />

          {/* Body Content */}
          <main
            className={`flex-1 w-full ${
              activeTab === "mentor_ai" && currentRole === "siswa"
                ? "p-0 md:p-2 max-w-full"
                : "p-4 md:p-6 max-w-6xl mx-auto"
            }`}
          >
            {renderMainContent()}
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <BottomNav />
    </div>
  );
};

export default function App() {
  return (
    <AppContextProvider>
      <MainAppContent />
    </AppContextProvider>
  );
}
