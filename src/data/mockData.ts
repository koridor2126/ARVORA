/**
 * ARVORA Production Data Store (Clean & Real)
 * All demo personas, dummy accounts, and fake statistics removed.
 */

import {
  User,
  StudentProfile,
  TeacherProfile,
  ParentProfile,
  School,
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
  PRODUCTION_SUBJECTS,
  PRODUCTION_CHAPTERS,
  PRODUCTION_LEARNING_CATEGORIES,
  PRODUCTION_LESSON_LEVELS,
  PRODUCTION_DAILY_CHALLENGES,
  PRODUCTION_BADGES,
  PRODUCTION_WEEKLY_STREAK,
  PRODUCTION_SUBSCRIPTION,
  PRODUCTION_DEFAULT_SCHOOL,
} from "./productionData";

// Clean Default User
export const INITIAL_USERS: Record<string, User> = {
  default_user: {
    id: "usr_default",
    full_name: "Pengguna ARVORA",
    email: "pengguna@arvora.id",
    role: "siswa",
    avatar_url: "",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    status: "active",
  },
  siswa_smp: {
    id: "usr_siswa_default",
    full_name: "Siswa ARVORA",
    email: "siswa@arvora.id",
    role: "siswa",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    status: "active",
  },
  guru: {
    id: "usr_guru_default",
    full_name: "Pendidik ARVORA",
    email: "guru@arvora.id",
    role: "guru",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    status: "active",
  },
  orang_tua: {
    id: "usr_ortu_default",
    full_name: "Orang Tua / Wali",
    email: "ortu@arvora.id",
    role: "orang_tua",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    status: "active",
  },
  kepala_sekolah: {
    id: "usr_ks_default",
    full_name: "Kepala Sekolah",
    email: "kepsek@arvora.id",
    role: "kepala_sekolah",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    status: "active",
  },
  staf_tu: {
    id: "usr_tu_default",
    full_name: "Staf Tata Usaha",
    email: "tu@arvora.id",
    role: "staf_tu",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    status: "active",
  },
  admin_sekolah: {
    id: "usr_adminsek_default",
    full_name: "Admin Sekolah",
    email: "admin@arvora.id",
    role: "admin_sekolah",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    status: "active",
  },
  super_admin: {
    id: "usr_super_koridor",
    full_name: "Super Admin ARVORA",
    email: "id.koridorbandung@gmail.com",
    role: "super_admin",
    phone: "+62 812-3456-7890",
    created_at: "2026-01-01T00:00:00.000Z",
    updated_at: new Date().toISOString(),
    status: "active",
  },
};

export const INITIAL_PLATFORM_USERS: User[] = [
  {
    id: "usr_super_koridor",
    full_name: "Super Admin ARVORA",
    email: "id.koridorbandung@gmail.com",
    role: "super_admin",
    phone: "+62 812-3456-7890",
    created_at: "2026-01-01T00:00:00.000Z",
    updated_at: new Date().toISOString(),
    status: "active",
    last_login: new Date().toISOString(),
  },
  {
    id: "usr_default",
    full_name: "Pengguna ARVORA",
    email: "pengguna@arvora.id",
    role: "siswa",
    school_name: "SMP Negeri 1 Bandung",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    status: "active",
    last_login: new Date().toISOString(),
  },
];

// Clean Student Profiles (Starting at 0 XP, Level 1, 0 streak, 0 progress)
export const INITIAL_STUDENT_PROFILES: Record<string, StudentProfile> = {
  smp: {
    user_id: "usr_siswa_default",
    education_level: "smp",
    grade: "Kelas 8",
    school_name: "",
    learning_progress: 0,
    xp: 0,
    level: 1,
    streak: 0,
    study_target_minutes: 30,
    today_study_minutes: 0,
    today_questions_solved: 0,
    favorite_subject_id: "sub_smp_mat",
  },
  sd: {
    user_id: "usr_siswa_sd",
    education_level: "sd",
    grade: "Kelas 3",
    school_name: "",
    learning_progress: 0,
    xp: 0,
    level: 1,
    streak: 0,
    study_target_minutes: 20,
    today_study_minutes: 0,
    today_questions_solved: 0,
    favorite_subject_id: "sub_sd_mat",
  },
  sma: {
    user_id: "usr_siswa_sma",
    education_level: "sma",
    grade: "Kelas 11",
    school_name: "",
    learning_progress: 0,
    xp: 0,
    level: 1,
    streak: 0,
    study_target_minutes: 45,
    today_study_minutes: 0,
    today_questions_solved: 0,
    favorite_subject_id: "sub_sma_mat",
  },
  paud_tk: {
    user_id: "usr_siswa_paud",
    education_level: "paud_tk",
    grade: "TK B",
    school_name: "",
    learning_progress: 0,
    xp: 0,
    level: 1,
    streak: 0,
    study_target_minutes: 15,
    today_study_minutes: 0,
    today_questions_solved: 0,
    favorite_subject_id: "sub_paud_huruf",
  },
};

