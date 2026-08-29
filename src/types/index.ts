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
  phone?: string;
  school_name?: string;
  nip_nisn?: string;
  last_login?: string;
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
  phone?: string;
  subject?: string;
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
  npsn?: string;
  address: string;
  school_type: "Negeri" | "Swasta" | "Internasional";
  status: "active" | "verified" | "pending";
  total_students: number;
  total_teachers: number;
  academic_year: string;
  semester?: string;
  accreditation: "A" | "B" | "C";
  average_school_score?: number;
  attendance_rate_avg?: number;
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

export type PaymentStatus = "NONE" | "PENDING_VERIFICATION" | "APPROVED" | "REJECTED";

export interface PremiumPlanOption {
  id: string;
  name: string;
  duration_label?: string;
  duration_months: number;
  price: number;
  price_formatted: string;
  discount_label?: string;
  savings_text?: string;
  badge?: string;
  is_popular?: boolean;
  features: string[];
}

export interface PaymentSettings {
  bank_name: string;
  account_number: string;
  account_holder?: string;
  account_holder_name?: string;
  admin_whatsapp?: string;
  whatsapp_number?: string;
  whatsapp_message_template?: string;
  instructions?: string[];
  transfer_instructions?: string;
  monthly_price?: number;
  annual_price?: number;
  plans?: PremiumPlanOption[];
  available_plans: PremiumPlanOption[];
}

export interface PaymentTransaction {
  id: string;
  user_id: string;
  user_name: string;
  user_email: string;
  user_role: UserRole;
  plan_id: string;
  plan_name: string;
  amount: number;
  amount_formatted: string;
  bank_sender_name: string;
  bank_sender_account?: string;
  bank_destination: string;
  transfer_date: string;
  proof_image_url: string;
  notes?: string;
  status: PaymentStatus;
  rejection_reason?: string;
  created_at: string;
  reviewed_by?: string;
  reviewed_at?: string;
  duration_months: number;
}

