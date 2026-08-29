import React, { createContext, useContext, useState, useEffect } from "react";
import {
  User,
  UserRole,
  StudentProfile,
  TeacherProfile,
  ParentProfile,
  EducationLevel,
  Subject,
  Chapter,
  QuestionItem,
  Subscription,
  AchievementBadge,
  LearningCategory,
  LessonLevel,
  DailyChallenge,
  InAppNotification,
  WeeklyStudyDay,
} from "../types";
import {
  INITIAL_USERS,
  INITIAL_STUDENT_PROFILES,
  INITIAL_TEACHER_PROFILE,
  INITIAL_PARENT_PROFILE,
  INITIAL_SUBJECTS,
  INITIAL_CHAPTERS,
  INITIAL_QUESTIONS,
  INITIAL_BADGES,
  INITIAL_SUBSCRIPTION,
  INITIAL_LEARNING_CATEGORIES,
  INITIAL_LESSON_LEVELS,
  INITIAL_DAILY_CHALLENGES,
  INITIAL_IN_APP_NOTIFICATIONS,
  INITIAL_WEEKLY_STREAK,
} from "../data/mockData";

export type ScreenState = "splash" | "onboarding" | "auth" | "setup_student" | "main";

interface AppContextType {
  // Auth & Screen State
  currentScreen: ScreenState;
  setCurrentScreen: (screen: ScreenState) => void;
  currentUser: User;
  setCurrentUser: (user: User) => void;
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (val: boolean) => void;
  hasCompletedOnboarding: boolean;
  setHasCompletedOnboarding: (val: boolean) => void;
  logout: () => void;

  // Student Profile & Level
  studentProfile: StudentProfile;
  updateStudentProfile: (updates: Partial<StudentProfile>) => void;
  setEducationLevel: (level: EducationLevel, grade: string) => void;

  // Teacher & Parent Profiles
  teacherProfile: TeacherProfile;
  parentProfile: ParentProfile;

  // Tahap 2: Learning Categories & Levels
  categories: LearningCategory[];
  activeCategory: LearningCategory | null;
  setActiveCategory: (cat: LearningCategory | null) => void;
  lessonLevels: Record<string, LessonLevel[]>;
  activeLevel: LessonLevel | null;
  setActiveLevel: (lvl: LessonLevel | null) => void;

  // Tahap 2: Interactive Quiz Engine
  isQuizModalOpen: boolean;
  setIsQuizModalOpen: (open: boolean) => void;
  quizLevel: LessonLevel | null;
  startQuizForLevel: (lvl: LessonLevel) => void;
  completeLessonLevel: (lvl: LessonLevel, earnedXP: number) => void;

  // Tahap 2: Daily Challenges
  dailyChallenges: DailyChallenge[];
  completeDailyChallenge: (id: string) => void;
  claimDailyChallengeReward: (id: string) => void;

  // Tahap 2: In-App Notifications
  inAppNotifications: InAppNotification[];
  unreadNotificationsCount: number;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  isNotificationModalOpen: boolean;
  setIsNotificationModalOpen: (open: boolean) => void;

  // Tahap 2: Level Up Celebration
  isLevelUpModalOpen: boolean;
  setIsLevelUpModalOpen: (open: boolean) => void;
  newLevelAchieved: number;

  // Tahap 2: Weekly Streak Tracker
  weeklyStreak: WeeklyStudyDay[];

  // Filtered Content based on Education Level & Grade
  subjects: Subject[];
  activeSubject: Subject | null;
  setActiveSubject: (subj: Subject | null) => void;
  chapters: Record<string, Chapter[]>;
  questions: QuestionItem[];
  badges: AchievementBadge[];
  unlockBadge: (badgeId: string) => void;
  addXP: (amount: number) => void;
  markChapterComplete: (chapterId: string) => void;

  // Subscription & Trial
  subscription: Subscription;
  trialDaysRemaining: number;
  trialHoursRemaining: number;
  isUpgradeModalOpen: boolean;
  setIsUpgradeModalOpen: (open: boolean) => void;
  isRoleSwitcherOpen: boolean;
  setIsRoleSwitcherOpen: (open: boolean) => void;

