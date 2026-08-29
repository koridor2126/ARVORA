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
  ResumeLearningState,
  School,
  EcosystemClass,
  ClassStudent,
  Assignment,
  QuizExamItem,
  SchoolAnnouncement,
  ParentStudentLink,
  TeacherLessonModule,
  StaffTUAdminDoc,
  SchoolStaffMember,
  StudentSubmission,
  UserVerificationItem,
  PlatformRegisteredSchool,
  PlatformAuditLog,
  PaymentTransaction,
  PaymentSettings,
  PlatformSystemSettings,
  AISystemSettings,
  PlatformSupportTicket,
  PlatformModerationItem,
} from "../types";
import {
  INITIAL_USERS,
  INITIAL_PLATFORM_USERS,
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
import { INITIAL_RESUME_STATE } from "../data/curriculumData";
import {
  DEFAULT_PAYMENT_SETTINGS,
  DEFAULT_PLATFORM_SETTINGS,
  DEFAULT_AI_SETTINGS,
} from "../data/productionData";
import {
  ECOSYSTEM_SCHOOL,
  ECOSYSTEM_CLASSES,
  ECOSYSTEM_STUDENTS,
  ECOSYSTEM_ASSIGNMENTS,
  ECOSYSTEM_QUIZZES_EXAMS,
  ECOSYSTEM_ANNOUNCEMENTS,
  ECOSYSTEM_PARENT_LINKS,
  ECOSYSTEM_TEACHER_MODULES,
  ECOSYSTEM_TU_DOCS,
  ECOSYSTEM_STAFF_MEMBERS,
  ECOSYSTEM_SUBMISSIONS,
  ECOSYSTEM_VERIFICATIONS,
  ECOSYSTEM_PLATFORM_SCHOOLS,
  ECOSYSTEM_AUDIT_LOGS,
  ECOSYSTEM_PAYMENT_TRANSACTIONS,
} from "../data/ecosystemData";

export type ScreenState = "splash" | "onboarding" | "auth" | "setup_student" | "main";

const STORAGE_KEYS = {
  USER: "arvora_prod_user",
  ROLE: "arvora_prod_role",
  LOGGED_IN: "arvora_prod_logged_in",
  ONBOARDING: "arvora_prod_onboarding",
  STUDENT_PROFILE: "arvora_prod_student_profile",
  CLASSES: "arvora_prod_classes",
  STUDENTS: "arvora_prod_students",
  ASSIGNMENTS: "arvora_prod_assignments",
  QUIZZES: "arvora_prod_quizzes",
  ANNOUNCEMENTS: "arvora_prod_announcements",
  PARENT_LINKS: "arvora_prod_parent_links",
  TEACHER_MODULES: "arvora_prod_teacher_modules",
  TU_DOCS: "arvora_prod_tu_docs",
  STAFF_MEMBERS: "arvora_prod_staff_members",
  SUBMISSIONS: "arvora_prod_submissions",
  VERIFICATIONS: "arvora_prod_verifications",
  PLATFORM_SCHOOLS: "arvora_prod_platform_schools",
  AUDIT_LOGS: "arvora_prod_audit_logs",
  SCHOOL_INFO: "arvora_prod_school_info",
  NOTIFICATIONS: "arvora_prod_notifications",
  BADGES: "arvora_prod_badges",
  BOOKMARKS: "arvora_prod_bookmarks",
  RESUME: "arvora_prod_resume",
  PAYMENT_SETTINGS: "arvora_prod_payment_settings",
  PAYMENT_TRANSACTIONS: "arvora_prod_payment_transactions",
  SUBSCRIPTION: "arvora_prod_subscription",
  USERS_LIST: "arvora_prod_users_list",
  PLATFORM_SETTINGS: "arvora_prod_platform_settings",
  AI_SETTINGS: "arvora_prod_ai_settings",
  SUPPORT_TICKETS: "arvora_prod_support_tickets",
  MODERATION_ITEMS: "arvora_prod_moderation_items",
  SUPER_ADMIN_ACTIVE_TAB: "arvora_prod_super_admin_tab",
};

interface AppContextType {
  // Auth & Screen State
  currentScreen: ScreenState;
  setCurrentScreen: (screen: ScreenState) => void;
  currentUser: User;
  setCurrentUser: (user: User) => void;
  updateCurrentUser: (updates: Partial<User>) => void;
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (val: boolean) => void;
  hasCompletedOnboarding: boolean;
  setHasCompletedOnboarding: (val: boolean) => void;
  logout: () => void;

  // Super Admin Platform State & Control
  usersList: User[];
  addUser: (u: Omit<User, "id" | "created_at" | "updated_at">) => void;
  updateUser: (id: string, updates: Partial<User>) => void;
  updateUserStatus: (id: string, status: "active" | "inactive" | "suspended") => void;
  updateUserRole: (id: string, newRole: UserRole) => void;
  deleteUser: (id: string) => void;
  platformSettings: PlatformSystemSettings;
  updatePlatformSettings: (updates: Partial<PlatformSystemSettings>) => void;
  aiSettings: AISystemSettings;
  updateAISettings: (updates: Partial<AISystemSettings>) => void;
  supportTickets: PlatformSupportTicket[];
  createSupportTicket: (ticket: Omit<PlatformSupportTicket, "id" | "created_at">) => void;
  updateSupportTicket: (id: string, updates: Partial<PlatformSupportTicket>) => void;
  moderationItems: PlatformModerationItem[];
  updateModerationItem: (id: string, updates: Partial<PlatformModerationItem>) => void;
  superAdminActiveTab: string;
  setSuperAdminActiveTab: (tab: string) => void;

  // Student Profile & Level
  studentProfile: StudentProfile;
  updateStudentProfile: (updates: Partial<StudentProfile>) => void;
  setEducationLevel: (level: EducationLevel, grade: string) => void;

  // Teacher & Parent Profiles
  teacherProfile: TeacherProfile;
  parentProfile: ParentProfile;

  // Digital Education Ecosystem State
  school: School;
  updateSchoolInfo: (updates: Partial<School>) => void;
  classes: EcosystemClass[];
  students: ClassStudent[];
  assignments: Assignment[];
  quizzesExams: QuizExamItem[];
  announcements: SchoolAnnouncement[];
  parentLinks: ParentStudentLink[];
  teacherModules: TeacherLessonModule[];
  tuDocs: StaffTUAdminDoc[];
  staffMembers: SchoolStaffMember[];
  submissions: StudentSubmission[];
  verifications: UserVerificationItem[];
  platformSchools: PlatformRegisteredSchool[];
  auditLogs: PlatformAuditLog[];
  activeStudentDetail: ClassStudent | null;
  setActiveStudentDetail: (s: ClassStudent | null) => void;
  selectedChildId: string;
  setSelectedChildId: (id: string) => void;
  pairChildWithCode: (pairingCode: string) => { success: boolean; message: string; childName?: string };
  unpairChild: (studentIdOrLinkId: string) => void;
  createAnnouncement: (ann: Omit<SchoolAnnouncement, "id" | "created_at" | "updated_at">) => void;
  updateAnnouncement: (id: string, updates: Partial<SchoolAnnouncement>) => void;
  deleteAnnouncement: (id: string) => void;
  createAssignment: (asg: Omit<Assignment, "id" | "created_at" | "updated_at">) => void;
  deleteAssignment: (id: string) => void;
  createQuizExam: (item: Omit<QuizExamItem, "id" | "created_at" | "updated_at">) => void;
  deleteQuizExam: (id: string) => void;
  createTeacherModule: (mod: Omit<TeacherLessonModule, "id" | "created_at" | "updated_at">) => void;
  deleteTeacherModule: (id: string) => void;
  gradeSubmission: (submissionId: string, score: number, feedback?: string) => void;
  createTUDoc: (doc: Omit<StaffTUAdminDoc, "id" | "created_at" | "updated_at" | "doc_number">) => void;
  updateDocStatus: (docId: string, status: StaffTUAdminDoc["status"]) => void;
  deleteTUDoc: (docId: string) => void;
  addStudentToClass: (student: Omit<ClassStudent, "id" | "created_at" | "updated_at">) => void;
  updateStudentInClass: (id: string, updates: Partial<ClassStudent>) => void;
  deleteStudent: (id: string) => void;
  addClass: (cls: Omit<EcosystemClass, "id" | "created_at" | "updated_at">) => void;
  deleteClass: (id: string) => void;
  addStaffMember: (staff: Omit<SchoolStaffMember, "id" | "created_at" | "updated_at">) => void;
  updateStaffMember: (id: string, updates: Partial<SchoolStaffMember>) => void;
  deleteStaffMember: (id: string) => void;
  verifyUser: (id: string, status: "Disetujui" | "Ditolak", notes?: string) => void;
  addPlatformSchool: (sch: Omit<PlatformRegisteredSchool, "id" | "joined_at">) => void;
  updatePlatformSchool: (id: string, updates: Partial<PlatformRegisteredSchool>) => void;
  deletePlatformSchool: (id: string) => void;
  addAuditLog: (log: Omit<PlatformAuditLog, "id" | "timestamp">) => void;

  // Learning Categories & Levels
  categories: LearningCategory[];
  activeCategory: LearningCategory | null;
  setActiveCategory: (cat: LearningCategory | null) => void;
  lessonLevels: Record<string, LessonLevel[]>;
  activeLevel: LessonLevel | null;
  setActiveLevel: (lvl: LessonLevel | null) => void;


  // Interactive Quiz Engine
  isQuizModalOpen: boolean;
  setIsQuizModalOpen: (open: boolean) => void;
  quizLevel: LessonLevel | null;
  startQuizForLevel: (lvl: LessonLevel) => void;
  completeLessonLevel: (lvl: LessonLevel, earnedXP: number) => void;

  // Daily Challenges
  dailyChallenges: DailyChallenge[];
  completeDailyChallenge: (id: string) => void;
  claimDailyChallengeReward: (id: string) => void;

  // In-App Notifications
  inAppNotifications: InAppNotification[];
  unreadNotificationsCount: number;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  isNotificationModalOpen: boolean;
  setIsNotificationModalOpen: (open: boolean) => void;

  // Level Up Celebration
  isLevelUpModalOpen: boolean;
  setIsLevelUpModalOpen: (open: boolean) => void;
  newLevelAchieved: number;

  // Weekly Streak Tracker
  weeklyStreak: WeeklyStudyDay[];

  // Core Learning States
  resumeState: ResumeLearningState;
  updateResumeState: (updates: Partial<ResumeLearningState>) => void;
  bookmarkedLessons: string[];
  toggleBookmarkLesson: (lessonId: string) => void;
  activeMentorQuery: { subject?: string; topic?: string; query?: string } | null;
  setActiveMentorQuery: (q: { subject?: string; topic?: string; query?: string } | null) => void;
  activeMaterialId: string | null;
  setActiveMaterialId: (id: string | null) => void;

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

  // Student Learning Actions
  submitAssignment: (assignmentId: string, answerText: string, fileUrl?: string) => void;
  recordQuizScore: (quizId: string, quizTitle: string, score: number, totalQuestions: number, correctCount: number, wrongCount: number, timeSpentSeconds: number) => void;
  addStudyMinutes: (minutes: number) => void;

  // Subscription, Trial & Manual Payment Verification
  subscription: Subscription;
  trialDaysRemaining: number;
  trialHoursRemaining: number;
  isUpgradeModalOpen: boolean;
  setIsUpgradeModalOpen: (open: boolean) => void;
  paymentSettings: PaymentSettings;
  paymentTransactions: PaymentTransaction[];
  submitPaymentProof: (data: {
    plan_id: string;
    plan_name: string;
    amount: number;
    bank_sender_name: string;
    bank_sender_account?: string;
    transfer_date: string;
    proof_image_url: string;
    notes?: string;
    duration_months: number;
  }) => Promise<{ success: boolean; transaction_id: string; message: string }>;
  approvePayment: (transactionId: string) => void;
  rejectPayment: (transactionId: string, reason: string) => void;
  updatePaymentSettings: (settings: Partial<PaymentSettings>) => void;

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

export const SUPER_ADMIN_EMAIL = "id.koridorbandung@gmail.com";

export const AppContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Flow screen
  const [currentScreen, setCurrentScreen] = useState<ScreenState>("splash");
  
  // User state
  const [currentUser, setCurrentUser] = useState<User>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.email === SUPER_ADMIN_EMAIL) {
          return { ...parsed, role: "super_admin" as UserRole };
        }
        if (parsed.role === "super_admin" && parsed.email !== SUPER_ADMIN_EMAIL) {
          // Prevent client-side role privilege escalation
          return { ...parsed, role: "siswa" as UserRole };
        }
        return parsed;
      }
    } catch (e) {}
    return INITIAL_USERS.default_user;
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.LOGGED_IN) === "true";
    } catch (e) {}
    return false;
  });

  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.ONBOARDING) === "true";
    } catch (e) {}
    return false;
  });

  // Super Admin Platform State
  const [usersList, setUsersList] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USERS_LIST);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_PLATFORM_USERS;
  });

  const [platformSettings, setPlatformSettings] = useState<PlatformSystemSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PLATFORM_SETTINGS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return DEFAULT_PLATFORM_SETTINGS;
  });

  const [aiSettings, setAiSettings] = useState<AISystemSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.AI_SETTINGS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return DEFAULT_AI_SETTINGS;
  });

  const [supportTickets, setSupportTickets] = useState<PlatformSupportTicket[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SUPPORT_TICKETS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });

  const [moderationItems, setModerationItems] = useState<PlatformModerationItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.MODERATION_ITEMS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });

  const [superAdminActiveTab, setSuperAdminActiveTab] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SUPER_ADMIN_ACTIVE_TAB);
      if (saved) return saved;
    } catch (e) {}
    return "overview";
  });

  // Active Student Profile
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.STUDENT_PROFILE);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_STUDENT_PROFILES.smp;
  });

  const [teacherProfile] = useState<TeacherProfile>(INITIAL_TEACHER_PROFILE);
  const [parentProfile] = useState<ParentProfile>(INITIAL_PARENT_PROFILE);

  // Digital Education Ecosystem State
  const [school, setSchool] = useState<School>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SCHOOL_INFO);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ECOSYSTEM_SCHOOL;
  });

  const [classes, setClasses] = useState<EcosystemClass[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CLASSES);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ECOSYSTEM_CLASSES;
  });

  const [students, setStudents] = useState<ClassStudent[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.STUDENTS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ECOSYSTEM_STUDENTS;
  });

  const [assignments, setAssignments] = useState<Assignment[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ASSIGNMENTS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ECOSYSTEM_ASSIGNMENTS;
  });

  const [quizzesExams, setQuizzesExams] = useState<QuizExamItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.QUIZZES);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ECOSYSTEM_QUIZZES_EXAMS;
  });

  const [announcements, setAnnouncements] = useState<SchoolAnnouncement[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ECOSYSTEM_ANNOUNCEMENTS;
  });

  const [parentLinks, setParentLinks] = useState<ParentStudentLink[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PARENT_LINKS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ECOSYSTEM_PARENT_LINKS;
  });

  const [teacherModules, setTeacherModules] = useState<TeacherLessonModule[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TEACHER_MODULES);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ECOSYSTEM_TEACHER_MODULES;
  });

  const [tuDocs, setTuDocs] = useState<StaffTUAdminDoc[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TU_DOCS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ECOSYSTEM_TU_DOCS;
  });

  const [staffMembers, setStaffMembers] = useState<SchoolStaffMember[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.STAFF_MEMBERS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ECOSYSTEM_STAFF_MEMBERS;
  });

  const [submissions, setSubmissions] = useState<StudentSubmission[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SUBMISSIONS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ECOSYSTEM_SUBMISSIONS;
  });

  const [verifications, setVerifications] = useState<UserVerificationItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.VERIFICATIONS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ECOSYSTEM_VERIFICATIONS;
  });

  const [platformSchools, setPlatformSchools] = useState<PlatformRegisteredSchool[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PLATFORM_SCHOOLS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ECOSYSTEM_PLATFORM_SCHOOLS;
  });

  const [auditLogs, setAuditLogs] = useState<PlatformAuditLog[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ECOSYSTEM_AUDIT_LOGS;
  });

  const [activeStudentDetail, setActiveStudentDetail] = useState<ClassStudent | null>(null);
  const [selectedChildId, setSelectedChildId] = useState<string>("");

  // Persistence Effects
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
      localStorage.setItem(STORAGE_KEYS.LOGGED_IN, String(isLoggedIn));
      localStorage.setItem(STORAGE_KEYS.ONBOARDING, String(hasCompletedOnboarding));
    } catch (e) {}
  }, [currentUser, isLoggedIn, hasCompletedOnboarding]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.STUDENT_PROFILE, JSON.stringify(studentProfile));
    } catch (e) {}
  }, [studentProfile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SCHOOL_INFO, JSON.stringify(school));
      localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(classes));
      localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
      localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(assignments));
      localStorage.setItem(STORAGE_KEYS.QUIZZES, JSON.stringify(quizzesExams));
      localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
      localStorage.setItem(STORAGE_KEYS.PARENT_LINKS, JSON.stringify(parentLinks));
      localStorage.setItem(STORAGE_KEYS.TEACHER_MODULES, JSON.stringify(teacherModules));
      localStorage.setItem(STORAGE_KEYS.TU_DOCS, JSON.stringify(tuDocs));
      localStorage.setItem(STORAGE_KEYS.STAFF_MEMBERS, JSON.stringify(staffMembers));
      localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(submissions));
      localStorage.setItem(STORAGE_KEYS.VERIFICATIONS, JSON.stringify(verifications));
      localStorage.setItem(STORAGE_KEYS.PLATFORM_SCHOOLS, JSON.stringify(platformSchools));
      localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(auditLogs));
      localStorage.setItem(STORAGE_KEYS.USERS_LIST, JSON.stringify(usersList));
      localStorage.setItem(STORAGE_KEYS.PLATFORM_SETTINGS, JSON.stringify(platformSettings));
      localStorage.setItem(STORAGE_KEYS.AI_SETTINGS, JSON.stringify(aiSettings));
      localStorage.setItem(STORAGE_KEYS.SUPPORT_TICKETS, JSON.stringify(supportTickets));
      localStorage.setItem(STORAGE_KEYS.MODERATION_ITEMS, JSON.stringify(moderationItems));
      localStorage.setItem(STORAGE_KEYS.SUPER_ADMIN_ACTIVE_TAB, superAdminActiveTab);
    } catch (e) {}
  }, [
    school,
    classes,
    students,
    assignments,
    quizzesExams,
    announcements,
    parentLinks,
    teacherModules,
    tuDocs,
    staffMembers,
    submissions,
    verifications,
    platformSchools,
    auditLogs,
    usersList,
    platformSettings,
    aiSettings,
    supportTickets,
    moderationItems,
    superAdminActiveTab,
  ]);


  // Ecosystem Methods
  const pairChildWithCode = (pairingCode: string) => {
    const trimmedCode = pairingCode.trim().toUpperCase();
    const matchedStudent = students.find((s) => s.pairing_code?.toUpperCase() === trimmedCode);

    if (!matchedStudent) {
      return {
        success: false,
        message: "Kode anak tidak ditemukan. Pastikan kode sesuai (contoh: ARV-8A-XXXX)",
      };
    }

    // Check if already linked
    const existingLink = parentLinks.find((l) => l.student_id === matchedStudent.student_id);
    if (existingLink) {
      setSelectedChildId(matchedStudent.student_id);
      return {
        success: true,
        message: `Akun ${matchedStudent.full_name} sudah terhubung dengan Anda.`,
        childName: matchedStudent.full_name,
      };
    }

    // Create new link
    const newLink: ParentStudentLink = {
      id: `lnk_${Date.now()}`,
      parent_id: currentUser.id,
      student_id: matchedStudent.student_id,
      student_name: matchedStudent.full_name,
      student_nisn: matchedStudent.nisn,
      student_grade: `${matchedStudent.class_name}`,
      school_name: school.name,
      pairing_code: matchedStudent.pairing_code,
      status: "linked",
      linked_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setParentLinks((prev) => [newLink, ...prev]);
    setStudents((prev) =>
      prev.map((s) =>
        s.id === matchedStudent.id
          ? { ...s, parent_linked: true, parent_name: currentUser.full_name }
          : s
      )
    );
    setSelectedChildId(matchedStudent.student_id);

    // Add In-App notification
    setInAppNotifications((prev) => [
      {
        id: `notif_pair_${Date.now()}`,
        title: "👨‍👩‍👧 Akun Orang Tua Terhubung",
        message: `Akun orang tua ${currentUser.full_name} berhasil terhubung dengan akun ${matchedStudent.full_name}.`,
        type: "reminder",
        read: false,
        timestamp: "Baru saja",
        icon: "👨‍👩‍👧",
      },
      ...prev,
    ]);

    return {
      success: true,
      message: `Selamat! Akun berhasil terhubung dengan ananda ${matchedStudent.full_name} (${matchedStudent.class_name}).`,
      childName: matchedStudent.full_name,
    };
  };

  const unpairChild = (studentIdOrLinkId: string) => {
    const targetLink = parentLinks.find(
      (l) => l.id === studentIdOrLinkId || l.student_id === studentIdOrLinkId
    );
    const targetStudentId = targetLink ? targetLink.student_id : studentIdOrLinkId;

    setParentLinks((prev) =>
      prev.filter((l) => l.id !== studentIdOrLinkId && l.student_id !== studentIdOrLinkId)
    );

    setStudents((prev) =>
      prev.map((s) =>
        s.student_id === targetStudentId || s.id === targetStudentId
          ? { ...s, parent_linked: false, parent_name: undefined }
          : s
      )
    );

    // If active selected child is removed, switch selected child
    const remainingLinks = parentLinks.filter(
      (l) => l.id !== studentIdOrLinkId && l.student_id !== studentIdOrLinkId
    );
    if (remainingLinks.length > 0) {
      setSelectedChildId(remainingLinks[0].student_id);
    } else {
      setSelectedChildId("");
    }

    showToast("Tautan akun anak berhasil dilepaskan.");
  };

  const createAnnouncement = (ann: Omit<SchoolAnnouncement, "id" | "created_at" | "updated_at">) => {
    const newAnn: SchoolAnnouncement = {
      ...ann,
      id: `ann_${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setAnnouncements((prev) => [newAnn, ...prev]);

    setInAppNotifications((prev) => [
      {
        id: `notif_ann_${Date.now()}`,
        title: `📢 Pengumuman Baru: ${ann.title}`,
        message: ann.content.slice(0, 100) + "...",
        type: "reminder",
        read: false,
        timestamp: "Baru saja",
        icon: "📢",
      },
      ...prev,
    ]);

    showToast("Pengumuman sekolah berhasil diterbitkan & disiarkan!");
  };

  const updateCurrentUser = (updates: Partial<User>) => {
    setCurrentUser((prev) => {
      const updated = { ...prev, ...updates, updated_at: new Date().toISOString() };
      try {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    showToast("Profil pengguna berhasil diperbarui.");
  };

  const deleteAnnouncement = (id: string) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    showToast("Pengumuman berhasil dihapus.");
  };

  const updateAnnouncement = (id: string, updates: Partial<SchoolAnnouncement>) => {
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updates, updated_at: new Date().toISOString() } : a))
    );
    showToast("Pengumuman sekolah berhasil diperbarui.");
  };

  const createAssignment = (asg: Omit<Assignment, "id" | "created_at" | "updated_at">) => {
    const newAsg: Assignment = {
      ...asg,
      id: `asg_${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setAssignments((prev) => [newAsg, ...prev]);
    showToast(`Tugas baru "${asg.title}" berhasil dibuat untuk ${asg.class_name}!`);
  };

  const deleteAssignment = (id: string) => {
    setAssignments((prev) => prev.filter((a) => a.id !== id));
    showToast("Tugas berhasil dihapus.");
  };

  const createQuizExam = (item: Omit<QuizExamItem, "id" | "created_at" | "updated_at">) => {
    const newItem: QuizExamItem = {
      ...item,
      id: `qze_${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setQuizzesExams((prev) => [newItem, ...prev]);
    showToast(`${item.type === "kuis" ? "Kuis" : "Ujian"} "${item.title}" berhasil dijadwalkan!`);
  };

  const deleteQuizExam = (id: string) => {
    setQuizzesExams((prev) => prev.filter((q) => q.id !== id));
    showToast("Kuis/Ujian berhasil dihapus.");
  };

  const createTeacherModule = (mod: Omit<TeacherLessonModule, "id" | "created_at" | "updated_at">) => {
    const newMod: TeacherLessonModule = {
      ...mod,
      id: `mod_${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setTeacherModules((prev) => [newMod, ...prev]);
    showToast(`Modul Ajar "${mod.title}" berhasil disimpan!`);
  };

  const deleteTeacherModule = (id: string) => {
    setTeacherModules((prev) => prev.filter((m) => m.id !== id));
    showToast("Modul materi berhasil dihapus.");
  };

  const gradeSubmission = (submissionId: string, score: number, feedback?: string) => {
    setSubmissions((prev) =>
      prev.map((sub) =>
        sub.id === submissionId
          ? {
              ...sub,
              score,
              feedback: feedback || "Tugas telah dinilai dengan baik.",
              status: "Sudah Dinilai",
              graded_at: new Date().toISOString(),
            }
          : sub
      )
    );
    showToast(`Nilai (${score}) berhasil diberikan & disimpan ke buku nilai.`);
  };

  const createTUDoc = (doc: Omit<StaffTUAdminDoc, "id" | "created_at" | "updated_at" | "doc_number">) => {
    const runningNum = String(tuDocs.length + 1).padStart(3, "0");
    const currentYear = new Date().getFullYear();
    const docNumber = `421/${runningNum}/TU-ARV/ADM/${currentYear}`;
    const newDoc: StaffTUAdminDoc = {
      ...doc,
      id: `doc_${Date.now()}`,
      doc_number: docNumber,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setTuDocs((prev) => [newDoc, ...prev]);
    showToast(`Surat resmi no ${docNumber} berhasil dibuat!`);
  };

  const updateDocStatus = (docId: string, status: StaffTUAdminDoc["status"]) => {
    setTuDocs((prev) =>
      prev.map((d) =>
        d.id === docId
          ? {
              ...d,
              status,
              completion_date: status === "Selesai Ditandatangani" ? "Hari ini" : d.completion_date,
              updated_at: new Date().toISOString(),
            }
          : d
      )
    );
    showToast(`Status surat diperbarui ke: ${status}`);
  };

  const deleteTUDoc = (docId: string) => {
    setTuDocs((prev) => prev.filter((d) => d.id !== docId));
    showToast("Dokumen administrasi berhasil dihapus.");
  };

  const addStudentToClass = (student: Omit<ClassStudent, "id" | "created_at" | "updated_at">) => {
    const newStudent: ClassStudent = {
      ...student,
      id: `std_${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setStudents((prev) => [...prev, newStudent]);
    showToast(`Data siswa ${student.full_name} berhasil ditambahkan ke ${student.class_name}!`);
  };

  const updateStudentInClass = (id: string, updates: Partial<ClassStudent>) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates, updated_at: new Date().toISOString() } : s))
    );
    if (activeStudentDetail && activeStudentDetail.id === id) {
      setActiveStudentDetail((prev) => (prev ? { ...prev, ...updates } : null));
    }
    showToast("Data siswa berhasil diperbarui.");
  };

  const deleteStudent = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (activeStudentDetail && activeStudentDetail.id === id) {
      setActiveStudentDetail(null);
    }
    showToast("Data siswa berhasil dihapus.");
  };

  const addClass = (cls: Omit<EcosystemClass, "id" | "created_at" | "updated_at">) => {
    const newClass: EcosystemClass = {
      ...cls,
      id: `cls_${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setClasses((prev) => [...prev, newClass]);
    showToast(`Rombel ${cls.name} berhasil ditambahkan ke sistem!`);
  };

  const deleteClass = (id: string) => {
    setClasses((prev) => prev.filter((c) => c.id !== id));
    showToast("Rombel/Kelas berhasil dihapus.");
  };

  const addStaffMember = (staff: Omit<SchoolStaffMember, "id" | "created_at" | "updated_at">) => {
    const newStaff: SchoolStaffMember = {
      ...staff,
      id: `stf_${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setStaffMembers((prev) => [...prev, newStaff]);
    showToast(`Staf/Pendidik ${staff.full_name} berhasil didaftarkan!`);
  };

  const updateStaffMember = (id: string, updates: Partial<SchoolStaffMember>) => {
    setStaffMembers((prev) =>
      prev.map((st) => (st.id === id ? { ...st, ...updates, updated_at: new Date().toISOString() } : st))
    );
    showToast("Data staf/pendidik berhasil diperbarui.");
  };

  const deleteStaffMember = (id: string) => {
    setStaffMembers((prev) => prev.filter((st) => st.id !== id));
    showToast("Data staf/pendidik berhasil dihapus.");
  };

  const updateSchoolInfo = (updates: Partial<School>) => {
    setSchool((prev) => {
      const updated = { ...prev, ...updates };
      try {
        localStorage.setItem(STORAGE_KEYS.SCHOOL_INFO, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    showToast("Informasi profil sekolah berhasil diperbarui!");
  };

  const verifyUser = (id: string, status: "Disetujui" | "Ditolak", notes?: string) => {
    setVerifications((prev) =>
      prev.map((v) =>
        v.id === id
          ? {
              ...v,
              status,
              notes: notes || v.notes,
              verified_at: new Date().toISOString(),
            }
          : v
      )
    );
    showToast(`Pengguna berhasil ${status === "Disetujui" ? "diverifikasi & diaktifkan" : "ditolak"}.`);
  };

  const addPlatformSchool = (sch: Omit<PlatformRegisteredSchool, "id" | "joined_at">) => {
    const newSchool: PlatformRegisteredSchool = {
      ...sch,
      id: `psch_${Date.now()}`,
      joined_at: new Date().toISOString(),
    };
    setPlatformSchools((prev) => [...prev, newSchool]);
    showToast(`Sekolah ${sch.name} berhasil didaftarkan ke platform ARVORA!`);
  };

  const updatePlatformSchool = (id: string, updates: Partial<PlatformRegisteredSchool>) => {
    setPlatformSchools((prev) =>
      prev.map((sch) => (sch.id === id ? { ...sch, ...updates } : sch))
    );
    showToast("Data sekolah platform berhasil diperbarui.");
  };

  const deletePlatformSchool = (id: string) => {
    setPlatformSchools((prev) => prev.filter((sch) => sch.id !== id));
    showToast("Sekolah platform berhasil dihapus.");
  };

  const addAuditLog = (log: Omit<PlatformAuditLog, "id" | "timestamp">) => {
    const newLog: PlatformAuditLog = {
      ...log,
      id: `log_${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    setAuditLogs((prev) => [newLog, ...prev.slice(0, 49)]);
  };

  // Learning Categories & Levels
  const [categories, setCategories] = useState<LearningCategory[]>(INITIAL_LEARNING_CATEGORIES);
  const [activeCategory, setActiveCategory] = useState<LearningCategory | null>(null);
  const [lessonLevels, setLessonLevels] = useState<Record<string, LessonLevel[]>>(INITIAL_LESSON_LEVELS);
  const [activeLevel, setActiveLevel] = useState<LessonLevel | null>(null);

  // Interactive Quiz
  const [isQuizModalOpen, setIsQuizModalOpen] = useState<boolean>(false);
  const [quizLevel, setQuizLevel] = useState<LessonLevel | null>(null);

  // Daily Challenges
  const [dailyChallenges, setDailyChallenges] = useState<DailyChallenge[]>(INITIAL_DAILY_CHALLENGES);

  // In-App Notifications
  const [inAppNotifications, setInAppNotifications] = useState<InAppNotification[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_IN_APP_NOTIFICATIONS;
  });

  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState<boolean>(false);

  // Level Up Celebration
  const [isLevelUpModalOpen, setIsLevelUpModalOpen] = useState<boolean>(false);
  const [newLevelAchieved, setNewLevelAchieved] = useState<number>(1);

  // Weekly Streak Tracker
  const [weeklyStreak, setWeeklyStreak] = useState<WeeklyStudyDay[]>(INITIAL_WEEKLY_STREAK);

  // Core Learning States
  const [resumeState, setResumeState] = useState<ResumeLearningState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.RESUME);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_RESUME_STATE;
  });

  const [bookmarkedLessons, setBookmarkedLessons] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });

  const [activeMentorQuery, setActiveMentorQuery] = useState<{ subject?: string; topic?: string; query?: string } | null>(null);
  const [activeMaterialId, setActiveMaterialId] = useState<string | null>(null);

  const updateResumeState = (updates: Partial<ResumeLearningState>) => {
    setResumeState((prev) => {
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem(STORAGE_KEYS.RESUME, JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  };

  const toggleBookmarkLesson = (lessonId: string) => {
    setBookmarkedLessons((prev) => {
      const isBookmarked = prev.includes(lessonId);
      const next = isBookmarked ? prev.filter((id) => id !== lessonId) : [...prev, lessonId];
      try {
        localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(next));
      } catch (e) {}
      showToast(isBookmarked ? "Materi dihapus dari bookmark." : "🔖 Materi disimpan ke bookmark!");
      return next;
    });
  };

  // Content state
  const [activeSubject, setActiveSubject] = useState<Subject | null>(null);
  const [chapters, setChapters] = useState<Record<string, Chapter[]>>(INITIAL_CHAPTERS);
  const [questions] = useState<QuestionItem[]>(INITIAL_QUESTIONS);
  const [badges, setBadges] = useState<AchievementBadge[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BADGES);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_BADGES;
  });

  // Subscription & Manual Payment State
  const [paymentSettings, setPaymentSettings] = useState<PaymentSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PAYMENT_SETTINGS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return DEFAULT_PAYMENT_SETTINGS;
  });

  const [paymentTransactions, setPaymentTransactions] = useState<PaymentTransaction[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PAYMENT_TRANSACTIONS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ECOSYSTEM_PAYMENT_TRANSACTIONS;
  });

  const [subscription, setSubscription] = useState<Subscription>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SUBSCRIPTION);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_SUBSCRIPTION;
  });

  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState<boolean>(false);

  // UI Navigation
  const [activeTab, setActiveTab] = useState<string>("beranda");
  const [subScreen, setSubScreen] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persistence for payment & subscription
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PAYMENT_SETTINGS, JSON.stringify(paymentSettings));
      localStorage.setItem(STORAGE_KEYS.PAYMENT_TRANSACTIONS, JSON.stringify(paymentTransactions));
      localStorage.setItem(STORAGE_KEYS.SUBSCRIPTION, JSON.stringify(subscription));
    } catch (e) {}
  }, [paymentSettings, paymentTransactions, subscription]);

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
    setCurrentUser(INITIAL_USERS.default_user);
    try {
      localStorage.removeItem(STORAGE_KEYS.LOGGED_IN);
      localStorage.removeItem(STORAGE_KEYS.USER);
    } catch (e) {}
    setCurrentScreen("auth");
    showToast("Anda telah keluar dari akun ARVORA.");
  };

  const unlockBadge = (badgeId: string) => {
    setBadges((prev) => {
      const next = prev.map((b) =>
        b.id === badgeId ? { ...b, is_unlocked: true, unlocked_at: new Date().toISOString() } : b
      );
      try {
        localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  };

  const addXP = (amount: number) => {
    setStudentProfile((prev) => {
      const newXP = prev.xp + amount;
      const calculatedLevel = Math.floor(newXP / 300) + 1;
      
      if (calculatedLevel > prev.level) {
        setNewLevelAchieved(calculatedLevel);
        setIsLevelUpModalOpen(true);
        const displayName = currentUser.full_name ? currentUser.full_name.split(" ")[0] : "Juara";
        setInAppNotifications((notifs) => [
          {
            id: `notif_lvl_${Date.now()}`,
            title: "🎉 Kamu naik Level!",
            message: `Hebat ${displayName}! Kamu sekarang mencapai Level ${calculatedLevel}!`,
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

  const submitAssignment = (assignmentId: string, answerText: string, fileUrl?: string) => {
    const targetAsg = assignments.find((a) => a.id === assignmentId);
    const existingIndex = submissions.findIndex(
      (s) => s.assignment_id === assignmentId && (s.student_id === currentUser.id || s.student_name === currentUser.full_name)
    );

    const submissionTime = new Date().toISOString();

    if (existingIndex >= 0) {
      setSubmissions((prev) =>
        prev.map((sub, idx) =>
          idx === existingIndex
            ? {
                ...sub,
                notes: answerText,
                file_url: fileUrl || sub.file_url,
                submitted_at: submissionTime,
                status: "Belum Dinilai",
              }
            : sub
        )
      );
    } else {
      const newSub: StudentSubmission = {
        id: `sub_${Date.now()}`,
        assignment_id: assignmentId,
        assignment_title: targetAsg?.title || "Tugas",
        student_id: currentUser.id,
        student_name: currentUser.full_name || "Siswa ARVORA",
        student_nisn: "0089234812",
        class_id: targetAsg?.class_id || "cls_smp_8a",
        class_name: targetAsg?.class_name || "Kelas 8-A",
        submitted_at: submissionTime,
        notes: answerText,
        file_url: fileUrl,
        score: undefined,
        max_score: targetAsg?.max_score || 100,
        status: "Belum Dinilai",
      };
      setSubmissions((prev) => [newSub, ...prev]);

      // Update assignment submitted count
      if (targetAsg) {
        setAssignments((prev) =>
          prev.map((a) =>
            a.id === assignmentId ? { ...a, submitted_count: (a.submitted_count || 0) + 1 } : a
          )
        );
      }
    }

    addXP(50);
    setInAppNotifications((prev) => [
      {
        id: `notif_sub_${Date.now()}`,
        title: "📝 Tugas Berhasil Dikumpulkan",
        message: `Tugas "${targetAsg?.title || "Mata Pelajaran"}" telah berhasil kamu kirimkan ke guru.`,
        type: "reminder",
        read: false,
        timestamp: "Baru saja",
        icon: "📝",
      },
      ...prev,
    ]);

    showToast("✓ Tugas berhasil dikumpulkan ke guru! +50 XP");
  };

  const recordQuizScore = (
    quizId: string,
    quizTitle: string,
    score: number,
    totalQuestions: number,
    correctCount: number,
    wrongCount: number,
    timeSpentSeconds: number
  ) => {
    const earnedXP = Math.round(score * 1.5);
    addXP(earnedXP);

    setStudentProfile((prev) => {
      const nextSolved = prev.today_questions_solved + totalQuestions;
      const nextStudyMins = prev.today_study_minutes + Math.ceil(timeSpentSeconds / 60);
      return {
        ...prev,
        today_questions_solved: nextSolved,
        today_study_minutes: nextStudyMins,
      };
    });

    setInAppNotifications((prev) => [
      {
        id: `notif_qz_${Date.now()}`,
        title: score >= 75 ? "🌟 Nilai Kuis Memuaskan!" : "✍️ Kuis Selesai Dikerjakan",
        message: `Kamu menyelesaikan "${quizTitle}" dengan nilai ${score}/100 (${correctCount}/${totalQuestions} benar).`,
        type: score >= 75 ? "badge" : "reminder",
        read: false,
        timestamp: "Baru saja",
        icon: score >= 75 ? "🌟" : "✍️",
      },
      ...prev,
    ]);

    showToast(`✓ Kuis selesai! Nilai: ${score}/100 (+${earnedXP} XP)`);
  };

  const addStudyMinutes = (minutes: number) => {
    setStudentProfile((prev) => ({
      ...prev,
      today_study_minutes: prev.today_study_minutes + minutes,
    }));
  };

  const setRole = (newRole: UserRole) => {
    setCurrentUser((prev) => {
      const updated: User = {
        ...prev,
        role: newRole,
        updated_at: new Date().toISOString(),
      };
      try {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    setActiveTab("beranda");
    setSubScreen(null);
    showToast(`Beralih ke mode: ${newRole.toUpperCase().replace("_", " ")}`);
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
    setStudentProfile((prev) => {
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem(STORAGE_KEYS.STUDENT_PROFILE, JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  };

  // Manual Payment Verification & Subscription Handlers
  const submitPaymentProof = async (data: {
    plan_id: string;
    plan_name: string;
    amount: number;
    bank_sender_name: string;
    bank_sender_account?: string;
    transfer_date: string;
    proof_image_url: string;
    notes?: string;
    duration_months: number;
  }): Promise<{ success: boolean; transaction_id: string; message: string }> => {
    const txId = `tx_pay_${Date.now()}`;
    const newTransaction: PaymentTransaction = {
      id: txId,
      user_id: currentUser.id,
      user_name: currentUser.full_name,
      user_email: currentUser.email,
      user_role: currentUser.role,
      plan_id: data.plan_id,
      plan_name: data.plan_name,
      amount: data.amount,
      amount_formatted: `Rp ${data.amount.toLocaleString("id-ID")}`,
      bank_sender_name: data.bank_sender_name,
      bank_sender_account: data.bank_sender_account,
      bank_destination: paymentSettings.bank_name,
      transfer_date: data.transfer_date,
      proof_image_url: data.proof_image_url,
      notes: data.notes,
      status: "PENDING_VERIFICATION",
      created_at: new Date().toISOString(),
      duration_months: data.duration_months,
    };

    setPaymentTransactions((prev) => [newTransaction, ...prev]);

    setSubscription((prev) => ({
      ...prev,
      payment_status: "PENDING_VERIFICATION",
      latest_transaction_id: txId,
      active_plan_name: data.plan_name,
      rejection_reason: undefined,
    }));

    setInAppNotifications((prev) => [
      {
        id: `notif_pay_${Date.now()}`,
        title: "⏳ Bukti Pembayaran Dikirim",
        message: `Bukti transfer Anda untuk ${data.plan_name} (${newTransaction.amount_formatted}) telah diterima dan sedang diverifikasi Admin ARVORA.`,
        type: "reminder",
        read: false,
        timestamp: "Baru saja",
        icon: "⏳",
      },
      ...prev,
    ]);

    addAuditLog({
      actor_name: currentUser.full_name,
      actor_role: currentUser.role,
      action: "SUBMIT_PAYMENT_PROOF",
      target: `${data.plan_name} (ID: ${txId})`,
      ip_address: "127.0.0.1",
      status: "WARNING",
    });

    showToast("✓ Bukti transfer berhasil diunggah! Menunggu verifikasi Admin.");
    return { success: true, transaction_id: txId, message: "Bukti transfer berhasil dikirim." };
  };

  const approvePayment = (transactionId: string) => {
    const tx = paymentTransactions.find((t) => t.id === transactionId);
    if (!tx) return;

    const durationMonths = tx.duration_months || 1;
    const now = new Date();
    const expiresDate = new Date(now.getTime() + durationMonths * 30 * 24 * 60 * 60 * 1000);
    const expiresIso = expiresDate.toISOString();

    setPaymentTransactions((prev) =>
      prev.map((t) =>
        t.id === transactionId
          ? {
              ...t,
              status: "APPROVED",
              reviewed_by: currentUser.full_name || "Admin ARVORA",
              reviewed_at: new Date().toISOString(),
            }
          : t
      )
    );

    // Update active subscription for the target user
    setSubscription((prev) => {
      if (prev.user_id === tx.user_id || currentUser.id === tx.user_id) {
        return {
          ...prev,
          subscription_status: "premium",
          plan: "premium_monthly",
          premium_until: expiresIso,
          payment_status: "APPROVED",
          active_plan_name: tx.plan_name,
          rejection_reason: undefined,
        };
      }
      return prev;
    });

    setInAppNotifications((prev) => [
      {
        id: `notif_appr_${Date.now()}`,
        title: "🎉 Pembayaran Terverifikasi!",
        message: `Selamat! Pembayaran langganan ${tx.plan_name} telah disetujui. Akun Premium Anda aktif hingga ${expiresDate.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}.`,
        type: "badge",
        read: false,
        timestamp: "Baru saja",
        icon: "👑",
      },
      ...prev,
    ]);

    addAuditLog({
      actor_name: currentUser.full_name,
      actor_role: currentUser.role,
      action: "APPROVE_PAYMENT",
      target: `User: ${tx.user_name} (${tx.user_email}) - Plan: ${tx.plan_name}`,
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });

    showToast(`✓ Pembayaran ${tx.user_name} (${tx.plan_name}) berhasil disetujui.`);
  };

  const rejectPayment = (transactionId: string, reason: string) => {
    const tx = paymentTransactions.find((t) => t.id === transactionId);
    if (!tx) return;

    const finalReason = reason.trim() || "Bukti transfer tidak memenuhi kriteria verifikasi.";

    setPaymentTransactions((prev) =>
      prev.map((t) =>
        t.id === transactionId
          ? {
              ...t,
              status: "REJECTED",
              rejection_reason: finalReason,
              reviewed_by: currentUser.full_name || "Admin ARVORA",
              reviewed_at: new Date().toISOString(),
            }
          : t
      )
    );

    setSubscription((prev) => {
      if (prev.user_id === tx.user_id || currentUser.id === tx.user_id) {
        return {
          ...prev,
          payment_status: "REJECTED",
          rejection_reason: finalReason,
        };
      }
      return prev;
    });

    setInAppNotifications((prev) => [
      {
        id: `notif_rej_${Date.now()}`,
        title: "❌ Verifikasi Pembayaran Ditolak",
        message: `Verifikasi pembayaran ${tx.plan_name} ditolak. Alasan: "${finalReason}". Silakan unggah bukti baru.`,
        type: "reminder",
        read: false,
        timestamp: "Baru saja",
        icon: "⚠️",
      },
      ...prev,
    ]);

    addAuditLog({
      actor_name: currentUser.full_name,
      actor_role: currentUser.role,
      action: "REJECT_PAYMENT",
      target: `User: ${tx.user_name} (${tx.user_email}) - Alasan: ${finalReason}`,
      ip_address: "127.0.0.1",
      status: "FAILED",
    });

    showToast(`Pembayaran ${tx.user_name} telah ditolak.`);
  };

  const updatePaymentSettings = (settings: Partial<PaymentSettings>) => {
    if (currentUser.role !== "super_admin") {
      showToast("Hanya Super Admin yang berhak mengubah rekening dan biaya langganan.");
      return;
    }

    setPaymentSettings((prev) => ({
      ...prev,
      ...settings,
    }));

    addAuditLog({
      actor_name: currentUser.full_name,
      actor_role: currentUser.role,
      action: "UPDATE_PAYMENT_SETTINGS",
      target: "Konfigurasi Rekening & Biaya Langganan",
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });

    showToast("✓ Pengaturan pembayaran berhasil diperbarui.");
  };

  // Super Admin Platform Methods
  const addUser = (userData: Omit<User, "id" | "created_at" | "updated_at">) => {
    const newUser: User = {
      ...userData,
      id: `usr_${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setUsersList((prev) => [newUser, ...prev]);
    addAuditLog({
      actor_name: currentUser.full_name,
      actor_role: currentUser.role,
      action: "CREATE_USER",
      target: `User: ${newUser.full_name} (${newUser.email}) - Role: ${newUser.role}`,
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });
    showToast(`✓ Pengguna ${newUser.full_name} berhasil didaftarkan.`);
  };

  const updateUser = (userId: string, updates: Partial<User>) => {
    setUsersList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, ...updates, updated_at: new Date().toISOString() } : u))
    );
    if (currentUser.id === userId) {
      setCurrentUser((prev) => ({ ...prev, ...updates, updated_at: new Date().toISOString() }));
    }
    addAuditLog({
      actor_name: currentUser.full_name,
      actor_role: currentUser.role,
      action: "UPDATE_USER",
      target: `User ID: ${userId}`,
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });
    showToast("✓ Data pengguna berhasil diperbarui.");
  };

  const updateUserStatus = (userId: string, status: "active" | "inactive" | "suspended") => {
    setUsersList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status, updated_at: new Date().toISOString() } : u))
    );
    addAuditLog({
      actor_name: currentUser.full_name,
      actor_role: currentUser.role,
      action: "UPDATE_USER_STATUS",
      target: `User ID: ${userId} -> Status: ${status}`,
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });
    showToast(`✓ Status pengguna diubah menjadi ${status.toUpperCase()}.`);
  };

  const updateUserRole = (userId: string, newRole: UserRole) => {
    setUsersList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: newRole, updated_at: new Date().toISOString() } : u))
    );
    if (currentUser.id === userId) {
      setCurrentUser((prev) => ({ ...prev, role: newRole, updated_at: new Date().toISOString() }));
    }
    addAuditLog({
      actor_name: currentUser.full_name,
      actor_role: currentUser.role,
      action: "UPDATE_USER_ROLE",
      target: `User ID: ${userId} -> Role: ${newRole}`,
      ip_address: "127.0.0.1",
      status: "WARNING",
    });
    showToast(`✓ Role pengguna diubah menjadi ${newRole.toUpperCase()}.`);
  };

  const deleteUser = (userId: string) => {
    const target = usersList.find((u) => u.id === userId);
    if (target?.email === SUPER_ADMIN_EMAIL) {
      showToast("❌ Akun Super Admin Utama tidak dapat dihapus.");
      return;
    }
    setUsersList((prev) => prev.filter((u) => u.id !== userId));
    addAuditLog({
      actor_name: currentUser.full_name,
      actor_role: currentUser.role,
      action: "DELETE_USER",
      target: `User ID: ${userId} (${target?.full_name || "Unknown"})`,
      ip_address: "127.0.0.1",
      status: "WARNING",
    });
    showToast("✓ Pengguna berhasil dihapus.");
  };

  const updatePlatformSettings = (updates: Partial<PlatformSystemSettings>) => {
    setPlatformSettings((prev) => {
      const next = {
        ...prev,
        ...updates,
        updated_at: new Date().toISOString(),
        updated_by: `${currentUser.full_name} (${currentUser.email})`,
      };
      try {
        localStorage.setItem(STORAGE_KEYS.PLATFORM_SETTINGS, JSON.stringify(next));
      } catch (e) {}
      return next;
    });
    addAuditLog({
      actor_name: currentUser.full_name,
      actor_role: currentUser.role,
      action: "UPDATE_PLATFORM_SETTINGS",
      target: "Platform System Configuration",
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });
    showToast("✓ Pengaturan platform berhasil disimpan.");
  };

  const updateAISettings = (updates: Partial<AISystemSettings>) => {
    setAiSettings((prev) => {
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem(STORAGE_KEYS.AI_SETTINGS, JSON.stringify(next));
      } catch (e) {}
      return next;
    });
    addAuditLog({
      actor_name: currentUser.full_name,
      actor_role: currentUser.role,
      action: "UPDATE_AI_SETTINGS",
      target: "Mentor AI Model & Guardrails",
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });
    showToast("✓ Konfigurasi Mentor AI berhasil disimpan.");
  };

  const createSupportTicket = (ticket: Omit<PlatformSupportTicket, "id" | "created_at">) => {
    const newTicket: PlatformSupportTicket = {
      ...ticket,
      id: `tkt_${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    setSupportTickets((prev) => [newTicket, ...prev]);
    showToast("✓ Tiket bantuan berhasil dibuat.");
  };

  const updateSupportTicket = (id: string, updates: Partial<PlatformSupportTicket>) => {
    setSupportTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
    showToast("✓ Tiket bantuan diperbarui.");
  };

  const updateModerationItem = (id: string, updates: Partial<PlatformModerationItem>) => {
    setModerationItems((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...updates } : m))
    );
    showToast("✓ Status moderasi diperbarui.");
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
        updateCurrentUser,
        currentRole: currentUser.role,
        setRole,
        isLoggedIn,
        setIsLoggedIn,
        hasCompletedOnboarding,
        setHasCompletedOnboarding,
        logout,
        usersList,
        addUser,
        updateUser,
        updateUserStatus,
        updateUserRole,
        deleteUser,
        platformSettings,
        updatePlatformSettings,
        aiSettings,
        updateAISettings,
        supportTickets,
        createSupportTicket,
        updateSupportTicket,
        moderationItems,
        updateModerationItem,
        superAdminActiveTab,
        setSuperAdminActiveTab,
        studentProfile,
        updateStudentProfile,
        setEducationLevel,
        teacherProfile,
        parentProfile,
        school,
        updateSchoolInfo,
        classes,
        students,
        assignments,
        quizzesExams,
        announcements,
        parentLinks,
        teacherModules,
        tuDocs,
        staffMembers,
        submissions,
        verifications,
        platformSchools,
        auditLogs,
        activeStudentDetail,
        setActiveStudentDetail,
        selectedChildId,
        setSelectedChildId,
        pairChildWithCode,
        unpairChild,
        createAnnouncement,
        updateAnnouncement,
        deleteAnnouncement,
        createAssignment,
        deleteAssignment,
        createQuizExam,
        deleteQuizExam,
        createTeacherModule,
        deleteTeacherModule,
        gradeSubmission,
        createTUDoc,
        updateDocStatus,
        deleteTUDoc,
        addStudentToClass,
        updateStudentInClass,
        deleteStudent,
        addClass,
        deleteClass,
        addStaffMember,
        updateStaffMember,
        deleteStaffMember,
        verifyUser,
        addPlatformSchool,
        updatePlatformSchool,
        deletePlatformSchool,
        addAuditLog,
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
        resumeState,
        updateResumeState,
        bookmarkedLessons,
        toggleBookmarkLesson,
        activeMentorQuery,
        setActiveMentorQuery,
        activeMaterialId,
        setActiveMaterialId,
        subjects: filteredSubjects,
        activeSubject,
        setActiveSubject,
        chapters,
        questions,
        badges,
        unlockBadge,
        addXP,
        markChapterComplete,
        submitAssignment,
        recordQuizScore,
        addStudyMinutes,
        subscription,
        trialDaysRemaining,
        trialHoursRemaining,
        isUpgradeModalOpen,
        setIsUpgradeModalOpen,
        paymentSettings,
        paymentTransactions,
        submitPaymentProof,
        approvePayment,
        rejectPayment,
        updatePaymentSettings,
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
