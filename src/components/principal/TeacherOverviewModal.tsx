import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { SchoolStaffMember, TeacherLessonModule, Assignment, QuizExamItem, EcosystemClass } from "../../types";
import {
  X,
  Building,
  BookOpen,
  FileText,
  HelpCircle,
  Users,
  CheckCircle2,
  Mail,
  Phone,
  Layers,
  Calendar,
} from "lucide-react";

interface TeacherOverviewModalProps {
  teacher: SchoolStaffMember | null;
  onClose: () => void;
  classes: EcosystemClass[];
  teacherModules: TeacherLessonModule[];
  assignments: Assignment[];
  quizzesExams: QuizExamItem[];
}

export const TeacherOverviewModal: React.FC<TeacherOverviewModalProps> = ({
  teacher,
  onClose,
  classes,
  teacherModules,
  assignments,
  quizzesExams,
}) => {
  if (!teacher) return null;

  const teacherName = teacher.full_name || teacher.name || "";
  const teacherId = teacher.id || teacher.user_id || "";

  // Modules, assignments, quizzes associated with this teacher
  const modulesCreated = teacherModules.filter(
    (m) => m.teacher_id === teacherId || (m.teacher_name && m.teacher_name.includes(teacherName))
  );
  const assignmentsCreated = assignments.filter(
    (a) => a.teacher_id === teacherId || (a.teacher_name && a.teacher_name.includes(teacherName))
  );
  const quizzesCreated = quizzesExams.filter(
    (q) => q.teacher_id === teacherId
  );

  // Homeroom classes
  const homeroomClasses = classes.filter(
    (c) => c.homeroom_teacher_id === teacherId || (c.homeroom_teacher && c.homeroom_teacher.includes(teacherName))
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#172033]/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="bg-white w-full max-w-2xl rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-[#E7EAF0] bg-gradient-to-r from-purple-50/60 via-white to-blue-50/40 flex items-start justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center font-bold text-lg shadow-sm border border-purple-400/30 shrink-0">
                {teacherName.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base sm:text-lg font-bold text-[#172033]">
                    {teacherName}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800">
                    {teacher.role_title}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      teacher.status === "active"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {teacher.status === "active" ? "Pendidik Aktif" : "Non-Aktif"}
                  </span>
                </div>
                <p className="text-xs text-[#667085] mt-0.5">
                  NIP: <span className="font-semibold text-[#172033]">{teacher.nip || "-"}</span> • Kontak: {teacher.phone || teacher.email || "-"}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-[#667085] hover:text-[#172033] hover:bg-[#E7EAF0] transition-colors"
              aria-label="Tutup Detail Guru"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0]">
                <div className="text-[10px] font-bold text-[#667085] uppercase">Kelas Binaan</div>
                <div className="text-xl font-bold text-purple-700 mt-1">
                  {homeroomClasses.length} Rombel
                </div>
              </div>

              <div className="p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0]">
                <div className="text-[10px] font-bold text-[#667085] uppercase">Modul Dibuat</div>
                <div className="text-xl font-bold text-[#1557D6] mt-1">
                  {modulesCreated.length} Modul
                </div>
              </div>

              <div className="p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0]">
                <div className="text-[10px] font-bold text-[#667085] uppercase">Tugas Terbit</div>
                <div className="text-xl font-bold text-emerald-700 mt-1">
                  {assignmentsCreated.length} Tugas
                </div>
              </div>

              <div className="p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0]">
                <div className="text-[10px] font-bold text-[#667085] uppercase">Kuis & Ujian</div>
                <div className="text-xl font-bold text-amber-600 mt-1">
                  {quizzesCreated.length} Kuis
                </div>
              </div>
            </div>

            {/* Classes Taught */}
            <div>
              <h4 className="text-xs font-bold text-[#172033] mb-2 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-purple-600" />
                <span>Rombongan Belajar / Wali Kelas</span>
              </h4>
              {homeroomClasses.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {homeroomClasses.map((cls) => (
                    <div
                      key={cls.id}
                      className="p-3 rounded-2xl border border-[#E7EAF0] bg-white flex items-center justify-between"
                    >
                      <div>
                        <div className="text-xs font-bold text-[#172033]">{cls.name}</div>
                        <div className="text-[11px] text-[#667085]">{cls.student_count || 0} Siswa Terdaftar</div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-purple-50 text-purple-700 rounded-md border border-purple-200">
                        {cls.grade}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0] text-xs text-[#667085]">
                  Guru pengampu mata pelajaran tanpa rombel wali kelas khusus.
                </div>
              )}
            </div>

            {/* Assignments & Quizzes Summary */}
            <div>
              <h4 className="text-xs font-bold text-[#172033] mb-2 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#1557D6]" />
                <span>Daftar Penugasan & Kuis yang Dibuat</span>
              </h4>
              {assignmentsCreated.length > 0 || quizzesCreated.length > 0 ? (
                <div className="space-y-2">
                  {assignmentsCreated.map((asg) => (
                    <div
                      key={asg.id}
                      className="p-3 rounded-2xl border border-[#E7EAF0] bg-white flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-[#172033] truncate">{asg.title}</div>
                        <div className="text-[11px] text-[#667085] mt-0.5">
                          {asg.class_name} • Mapel: {asg.subject} • Terkumpul: {asg.submitted_count || 0}/{asg.total_students || 0}
                        </div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-50 text-[#1557D6] rounded-md border border-blue-200">
                        Tugas
                      </span>
                    </div>
                  ))}
                  {quizzesCreated.map((q) => (
                    <div
                      key={q.id}
                      className="p-3 rounded-2xl border border-[#E7EAF0] bg-white flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-[#172033] truncate">{q.title}</div>
                        <div className="text-[11px] text-[#667085] mt-0.5">
                          {q.class_name} • Mapel: {q.subject} • Rata-rata: {q.average_score || 0}
                        </div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-50 text-amber-800 rounded-md border border-amber-200">
                        {q.type.toUpperCase()}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0] text-xs text-[#667085]">
                  Belum ada penugasan atau kuis yang dibuat oleh pendidik ini.
                </div>
              )}
            </div>

            {/* Modules Created */}
            <div>
              <h4 className="text-xs font-bold text-[#172033] mb-2 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-emerald-600" />
                <span>Modul & Materi Pembelajaran</span>
              </h4>
              {modulesCreated.length > 0 ? (
                <div className="space-y-2">
                  {modulesCreated.map((mod) => (
                    <div
                      key={mod.id}
                      className="p-3 rounded-2xl border border-[#E7EAF0] bg-white flex items-center justify-between text-xs"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-[#172033] truncate">{mod.title}</div>
                        <div className="text-[11px] text-[#667085] mt-0.5">
                          {mod.subject} • Dibaca {mod.student_read_count || 0} siswa
                        </div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-md border border-emerald-200">
                        Modul
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0] text-xs text-[#667085]">
                  Belum ada modul ajar digital yang diunggah.
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 bg-[#F7F9FC] border-t border-[#E7EAF0] flex items-center justify-between">
            <span className="text-[11px] text-[#667085]">
              Ringkasan Aktivitas Guru & Beban Mengajar
            </span>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#172033] text-white text-xs font-bold hover:bg-[#24314A] transition-colors"
            >
              Tutup
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