  // Active Screen Navigation (for single SPA experience)
  activeTab: string;
  setActiveTab: (tab: string) => void;
  subScreen: string | null;
  setSubScreen: (screen: string | null) => void;
  
  // Notification Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Flow screen
  const [currentScreen, setCurrentScreen] = useState<ScreenState>("splash");
  
  // User state
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USERS.siswa_smp);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState<boolean>(true);

  // Active Student Profile
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(INITIAL_STUDENT_PROFILES.smp);
  const [teacherProfile] = useState<TeacherProfile>(INITIAL_TEACHER_PROFILE);
  const [parentProfile] = useState<ParentProfile>(INITIAL_PARENT_PROFILE);

  // Tahap 2: Learning Categories & Levels
  const [categories, setCategories] = useState<LearningCategory[]>(INITIAL_LEARNING_CATEGORIES);
  const [activeCategory, setActiveCategory] = useState<LearningCategory | null>(null);
  const [lessonLevels, setLessonLevels] = useState<Record<string, LessonLevel[]>>(INITIAL_LESSON_LEVELS);
  const [activeLevel, setActiveLevel] = useState<LessonLevel | null>(null);

  // Tahap 2: Interactive Quiz
  const [isQuizModalOpen, setIsQuizModalOpen] = useState<boolean>(false);
  const [quizLevel, setQuizLevel] = useState<LessonLevel | null>(null);

  // Tahap 2: Daily Challenges
  const [dailyChallenges, setDailyChallenges] = useState<DailyChallenge[]>(INITIAL_DAILY_CHALLENGES);

  // Tahap 2: In-App Notifications
  const [inAppNotifications, setInAppNotifications] = useState<InAppNotification[]>(INITIAL_IN_APP_NOTIFICATIONS);
  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState<boolean>(false);

  // Tahap 2: Level Up Celebration
  const [isLevelUpModalOpen, setIsLevelUpModalOpen] = useState<boolean>(false);
  const [newLevelAchieved, setNewLevelAchieved] = useState<number>(5);

  // Tahap 2: Weekly Streak Tracker
  const [weeklyStreak, setWeeklyStreak] = useState<WeeklyStudyDay[]>(INITIAL_WEEKLY_STREAK);

  // Legacy/Original Content state
  const [activeSubject, setActiveSubject] = useState<Subject | null>(null);
  const [chapters, setChapters] = useState<Record<string, Chapter[]>>(INITIAL_CHAPTERS);
  const [questions] = useState<QuestionItem[]>(INITIAL_QUESTIONS);
  const [badges, setBadges] = useState<AchievementBadge[]>(INITIAL_BADGES);

  // Subscription state
  const [subscription] = useState<Subscription>(INITIAL_SUBSCRIPTION);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState<boolean>(false);
  const [isRoleSwitcherOpen, setIsRoleSwitcherOpen] = useState<boolean>(false);

  // UI Navigation
  const [activeTab, setActiveTab] = useState<string>("beranda");
  const [subScreen, setSubScreen] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Calculate Trial Countdown (72h / 3 days)
  const [trialDaysRemaining, setTrialDaysRemaining] = useState<number>(3);
  const [trialHoursRemaining, setTrialHoursRemaining] = useState<number>(72);

  useEffect(() => {
    const expires = new Date(subscription.trial_expires_at).getTime();
    const now = new Date().getTime();
    const diffHours = Math.max(0, Math.round((expires - now) / (1000 * 60 * 60)));
    const diffDays = Math.ceil(diffHours / 24);
    setTrialHoursRemaining(diffHours > 0 ? diffHours : 72);
    setTrialDaysRemaining(diffDays > 0 ? diffDays : 3);
  }, [subscription.trial_expires_at]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3200);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setCurrentScreen("auth");
    showToast("Anda telah keluar dari akun ARVORA.");
  };

  const unlockBadge = (badgeId: string) => {
    setBadges((prev) =>
      prev.map((b) =>
        b.id === badgeId ? { ...b, is_unlocked: true, unlocked_at: new Date().toISOString() } : b
      )
    );
  };

  const addXP = (amount: number) => {
    setStudentProfile((prev) => {
      const newXP = prev.xp + amount;
      const calculatedLevel = Math.floor(newXP / 300) + 1;
      
      if (calculatedLevel > prev.level) {
        setNewLevelAchieved(calculatedLevel);
        setIsLevelUpModalOpen(true);
        // Add notification for level up
        setInAppNotifications((notifs) => [
          {
            id: `notif_lvl_${Date.now()}`,
            title: "🎉 Kamu naik Level!",
            message: `Hebat Aisyah! Kamu sekarang mencapai Level ${calculatedLevel}!`,
            type: "level_up",
            read: false,
            timestamp: "Baru saja",
            icon: "🎉",
          },
          ...notifs,
        ]);
      }
      return {
        ...prev,
        xp: newXP,
        level: calculatedLevel,
        today_questions_solved: prev.today_questions_solved + 1,
      };
    });
  };

  const startQuizForLevel = (lvl: LessonLevel) => {
    setQuizLevel(lvl);
    setIsQuizModalOpen(true);
  };

  const completeLessonLevel = (lvl: LessonLevel, earnedXP: number) => {
    // 1. Mark current level as completed
    setLessonLevels((prev) => {
      const catLevels = prev[lvl.categoryId] || [];
      const updatedLevels = catLevels.map((l) => {
        if (l.id === lvl.id) {
          return { ...l, isCompleted: true };
        }
        // Unlock next sequential level
        if (l.levelNumber === lvl.levelNumber + 1) {
          return { ...l, isLocked: false };
        }
        return l;
      });
      return { ...prev, [lvl.categoryId]: updatedLevels };
    });

    // 2. Update category completed count
    setCategories((prev) =>
      prev.map((c) => {
        if (c.id === lvl.categoryId) {
          const completed = Math.min(c.totalLevels, c.completedLevels + 1);
          return { ...c, completedLevels: completed };
        }
        return c;
      })
    );

    // 3. Add XP (+25 bonus for level completion)
    addXP(earnedXP + 25);

    // 4. Progress daily challenge if category matches
    setDailyChallenges((prev) =>
      prev.map((ch) => {
        if (ch.id === "ch_math_5" && lvl.categoryId === "cat_matematika") {
          const nextProg = Math.min(ch.target, ch.currentProgress + 1);
          return { ...ch, currentProgress: nextProg, isCompleted: nextProg >= ch.target };
        }
        if (ch.id === "ch_read_1" && lvl.categoryId === "cat_membaca") {
          return { ...ch, currentProgress: ch.target, isCompleted: true };
        }
        if (ch.id === "ch_know_quiz" && lvl.categoryId === "cat_pengetahuan") {
          const nextProg = Math.min(ch.target, ch.currentProgress + 1);
          return { ...ch, currentProgress: nextProg, isCompleted: nextProg >= ch.target };
        }
        return ch;
      })
    );

    showToast(`✓ Level Selesai! +${earnedXP + 25} XP`);
  };

  const completeDailyChallenge = (challengeId: string) => {
    setDailyChallenges((prev) =>
      prev.map((ch) =>
        ch.id === challengeId ? { ...ch, currentProgress: ch.target, isCompleted: true } : ch
      )
    );
  };

  const claimDailyChallengeReward = (challengeId: string) => {
    const challenge = dailyChallenges.find((ch) => ch.id === challengeId);
    if (!challenge || challenge.isClaimed) return;

    setDailyChallenges((prev) =>
      prev.map((ch) => (ch.id === challengeId ? { ...ch, isClaimed: true } : ch))
    );
    addXP(challenge.rewardXP);
    showToast(`⭐ Berhasil klaim +${challenge.rewardXP} XP Tantangan Harian!`);
  };

  const markNotificationAsRead = (id: string) => {
    setInAppNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setInAppNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast("Semua notifikasi ditandai sudah dibaca.");
  };

  const unreadNotificationsCount = inAppNotifications.filter((n) => !n.read).length;

  const markChapterComplete = (chapterId: string) => {
    setChapters((prev) => {
      const updated = { ...prev };
      Object.keys(updated).forEach((subj) => {
        updated[subj] = updated[subj].map((ch) =>
          ch.id === chapterId ? { ...ch, is_completed: true } : ch
        );
      });
      return updated;
    });
    addXP(100);
    showToast("🎉 Bab Selesai! +100 XP");
  };

  const setRole = (newRole: UserRole) => {
    let targetUser: User;
    if (newRole === "siswa") {
      targetUser = INITIAL_USERS.siswa_smp;
    } else if (newRole === "guru") {
      targetUser = INITIAL_USERS.guru;
    } else if (newRole === "orang_tua") {
      targetUser = INITIAL_USERS.orang_tua;
    } else if (newRole === "kepala_sekolah") {
      targetUser = INITIAL_USERS.kepala_sekolah;
    } else if (newRole === "staf_tu") {
      targetUser = INITIAL_USERS.staf_tu;
    } else if (newRole === "admin_sekolah") {
      targetUser = INITIAL_USERS.admin_sekolah;
    } else {
      targetUser = INITIAL_USERS.super_admin;
    }
    setCurrentUser(targetUser);
    setActiveTab("beranda");
    setSubScreen(null);
    showToast(`Beralih ke mode: ${targetUser.role.toUpperCase()} (${targetUser.full_name})`);
  };

  const setEducationLevel = (level: EducationLevel, grade: string) => {
    const profile = INITIAL_STUDENT_PROFILES[level] || INITIAL_STUDENT_PROFILES.smp;
    setStudentProfile({
      ...profile,
      education_level: level,
      grade: grade,
    });
    setActiveSubject(null);
    showToast(`Jenjang diatur ke ${level.toUpperCase()} - ${grade}`);
  };

  const updateStudentProfile = (updates: Partial<StudentProfile>) => {
    setStudentProfile((prev) => ({ ...prev, ...updates }));
  };

  // Filter subjects strictly based on the active student's level
  const filteredSubjects = INITIAL_SUBJECTS.filter(
    (subj) => subj.education_level === studentProfile.education_level
  );

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
        currentUser,
        setCurrentUser,
        currentRole: currentUser.role,
        setRole,
        isLoggedIn,
        setIsLoggedIn,
        hasCompletedOnboarding,
        setHasCompletedOnboarding,
        logout,
        studentProfile,
        updateStudentProfile,
        setEducationLevel,
        teacherProfile,
        parentProfile,
        categories,
        activeCategory,
        setActiveCategory,
        lessonLevels,
        activeLevel,
        setActiveLevel,
        isQuizModalOpen,
        setIsQuizModalOpen,
        quizLevel,
        startQuizForLevel,
        completeLessonLevel,
        dailyChallenges,
        completeDailyChallenge,
        claimDailyChallengeReward,
        inAppNotifications,
        unreadNotificationsCount,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        isNotificationModalOpen,
        setIsNotificationModalOpen,
        isLevelUpModalOpen,
        setIsLevelUpModalOpen,
        newLevelAchieved,
        weeklyStreak,
        subjects: filteredSubjects,
        activeSubject,
        setActiveSubject,
        chapters,
        questions,
        badges,
        unlockBadge,
        addXP,
        markChapterComplete,
        subscription,
        trialDaysRemaining,
        trialHoursRemaining,
        isUpgradeModalOpen,
        setIsUpgradeModalOpen,
        isRoleSwitcherOpen,
        setIsRoleSwitcherOpen,
        activeTab,
        setActiveTab,
        subScreen,
        setSubScreen,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const AppProvider = AppContextProvider;

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppContextProvider");
  }
  return context;
};