export const INITIAL_TEACHER_PROFILE: TeacherProfile = {
  user_id: "usr_guru_default",
  school_id: "sch_prod_1",
  school_name: "",
  nip: "",
  subjects: ["Matematika"],
  total_students: 0,
  active_classes: 0,
  active_tasks: 0,
  average_student_score: 0,
};

export const INITIAL_PARENT_PROFILE: ParentProfile = {
  user_id: "usr_ortu_default",
  children_ids: [],
  active_child_id: undefined,
};

export const INITIAL_SCHOOL: School = PRODUCTION_DEFAULT_SCHOOL;

export const INITIAL_SUBJECTS: Subject[] = PRODUCTION_SUBJECTS;
export const INITIAL_CHAPTERS: Record<string, Chapter[]> = PRODUCTION_CHAPTERS;
export const INITIAL_LEARNING_CATEGORIES: LearningCategory[] = PRODUCTION_LEARNING_CATEGORIES;
export const INITIAL_LESSON_LEVELS: Record<string, LessonLevel[]> = PRODUCTION_LESSON_LEVELS;
export const INITIAL_DAILY_CHALLENGES: DailyChallenge[] = PRODUCTION_DAILY_CHALLENGES;
export const INITIAL_BADGES: AchievementBadge[] = PRODUCTION_BADGES;
export const INITIAL_WEEKLY_STREAK: WeeklyStudyDay[] = PRODUCTION_WEEKLY_STREAK;
export const INITIAL_SUBSCRIPTION: Subscription = PRODUCTION_SUBSCRIPTION;

export const INITIAL_IN_APP_NOTIFICATIONS: InAppNotification[] = [
  {
    id: "notif_welcome",
    title: "✨ Selamat Datang di ARVORA",
    message: "Aplikasi pembelajaran siap digunakan. Mulai belajar atau kelola aktivitas akademik Anda.",
    type: "reminder",
    read: false,
    timestamp: "Baru saja",
    icon: "✨",
  },
];

// Real Practice Questions for Interactive Learning (Kurikulum Merdeka)
export const INITIAL_QUESTIONS: QuestionItem[] = [
  {
    id: "q_mat_1",
    education_level: "smp",
    grade: "Kelas 8",
    subject_id: "sub_smp_mat",
    content_id: "cnt_smp_mat_1",
    question: "Diketahui barisan bilangan 3, 7, 11, 15, ... Beda (b) dari barisan aritmetika tersebut adalah:",
    options: ["2", "3", "4", "5"],
    answer: 2,
    explanation: "Beda (b) = U2 - U1 = 7 - 3 = 4.",
    difficulty: "Dasar",
    xp_reward: 10,
  },
  {
    id: "q_mat_2",
    education_level: "smp",
    grade: "Kelas 8",
    subject_id: "sub_smp_mat",
    content_id: "cnt_smp_mat_1",
    question: "Suku ke-10 dari barisan bilangan 2, 5, 8, 11, ... adalah:",
    options: ["27", "29", "31", "33"],
    answer: 1,
    explanation: "Un = a + (n - 1)b = 2 + (10 - 1) × 3 = 2 + 27 = 29.",
    difficulty: "Menengah",
    xp_reward: 15,
  },
  {
    id: "q_mat_3",
    education_level: "smp",
    grade: "Kelas 8",
    subject_id: "sub_smp_mat",
    content_id: "cnt_smp_mat_1",
    question: "Jumlah 5 suku pertama dari deret aritmetika 1 + 3 + 5 + 7 + 9 adalah:",
    options: ["20", "25", "30", "35"],
    answer: 1,
    explanation: "Sn = n/2 × (a + Un) = 5/2 × (1 + 9) = 5/2 × 10 = 25.",
    difficulty: "Menengah",
    xp_reward: 15,
  },
  {
    id: "q_ipa_1",
    education_level: "smp",
    grade: "Kelas 8",
    subject_id: "sub_smp_ipa",
    content_id: "cnt_smp_ipa_1",
    question: "Enzim pencernaan di dalam lambung yang berfungsi mengubah protein menjadi pepton adalah:",
    options: ["Ptialin", "Pepsin", "Tripsin", "Lipase"],
    answer: 1,
    explanation: "Pepsin disekresikan oleh lambung untuk memecah protein menjadi pepton.",
    difficulty: "Dasar",
    xp_reward: 10,
  },
  {
    id: "q_ipa_2",
    education_level: "smp",
    grade: "Kelas 8",
    subject_id: "sub_smp_ipa",
    content_id: "cnt_smp_ipa_1",
    question: "Uji makanan menggunakan larutan Biuret menghasilkan warna ungu. Hal ini menandakan makanan mengandung:",
    options: ["Amilum", "Glukosa", "Protein", "Lemak"],
    answer: 2,
    explanation: "Reagen Biuret yang bereaksi dengan protein akan menghasilkan kompleks warna ungu kebiruan.",
    difficulty: "Menengah",
    xp_reward: 15,
  },
];
