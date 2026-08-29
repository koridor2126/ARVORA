import {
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
} from "../types";
import { PRODUCTION_DEFAULT_SCHOOL } from "./productionData";

/**
 * ARVORA Production Ecosystem Data
 * Initial clean production state: Empty collections awaiting real data creation.
 */

export const ECOSYSTEM_SCHOOL: School = PRODUCTION_DEFAULT_SCHOOL;

export const ECOSYSTEM_CLASSES: EcosystemClass[] = [];

export const ECOSYSTEM_STUDENTS: ClassStudent[] = [];

export const ECOSYSTEM_ASSIGNMENTS: Assignment[] = [];

export const ECOSYSTEM_QUIZZES_EXAMS: QuizExamItem[] = [];

export const ECOSYSTEM_ANNOUNCEMENTS: SchoolAnnouncement[] = [];

export const ECOSYSTEM_PARENT_LINKS: ParentStudentLink[] = [];

export const ECOSYSTEM_TEACHER_MODULES: TeacherLessonModule[] = [];

export const ECOSYSTEM_TU_DOCS: StaffTUAdminDoc[] = [];

export const ECOSYSTEM_STAFF_MEMBERS: SchoolStaffMember[] = [];

export const ECOSYSTEM_SUBMISSIONS: StudentSubmission[] = [];

export const ECOSYSTEM_VERIFICATIONS: UserVerificationItem[] = [];

export const ECOSYSTEM_PLATFORM_SCHOOLS: PlatformRegisteredSchool[] = [];

export const ECOSYSTEM_AUDIT_LOGS: PlatformAuditLog[] = [];

export const ECOSYSTEM_PAYMENT_TRANSACTIONS: PaymentTransaction[] = [];
