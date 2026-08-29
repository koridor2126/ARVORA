import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ClassStudent } from "../../types";
import {
  X,
  GraduationCap,
  Award,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Sparkles,
  User,
  Activity,
  BarChart3,
  Clock,
  Flame,
  ShieldCheck,
} from "lucide-react";

interface StudentAcademicProfileModalProps {
  student: ClassStudent | null;
  onClose: () => void;
}

export const StudentAcademicProfileModal: React.FC<StudentAcademicProfileModalProps> = ({
  student,
  onClose,
}) => {
  if (!student) return null;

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
          <div className="p-4 sm:p-5 border-b border-[#E7EAF0] bg-gradient-to-r from-blue-50/60 via-white to-purple-50/40 flex items-start justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#1557D6] text-white flex items-center justify-center font-bold text-lg shadow-sm border border-blue-400/30 shrink-0">
                {student.full_name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base sm:text-lg font-bold text-[#172033]">
                    {student.full_name}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-[#1557D6]">
                    {student.class_name}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      student.study_status === "Aktif Belajar"
                        ? "bg-emerald-100 text-emerald-700"
                        : student.study_status === "Perlu Bimbingan"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {student.study_status}
                  </span>
                </div>
                <p className="text-xs text-[#667085] mt-0.5">
                  NISN: <span className="font-semibold text-[#172033]">{student.nisn}</span> • Kode Pairing: <span className="font-mono text-purple-700 font-bold">{student.pairing_code}</span>
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-[#667085] hover:text-[#172033] hover:bg-[#E7EAF0] transition-colors"
              aria-label="Tutup Detail Siswa"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0]">
                <div className="text-[10px] font-bold text-[#667085] uppercase">Rata-rata Nilai</div>
                <div className="text-xl font-bold text-emerald-700 mt-1">
                  {student.average_score > 0 ? student.average_score.toFixed(1) : "0"}
                  <span className="text-xs font-normal text-[#667085]"> /100</span>
                </div>
              </div>

              <div className="p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0]">
                <div className="text-[10px] font-bold text-[#667085] uppercase">Progres Belajar</div>
                <div className="text-xl font-bold text-[#1557D6] mt-1">
                  {student.overall_progress || 0}%
                </div>
              </div>

              <div className="p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0]">
                <div className="text-[10px] font-bold text-[#667085] uppercase">Tingkat Kehadiran</div>
                <div className="text-xl font-bold text-purple-700 mt-1">
                  {student.attendance_rate || 0}%
                </div>
              </div>

              <div className="p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0]">
                <div className="text-[10px] font-bold text-[#667085] uppercase">XP & Streak</div>
                <div className="text-xl font-bold text-amber-600 mt-1 flex items-center gap-1">
                  <span>{student.xp || 0} XP</span>
                  <span className="text-xs text-[#667085] font-normal">({student.streak_days || 0}d)</span>
                </div>
              </div>
            </div>

            {/* Subject Performance Breakdown */}
            <div>
              <h4 className="text-xs font-bold text-[#172033] mb-2 flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-[#1557D6]" />
                <span>Capaian Mata Pelajaran</span>
              </h4>
              {student.subject_performance && student.subject_performance.length > 0 ? (
                <div className="space-y-2">
                  {student.subject_performance.map((sp) => (
                    <div
                      key={sp.subject_id}
                      className="p-3 rounded-2xl border border-[#E7EAF0] bg-white hover:bg-[#F7F9FC]/60 transition-colors flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between text-xs font-bold text-[#172033]">
                          <span>{sp.subject_name}</span>
                          <span className="text-emerald-700">{sp.score}/100</span>
                        </div>
                        <div className="w-full bg-[#E7EAF0] h-1.5 rounded-full mt-2 overflow-hidden">
                          <div
                            className="bg-[#1557D6] h-full rounded-full transition-all"
                            style={{ width: `${Math.min(100, sp.progress || sp.score || 0)}%` }}
                          />
                        </div>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md shrink-0 ${
                          sp.status === "Unggul" || sp.status === "Sangat Baik"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : sp.status === "Perlu Perhatian"
                            ? "bg-amber-50 text-amber-800 border border-amber-200"
                            : "bg-blue-50 text-[#1557D6] border border-blue-200"
                        }`}
                      >
                        {sp.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0] text-center text-xs text-[#667085]">
                  Belum ada rekap nilai mata pelajaran untuk siswa ini.
                </div>
              )}
            </div>

            {/* Topic Strengths & Needs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 bg-emerald-50/40 rounded-2xl border border-emerald-100 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Kompetensi yang Dikuasai</span>
                </div>
                {student.strong_topics && student.strong_topics.length > 0 ? (
                  <ul className="text-xs text-emerald-950 space-y-1 pl-5 list-disc">
                    {student.strong_topics.map((topic, i) => (
                      <li key={i}>{topic}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-[#667085] italic">Belum ada catatan kompetensi unggulan.</p>
                )}
              </div>

              <div className="p-3.5 bg-amber-50/40 rounded-2xl border border-amber-100 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Topik Perlu Pendampingan</span>
                </div>
                {student.weak_topics && student.weak_topics.length > 0 ? (
                  <ul className="text-xs text-amber-950 space-y-1 pl-5 list-disc">
                    {student.weak_topics.map((item, i) => (
                      <li key={i}>
                        <span className="font-semibold">{item.subject}:</span> {item.topic}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-[#667085] italic">Tidak ada materi yang tertinggal.</p>
                )}
              </div>
            </div>

            {/* Parent Connection & Teacher Note */}
            <div className="p-3.5 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#172033]">Status Kemitraan Orang Tua</span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    student.parent_linked
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {student.parent_linked ? "Terhubung" : "Belum Terhubung"}
                </span>
              </div>
              {student.parent_name && (
                <p className="text-xs text-[#667085]">
                  Wali Terdaftar: <strong className="text-[#172033]">{student.parent_name}</strong>
                  {student.parent_phone ? ` (${student.parent_phone})` : ""}
                </p>
              )}
              {student.teacher_notes && (
                <div className="pt-2 border-t border-[#E7EAF0] text-xs text-[#667085]">
                  <span className="font-semibold text-[#172033]">Catatan Wali Kelas: </span>
                  {student.teacher_notes}
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 bg-[#F7F9FC] border-t border-[#E7EAF0] flex items-center justify-between">
            <span className="text-[11px] text-[#667085]">
              Mode Monitoring Pimpinan Sekolah (Read-Only)
            </span>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#172033] text-white text-xs font-bold hover:bg-[#24314A] transition-colors"
            >
              Tutup Profil
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