export interface Subscription {
  user_id: string;
  plan: SubscriptionPlan;
  trial_started_at: string;
  trial_expires_at: string;
  subscription_status: SubscriptionStatus;
  premium_until?: string;
  trial_used: boolean;
  active_plan_name?: string;
  payment_status?: PaymentStatus;
  latest_transaction_id?: string;
  rejection_reason?: string;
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

export interface ChatAttachment {
  type: "image" | "link";
  url: string;
  name?: string;
  previewUrl?: string;
}

export interface ChatEvaluationScore {
  overallScore: number; // 0 - 100
  accuracyPercent?: number;
  conceptPercent?: number;
  stepsPercent?: number;
  explanation: string;
}

export interface ChatConceptCard {
  title: string;
  definition: string;
  keyPoints?: string[];
  formula?: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  attachment?: ChatAttachment;
  evaluation?: ChatEvaluationScore;
  conceptCard?: ChatConceptCard;
  suggested_prompts?: string[];
  learning_context?: {
    subject?: string;
    level?: string;
    grade?: string;
    topic?: string;
  };
}

export interface ChatSession {
  id: string;
  title: string;
  subject: string;
  lastMessage: string;
  updatedAt: string;
  messages: ChatMessage[];
}

// TAHAP 2: CORE LEARNING TYPES

export interface MaterialLessonSection {
  title?: string;
  type: "text" | "formula" | "example" | "highlight" | "diagram" | "summary" | "steps";
  content?: string;
  formula?: string;
  explanation?: string;
  exampleProblem?: string;
  exampleSolution?: string[];
  bulletPoints?: string[];
  highlightTag?: string;
  badge?: string;
}

export interface MaterialLesson {
  id: string;
  chapter_id: string;
  subject_id: string;
  education_level: EducationLevel;
  grade: string;
  lesson_number: number;
  total_lessons_in_chapter: number;
  title: string;
  subtitle: string;
  estimated_read_minutes: number;
  xp_reward: number;
  illustration_type: "math" | "science" | "language" | "social" | "general";
  overview: string;
  sections: MaterialLessonSection[];
  key_takeaways: string[];
  related_quiz_id?: string;
  is_completed?: boolean;
  is_bookmarked?: boolean;
}

export interface PracticeQuestion {
  id: string;
  questionNumber: number;
  question: string;
  options: string[];
  correctAnswer: number; // 0, 1, 2, 3
  explanation: string;
  conceptTag: string;
  difficulty: "Mudah" | "Sedang" | "HOTS";
  xpReward: number;
}

export interface PracticeSet {
  id: string;
  chapter_id: string;
  subject_id: string;
  title: string;
  description: string;
  totalQuestions: number;
  xpRewardTotal: number;
  questions: PracticeQuestion[];
}

export interface QuickQuizItem {
  id: string;
  subject_id: string;
  chapter_id?: string;
  title: string;
  durationMinutes: number; // e.g. 3
  totalQuestions: number; // e.g. 5
  xpReward: number;
  questions: PracticeQuestion[];
}

export interface ExamSimulationConfig {
  id: string;
  subject_id: string;
  subject_name: string;
  title: string;
  education_level: EducationLevel;
  grade: string;
  totalQuestions: number; // 10, 20, 30
  durationMinutes: number; // 15, 30, 45
  difficulty: "Standar Kurikulum" | "Campuran" | "Tantangan HOTS";
  instructions: string[];
}

export interface ExamResult {
  id: string;
  examTitle: string;
  subjectName: string;
  subjectId: string;
  score: number; // 0 - 100
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  dateTaken: string;
  masteredTopics: { name: string; scorePercent: number; chapterId: string }[];
  weakTopics: { name: string; scorePercent: number; chapterId: string; recommendationText: string }[];
  xpEarned: number;
}

export interface LearningRecommendation {
  id: string;
  subjectId: string;
  subjectName: string;
  chapterId: string;
  chapterTitle: string;
  reason: string;
  difficulty: "Perlu Penguatan" | "Prioritas Ujian" | "Lanjutan";
  badgeText: string;
  actionText: string;
  estimatedMinutes: number;
}

export interface ResumeLearningState {
  subjectId: string;
  subjectName: string;
  chapterId: string;
  chapterTitle: string;
  lessonId: string;
  lessonTitle: string;
  progressPercentage: number;
  lastAccessedTime: string;
}

// =========================================================================
// TAHAP 3: DIGITAL EDUCATION ECOSYSTEM TYPES
// =========================================================================

export interface ClassStudent {
  id: string;
  student_id: string;
  user_id: string;
  school_id?: string;
  full_name: string;
  nisn: string;
  avatar_url?: string;
  class_id: string;
  class_name: string;
  attendance_rate: number; // e.g. 98%
  overall_progress: number; // e.g. 78%
  average_score: number; // e.g. 88.5
  streak_days: number;
  xp: number;
  study_status: "Aktif Belajar" | "Selesai Tugas" | "Perlu Bimbingan" | "Offline";
  last_active: string;
  pairing_code: string;
  parent_linked: boolean;
  parent_name?: string;
  parent_phone?: string;
  study_minutes_today: number;
  tasks_completed_count: number;
  quizzes_completed_count: number;
  exams_completed_count: number;
  subject_performance: {
    subject_id: string;
    subject_name: string;
    score: number;
    progress: number;
    status: "Unggul" | "Sangat Baik" | "Baik" | "Perlu Perhatian";
  }[];
  weak_topics: {
    subject: string;
    topic: string;
    recommendation: string;
  }[];
  strong_topics: string[];
  teacher_notes?: string;
  created_at: string;
  updated_at: string;
}

export interface EcosystemClass {
  id: string;
  school_id: string;
  name: string; // e.g. "Kelas 8-A"
  education_level: EducationLevel;
  grade: string; // "Kelas 8"
  academic_year: string;
  subject?: string;
  homeroom_teacher_id?: string;
  homeroom_teacher_name?: string;
  homeroom_teacher?: string;
  student_count: number;
  class_progress: number; // e.g. 78%
  active_students_today: number; // e.g. 24
  active_tasks_count: number; // e.g. 3
  active_quizzes_count: number; // e.g. 1
  average_class_score: number; // e.g. 84.8
  average_score?: number;
  completion_rate?: number;
  task_completion_rate?: number;
  created_at: string;
  updated_at: string;
}

export interface Assignment {
  id: string;
  school_id?: string;
  class_id: string;
  class_name: string;
  subject: string;
  title: string;
  description: string;
  teacher_id: string;
  teacher_name: string;
  due_date?: string;
  deadline?: string;
  total_students: number;
  submitted_count: number;
  graded_count: number;
  max_score?: number;
  status: "Aktif" | "Selesai Dinilai" | "Draft" | "aktif";
  created_at: string;
  updated_at: string;
}

export interface QuizExamItem {
  id: string;
  school_id?: string;
  class_id: string;
  class_name: string;
  teacher_id?: string;
  type: "kuis" | "ujian";
  subject: string;
  title: string;
  duration_minutes: number;
  total_questions: number;
  schedule_date?: string;
  submitted_count?: number;
  completed_students_count?: number;
  total_students?: number;
  average_score: number;
  is_published?: boolean;
  status?: "Aktif" | "Selesai" | "Draft";
  created_at: string;
  updated_at: string;
}

export interface SchoolAnnouncement {
  id: string;
  school_id?: string;
  author_id: string;
  author_name: string;
  author_role?: UserRole;
  target_audience: "all" | "teachers" | "students" | "parents" | "specific_class" | "semua" | "guru" | "siswa" | "orang_tua";
  target_class_id?: string;
  target_class_name?: string;
  title: string;
  content: string;
  priority?: "normal" | "important" | "urgent" | "tinggi";
  badge_label?: string;
  is_pinned?: boolean;
  published_at?: string;
  created_at: string;
  updated_at: string;
}

export interface ParentStudentLink {
  id: string;
  school_id?: string;
  parent_id: string;
  student_id: string;
  student_name: string;
  student_nisn: string;
  student_grade: string;
  school_name: string;
  pairing_code: string;
  status: "linked" | "pending";
  linked_at: string;
  created_at: string;
  updated_at: string;
}

export interface TeacherLessonModule {
  id: string;
  school_id?: string;
  teacher_id: string;
  teacher_name?: string;
  title: string;
  subject: string;
  education_level?: EducationLevel;
  grade?: string;
  class_id?: string;
  class_name?: string;
  chapter_title?: string;
  chapter_name?: string;
  summary?: string;
  duration_est?: string;
  student_read_count?: number;
  read_time_minutes?: number;
  is_published?: boolean;
  status?: "published" | "draft";
  created_at: string;
  updated_at: string;
}

export interface StaffTUAdminDoc {
  id: string;
  school_id?: string;
  doc_number: string;
  doc_type?: string;
  title?: string;
  type?: string;
  student_id?: string;
  recipient_name?: string;
  recipient_nisn?: string;
  student_name?: string;
  student_nisn?: string;
  applicant_name?: string;
  purpose?: string;
  class_name: string;
  request_date: string;
  completion_date?: string;
  status: "Selesai Ditandatangani" | "Proses Verifikasi" | "Menunggu Tanda Tangan KS" | "Ditolak" | "Menunggu Verifikasi TU" | "Disetujui TU";
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface SchoolStaffMember {
  id: string;
  school_id?: string;
  user_id?: string;
  full_name: string;
  name?: string;
  email?: string;
  role?: string;
  role_title: string; // e.g. "Kepala Tata Usaha", "Staf Administrasi Keuangan", "Operator Dapodik"
  nip: string;
  phone: string;
  subjects?: string[];
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
}

export interface StudentSubmission {
  id: string;
  assignment_id: string;
  assignment_title: string;
  student_id: string;
  student_name: string;
  student_nisn: string;
  class_id: string;
  class_name: string;
  submitted_at: string;
  file_url?: string;
  notes?: string;
  score?: number;
  max_score: number;
  feedback?: string;
  status: "Belum Dinilai" | "Sudah Dinilai";
  graded_at?: string;
}

export interface UserVerificationItem {
  id: string;
  school_id?: string;
  user_id: string;
  full_name: string;
  role: UserRole;
  identifier_number: string; // NISN or NIP or Phone
  email: string;
  request_date: string;
  status: "Menunggu Verifikasi" | "Disetujui" | "Ditolak";
  notes?: string;
  verified_at?: string;
}

export interface PlatformRegisteredSchool {
  id: string;
  name: string;
  npsn: string;
  province: string;
  city: string;
  education_level: EducationLevel;
  total_students: number;
  total_teachers: number;
  plan: "Enterprise Pro" | "Starter School" | "Standard";
  status: "Aktif" | "Nonaktif" | "Trial";
  joined_at: string;
  license_expires_at: string;
}

export interface PlatformAuditLog {
  id: string;
  timestamp: string;
  actor_id?: string;
  actor_name: string;
  actor_role: string;
  action: string;
  target: string;
  ip_address: string;
  status: "SUCCESS" | "WARNING" | "FAILED";
  metadata?: Record<string, any>;
}

export interface PlatformSystemSettings {
  app_name: string;
  platform_name?: string;
  tagline: string;
  founder_name: string;
  logo_url: string;
  splash_screen_enabled: boolean;
  trial_duration_days: number;
  free_trial_days?: number;
  maintenance_mode: boolean;
  contact_email: string;
  contact_phone?: string;
  contact_whatsapp: string;
  allow_self_registration: boolean;
  enable_registration?: boolean;
  enable_ai_mentor: boolean;
  enable_payment_gateway: boolean;
  updated_at: string;
  updated_by: string;
}

export interface AISystemSettings {
  primary_model: string;
  fallback_model: string;
  temperature: number;
  max_output_tokens: number;
  rate_limit_rpm: number;
  safety_guardrails: boolean;
  system_prompt_override?: string;
  daily_token_quota_per_user: number;
  total_tokens_consumed: number;
  total_conversations: number;
  total_errors_encountered: number;
}

export interface PlatformSupportTicket {
  id: string;
  user_id: string;
  user_name: string;
  user_email: string;
  user_role: UserRole;
  subject: string;
  message: string;
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED";
  priority: "LOW" | "MEDIUM" | "HIGH";
  created_at: string;
  resolved_at?: string;
  notes?: string;
}

export interface PlatformModerationItem {
  id: string;
  reporter_id: string;
  reporter_name: string;
  target_type: "USER" | "MATERIAL" | "COMMENT" | "SUBMISSION";
  target_id: string;
  target_title: string;
  reason: string;
  status: "PENDING" | "REVIEWED" | "DISMISSED" | "ACTION_TAKEN";
  created_at: string;
  action_taken?: string;
}


