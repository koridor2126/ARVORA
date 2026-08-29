import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { EcosystemClass, ClassStudent, Assignment, QuizExamItem } from "../../types";
import {
  X,
  School,
  Users,
  GraduationCap,
  FileText,
  HelpCircle,
  BarChart3,
  Award,
  Calendar,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface ClassOverviewModalProps {
  cls: EcosystemClass | null;
  onClose: () => void;
  students: ClassStudent[];
  assignments: Assignment[];
  quizzesExams: QuizExamItem[];
  onSelectStudent?: (s: ClassStudent) => void;
}

export const ClassOverviewModal: React.FC<ClassOverviewModalProps> = ({
  cls,
  onClose,
  students,
  assignments,
  quizzesExams,
  onSelectStudent,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<"siswa" | "tugas" | "kuis" | "rekap">("siswa");

  if (!cls) return null;

  // Filter students belonging to this class
  const classStudents = students.filter(
    (s) => s.class_id === cls.id || s.class_name === cls.name
  );

  // Filter assignments & quizzes
  const classAssignments = assignments.filter(
    (a) => a.class_id === cls.id || a.class_name === cls.name
  );
  const classQuizzes = quizzesExams.filter(
    (q) => q.class_id === cls.id || q.class_name === cls.name
  );

  // Computed averages
  const computedAverage =
    classStudents.length > 0
      ? classStudents.reduce((acc, curr) => acc + (curr.average_score || 0), 0) / classStudents.length
      : cls.average_score || 0;

  const computedCompletion =
    classStudents.length > 0
      ? Math.round(
          classStudents.reduce((acc, curr) => acc + (curr.overall_progress || 0), 0) / classStudents.length
        )
      : cls.task_completion_rate || 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#172033]/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="bg-white w-full max-w-3xl rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-[#E7EAF0] bg-gradient-to-r from-blue-50/60 via-white to-purple-50/40 flex items-start justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#1557D6] text-white flex items-center justify-center font-bold text-lg shadow-sm border border-blue-400/30 shrink-0">
                <School className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base sm:text-lg font-bold text-[#172033]">
                    {cls.name}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-[#1557D6]">
                    Tingkat {cls.grade}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800">
                    {cls.academic_year} - {cls.semester}
                  </span>
                </div>
                <p className="text-xs text-[#667085] mt-0.5">
                  Wali Kelas: <span className="font-semibold text-[#172033]">{cls.homeroom_teacher || "Belum Ditentukan"}</span> • Kapasitas: {classStudents.length}/{cls.capacity || 36} Siswa
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-[#667085] hover:text-[#172033] hover:bg-[#E7EAF0] transition-colors"
              aria-label="Tutup Detail Kelas"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* KPI Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-4 bg-[#F7F9FC] border-b border-[#E7EAF0]">
            <div className="p-2.5 bg-white rounded-2xl border border-[#E7EAF0]">
              <div className="text-[10px] font-bold text-[#667085] uppercase">Total Siswa</div>
              <div className="text-lg font-bold text-[#172033] mt-0.5">{classStudents.length} Siswa</div>
            </div>
            <div className="p-2.5 bg-white rounded-2xl border border-[#E7EAF0]">
              <div className="text-[10px] font-bold text-[#667085] uppercase">Rata-rata Kelas</div>
              <div className="text-lg font-bold text-emerald-700 mt-0.5">
                {computedAverage > 0 ? computedAverage.toFixed(1) : "0"} / 100
              </div>
            </div>
            <div className="p-2.5 bg-white rounded-2xl border border-[#E7EAF0]">
              <div className="text-[10px] font-bold text-[#667085] uppercase">Penyelesaian Tugas</div>
              <div className="text-lg font-bold text-[#1557D6] mt-0.5">{computedCompletion}%</div>
            </div>
            <div className="p-2.5 bg-white rounded-2xl border border-[#E7EAF0]">
              <div className="text-[10px] font-bold text-[#667085] uppercase">Tugas & Kuis Aktif</div>
              <div className="text-lg font-bold text-amber-600 mt-0.5">
                {classAssignments.length + classQuizzes.length} Item
              </div>
            </div>
          </div>

          {/* Sub Navigation */}
          <div className="flex border-b border-[#E7EAF0] px-4 bg-white">
            <button
              onClick={() => setActiveSubTab("siswa")}
              className={`py-3 px-4 text-xs font-bold border-b-2 transition-all ${
                activeSubTab === "siswa"
                  ? "border-[#1557D6] text-[#1557D6]"
                  : "border-transparent text-[#667085] hover:text-[#172033]"
              }`}
            >
              Daftar Siswa ({classStudents.length})
            </button>
            <button
              onClick={() => setActiveSubTab("tugas")}
              className={`py-3 px-4 text-xs font-bold border-b-2 transition-all ${
                activeSubTab === "tugas"
                  ? "border-[#1557D6] text-[#1557D6]"
                  : "border-transparent text-[#667085] hover:text-[#172033]"
              }`}
            >
              Penugasan ({classAssignments.length})
            </button>
            <button
              onClick={() => setActiveSubTab("kuis")}
              className={`py-3 px-4 text-xs font-bold border-b-2 transition-all ${
                activeSubTab === "kuis"
                  ? "border-[#1557D6] text-[#1557D6]"
                  : "border-transparent text-[#667085] hover:text-[#172033]"
              }`}
            >
              Kuis & Ujian ({classQuizzes.length})
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3">
            {activeSubTab === "siswa" && (
              <>
                {classStudents.length > 0 ? (
                  <div className="space-y-2">
                    {classStudents.map((s) => (
                      <div
                        key={s.id}
                        onClick={() => {
                          if (onSelectStudent) onSelectStudent(s);
                        }}
                        className="p-3 rounded-2xl border border-[#E7EAF0] bg-white hover:border-[#1557D6]/50 hover:bg-[#F7F9FC] transition-all flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded-full bg-blue-100 text-[#1557D6] font-bold text-xs flex items-center justify-center shrink-0">
                            {s.full_name.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#172033] truncate">
                              {s.full_name}
                            </div>
                            <div className="text-[11px] text-[#667085]">
                              NISN: {s.nisn} • Pairing: {s.pairing_code}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <div className="text-right">
                            <div className="text-xs font-bold text-emerald-700">
                              {s.average_score > 0 ? s.average_score.toFixed(1) : "0"}
                            </div>
                            <div className="text-[10px] text-[#667085]">Rata-rata</div>
                          </div>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              s.study_status === "Aktif Belajar"
                                ? "bg-emerald-100 text-emerald-700"
                                : s.study_status === "Perlu Bimbingan"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {s.study_status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center bg-[#F7F9FC] rounded-3xl border border-[#E7EAF0]">
                    <Users className="w-8 h-8 text-[#667085] mx-auto mb-2 opacity-50" />
                    <p className="text-xs font-semibold text-[#172033]">Belum ada data siswa di kelas ini.</p>
                  </div>
                )}
              </>
            )}

            {activeSubTab === "tugas" && (
              <>
                {classAssignments.length > 0 ? (
                  <div className="space-y-2">
                    {classAssignments.map((a) => (
                      <div
                        key={a.id}
                        className="p-3.5 rounded-2xl border border-[#E7EAF0] bg-white flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="font-bold text-[#172033] truncate">{a.title}</div>
                          <div className="text-[11px] text-[#667085] mt-0.5">
                            Mapel: {a.subject} • Guru: {a.teacher_name} • Batas: {a.due_date}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-bold text-[#1557D6]">
                            {a.submitted_count || 0}/{a.total_students || classStudents.length}
                          </span>
                          <div className="text-[10px] text-[#667085]">Terkumpul</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center bg-[#F7F9FC] rounded-3xl border border-[#E7EAF0]">
                    <FileText className="w-8 h-8 text-[#667085] mx-auto mb-2 opacity-50" />
                    <p className="text-xs font-semibold text-[#172033]">Belum ada tugas aktif untuk rombel ini.</p>
                  </div>
                )}
              </>
            )}

            {activeSubTab === "kuis" && (
              <>
                {classQuizzes.length > 0 ? (
                  <div className="space-y-2">
                    {classQuizzes.map((q) => (
                      <div
                        key={q.id}
                        className="p-3.5 rounded-2xl border border-[#E7EAF0] bg-white flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="font-bold text-[#172033] truncate">{q.title}</div>
                          <div className="text-[11px] text-[#667085] mt-0.5">
                            Mapel: {q.subject} • Durasi: {q.duration_minutes} mnt • {q.total_questions} Soal
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-bold text-amber-600">
                            {q.average_score || 0}/100
                          </span>
                          <div className="text-[10px] text-[#667085]">Rata-rata</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center bg-[#F7F9FC] rounded-3xl border border-[#E7EAF0]">
                    <HelpCircle className="w-8 h-8 text-[#667085] mx-auto mb-2 opacity-50" />
                    <p className="text-xs font-semibold text-[#172033]">Belum ada kuis atau ujian untuk rombel ini.</p>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 bg-[#F7F9FC] border-t border-[#E7EAF0] flex items-center justify-between">
            <span className="text-[11px] text-[#667085]">
              Ringkasan Pembelajaran Rombongan Belajar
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
