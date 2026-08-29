/**
 * ARVORA Data Schema & Types
 * Designed for modular Firestore / Backend readiness
 */

export type UserRole =
  | "siswa"
  | "guru"
  | "orang_tua"
  | "kepala_sekolah"
  | "staf_tu"
  | "admin_sekolah"
  | "super_admin";

export type EducationLevel = "paud_tk" | "sd" | "smp" | "sma";

export type SubscriptionPlan = "free" | "premium_trial" | "premium_monthly" | "premium_annual" | "school_enterprise";
export type SubscriptionStatus = "active_trial" | "free" | "premium" | "expired";

export interface User {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
  status: "active" | "inactive" | "suspended";
}

export interface StudentProfile {
  user_id: string;
  education_level: EducationLevel;
  grade: string;
  school_id?: string;
  school_name?: string;
  learning_progress: number; // 0 - 100%
  xp: number;
  level: number;
  streak: number; // days
  study_target_minutes: number;
  today_study_minutes: number;
  today_questions_solved: number;
  favorite_subject_id?: string;
}

export interface TeacherProfile {
  user_id: string;
  school_id: string;
  school_name: string;
  nip?: string;
  subjects: string[];
  total_students: number;
  active_classes: number;
  active_tasks: number;
  average_student_score: number;
}

export interface ParentProfile {
  user_id: string;
  children_ids: string[];
  active_child_id?: string;
}

export interface School {
  id: string;
  name: string;
  address: string;
  school_type: "Negeri" | "Swasta" | "Internasional";
  status: "active" | "verified" | "pending";
  total_students: number;
  total_teachers: number;
  academic_year: string;
  accreditation: "A" | "B" | "C";
}

export interface ClassItem {
  id: string;
  school_id: string;
  name: string;
  education_level: EducationLevel;
  grade: string;
  homeroom_teacher_id: string;
  homeroom_teacher_name: string;
  student_count: number;
}

export interface Subject {
  id: string;
  education_level: EducationLevel;
  grade: string;
  name: string;
  icon_name: string;
  description: string;
  total_chapters: number;
  total_lessons: number;
  completed_percentage: number;
  color_badge: string;
}

export interface Chapter {
  id: string;
  subject_id: string;
  title: string;
  chapter_number: number;
  summary: string;
  estimated_minutes: number;
  lessons_count: number;
  questions_count: number;
  is_completed: boolean;
}

export interface ContentItem {
  id: string;
  education_level: EducationLevel;
  grade: string;
  subject_id: string;
  chapter: string;
  competency: string;
  difficulty: "Dasar" | "Menengah" | "Tinggi" | "Olimpiade";
  title: string;
  description: string;
  content_type: "video" | "interactive_reading" | "summary" | "practice";
  content_body?: string;
  read_time_mins: number;
}

export interface QuestionItem {
  id: string;
  education_level: EducationLevel;
  grade: string;
  subject_id: string;
  content_id: string;
  question: string;
  options: string[];
  answer: number; // 0, 1, 2, 3
  explanation: string;
  difficulty: "Dasar" | "Menengah" | "Tinggi";
  xp_reward: number;
}

export interface Subscription {
  user_id: string;
  plan: SubscriptionPlan;
  trial_started_at: string;
  trial_expires_at: string;
  subscription_status: SubscriptionStatus;
  premium_until?: string;
  trial_used: boolean;
}

export interface AntiAbuseSignal {
  account_history_valid: boolean;
  trial_history_count: number;
  device_fingerprint_hashed: string;
  network_reputation_score: number; // 0-100
  suspicious_activity_detected: boolean;
  verified_timestamp: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  xp_reward: number;
  is_unlocked: boolean;
  unlocked_at?: string;
  category: "streak" | "academic" | "quiz" | "milestone";
}

export interface LearningCategory {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  accentColor: string;
  bgGradient: string;
  borderColor: string;
  order: number;
  totalLevels: number;
  completedLevels: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  xpReward: number;
  visualEmoji?: string;
}

export interface LessonLevel {
  id: string;
  categoryId: string;
  levelNumber: number;
  title: string;
  subtitle: string;
  description: string;
  isCompleted: boolean;
  isLocked: boolean;
  xpReward: number;
  questions: QuizQuestion[];
}

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  target: number;
  currentProgress: number;
  rewardXP: number;
  isCompleted: boolean;
  isClaimed: boolean;
  category: string;
  icon: string;
}

export interface InAppNotification {
  id: string;
  title: string;
  message: string;
  type: "level_up" | "badge" | "reminder" | "challenge" | "streak";
  read: boolean;
  timestamp: string;
  icon?: string;
}

export interface WeeklyStudyDay {
  dayName: string; // "S", "M", "T", "W", "T", "F", "S" or "Min", "Sen", etc.
  fullDay: string;
  isCompleted: boolean;
  minutes: number;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  suggested_prompts?: string[];
  learning_context?: {
    subject?: string;
    level?: string;
    grade?: string;
    topic?: string;
  };
}
