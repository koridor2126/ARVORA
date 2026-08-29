import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../../context/AppContext";
import {
  X,
  Award,
  Flame,
  Clock,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  TrendingUp,
  Star,
  FileCheck,
  ShieldCheck,
  Send,
  HelpCircle,
} from "lucide-react";

export const StudentProfileDetailModal: React.FC = () => {
  const {
    activeStudentDetail,
    setActiveStudentDetail,
    currentRole,
    updateStudentInClass,
    showToast,
  } = useApp();

  const [teacherNoteInput, setTeacherNoteInput] = useState<string>("");
  const [isEditingNote, setIsEditingNote] = useState<boolean>(false);

  if (!activeStudentDetail) return null;

  const s = activeStudentDetail;

  const handleSaveNote = () => {
    if (!teacherNoteInput.trim()) return;
    updateStudentInClass(s.id, { teacher_notes: teacherNoteInput.trim() });
    setIsEditingNote(false);
    showToast("Catatan & umpan balik guru berhasil disimpan.");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#172033]/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="bg-white w-full max-w-2xl rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-[#E7EAF0] bg-[#F7F9FC] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={s.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                  alt={s.full_name}
                  className="w-12 h-12 rounded-2xl object-cover border-2 border-[#1557D6]/20 shadow-xs"
                />
                <span
                  className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white ${
                    s.study_status === "Aktif Belajar"
                      ? "bg-emerald-500"
                      : s.study_status === "Perlu Bimbingan"
                      ? "bg-amber-500"
                      : "bg-blue-500"
                  }`}
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base sm:text-lg font-bold font-display text-[#172033]">
                    {s.full_name}
                  </h2>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#1557D6]/10 text-[#1557D6] border border-[#1557D6]/20">
                    {s.class_name}
                  </span>
                </div>
                <p className="text-xs text-[#667085]">
                  NISN: {s.nisn} • Kode Pairing: <span className="font-mono font-bold text-[#172033] bg-white px-1.5 py-0.5 rounded border border-[#E7EAF0]">{s.pairing_code}</span>
                </p>
              </div>
            </div>

            <button
              onClick={() => setActiveStudentDetail(null)}
              className="p-2 rounded-xl text-[#667085] hover:bg-[#E7EAF0] hover:text-[#172033] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
            {/* 4 Core Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
              <div className="p-3 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
                <div className="flex items-center justify-between text-[#667085] mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Progress Total</span>
                  <TrendingUp className="w-3.5 h-3.5 text-[#1557D6]" />
                </div>
                <div className="text-lg font-bold font-display text-[#172033]">
                  {s.overall_progress}%
                </div>
                <div className="w-full bg-[#E7EAF0] h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="bg-[#1557D6] h-full rounded-full"
                    style={{ width: `${s.overall_progress}%` }}
                  />
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
                <div className="flex items-center justify-between text-[#667085] mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Rata-rata Nilai</span>
                  <Award className="w-3.5 h-3.5 text-purple-600" />
                </div>
                <div className="text-lg font-bold font-display text-[#172033]">
                  {s.average_score}
                </div>
                <span className="text-[10px] font-bold text-emerald-600">Predikat Sangat Baik</span>
              </div>

              <div className="p-3 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
                <div className="flex items-center justify-between text-[#667085] mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Streak Belajar</span>
                  <Flame className="w-3.5 h-3.5 text-orange-500" />
                </div>
                <div className="text-lg font-bold font-display text-[#172033]">
                  {s.streak_days} Hari
                </div>
                <span className="text-[10px] font-semibold text-[#667085]">🔥 Rutin Aktif</span>
              </div>

              <div className="p-3 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
                <div className="flex items-center justify-between text-[#667085] mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Total XP</span>
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                </div>
                <div className="text-lg font-bold font-display text-amber-700">
                  {s.xp} XP
                </div>
                <span className="text-[10px] font-semibold text-[#667085]">Level {Math.floor(s.xp / 300) + 1}</span>
              </div>
            </div>

            {/* Rekap Aktivitas Belajar */}
            <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-blue-900 font-semibold">
                <Clock className="w-4 h-4 text-[#1557D6]" />
                <span>Waktu Belajar Hari Ini: <strong className="text-[#172033]">{s.study_minutes_today} Menit</strong></span>
              </div>
              <div className="flex items-center gap-3 text-[#667085] text-[11px] font-medium">
                <span>✓ {s.tasks_completed_count} Tugas Selesai</span>
                <span>✓ {s.quizzes_completed_count} Kuis</span>
                <span>✓ {s.exams_completed_count} Ujian</span>
              </div>
            </div>

            {/* Capaian per Mata Pelajaran */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-[#172033] flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#1557D6]" />
                  Progress & Nilai per Mata Pelajaran
                </span>
                <span className="text-[10px] text-[#667085] font-normal">Kurikulum Merdeka</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(s.subject_performance || []).length > 0 ? (
                  (s.subject_performance || []).map((sub, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-[#172033]">{sub.subject_name}</span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            sub.status === "Unggul"
                              ? "bg-purple-100 text-purple-700"
                              : sub.status === "Sangat Baik"
                              ? "bg-blue-100 text-blue-700"
                              : sub.status === "Baik"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {sub.status}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[#667085]">Progress Modul:</span>
                          <span className="font-bold text-[#172033]">{sub.progress}%</span>
                        </div>
                        <div className="w-full bg-[#E7EAF0] h-1.5 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#1557D6]"
                            style={{ width: `${sub.progress}%` }}
                          />
                        </div>
                      </div>

                      <div className="mt-2 pt-2 border-t border-[#E7EAF0] flex items-center justify-between text-[11px]">
                        <span className="text-[#667085]">Nilai Rata-rata:</span>
                        <span className="font-extrabold text-[#172033]">{sub.score} / 100</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-[#667085] col-span-2 p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0]">
                    Data performa mata pelajaran akan diperbarui seiring siswa menyelesaikan tugas & modul.
                  </p>
                )}
              </div>
            </div>

            {/* Topik Kuat vs Topik Perlu Penguatan (Insight Positif & Tidak Menghakimi) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Topik Kuat */}
              <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Mata Pelajaran & Topik Kuat</span>
                </div>
                <div className="space-y-1.5">
                  {(s.strong_topics || []).length > 0 ? (
                    (s.strong_topics || []).map((t, idx) => (
                      <div key={idx} className="text-xs text-emerald-800 flex items-start gap-1.5">
                        <span className="text-emerald-500 font-bold">•</span>
                        <span>{t}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-emerald-700 italic">Penguatan konsep merata pada seluruh materi dasar.</p>
                  )}
                </div>
              </div>

              {/* Topik Butuh Perhatian */}
              <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Area yang Membutuhkan Perhatian</span>
                </div>
                {(s.weak_topics || []).length > 0 ? (
                  <div className="space-y-2">
                    {(s.weak_topics || []).map((w, idx) => (
                      <div key={idx} className="text-xs">
                        <div className="font-bold text-[#172033]">{w.subject}: {w.topic}</div>
                        <p className="text-[11px] text-[#667085] mt-0.5 leading-relaxed">{w.recommendation}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#667085]">
                    Seluruh capaian materi berada pada standar yang sangat baik.
                  </p>
                )}
              </div>
            </div>

            {/* Umpan Balik Guru & Wali Kelas */}
            <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#172033] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#1557D6]" />
                  Catatan & Umpan Balik Guru
                </span>
                {currentRole === "guru" && !isEditingNote && (
                  <button
                    onClick={() => {
                      setTeacherNoteInput(s.teacher_notes || "");
                      setIsEditingNote(true);
                    }}
                    className="text-xs font-bold text-[#1557D6] hover:underline"
                  >
                    Edit Catatan
                  </button>
                )}
              </div>

              {isEditingNote ? (
                <div className="space-y-2">
                  <textarea
                    value={teacherNoteInput}
                    onChange={(e) => setTeacherNoteInput(e.target.value)}
                    rows={3}
                    placeholder="Tuliskan catatan perkembangan belajar siswa untuk dibaca orang tua..."
                    className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs focus:outline-hidden focus:ring-2 focus:ring-[#1557D6]/30 bg-white"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setIsEditingNote(false)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#667085] hover:bg-[#E7EAF0]"
                    >
                      Batal
                    </button>
                    <button
                      onClick={handleSaveNote}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#1557D6] text-white hover:bg-[#1244A8]"
                    >
                      Simpan Catatan
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-[#667085] italic leading-relaxed bg-white p-3 rounded-xl border border-[#E7EAF0]">
                  "{s.teacher_notes || "Belum ada catatan khusus dari guru untuk siswa ini."}"
                </p>
              )}
            </div>

            {/* Status Hubungan Orang Tua */}
            <div className="p-3.5 rounded-2xl bg-white border border-[#E7EAF0] flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#1557D6]" />
                <div>
                  <span className="font-bold text-[#172033]">Status Akun Orang Tua: </span>
                  <span className={s.parent_linked ? "text-emerald-700 font-semibold" : "text-amber-700 font-semibold"}>
                    {s.parent_linked ? `Terhubung (${s.parent_name})` : "Belum Terhubung"}
                  </span>
                </div>
              </div>
              <button
                onClick={() => showToast(`Kode pairing siswa: ${s.pairing_code} disalin ke clipboard`)}
                className="px-2.5 py-1 rounded-lg bg-[#F7F9FC] hover:bg-blue-50 text-[11px] font-bold text-[#1557D6] border border-[#E7EAF0]"
              >
                Salin Kode
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-[#E7EAF0] bg-[#F7F9FC] flex items-center justify-between">
            <span className="text-[11px] text-[#667085]">
              Data sinkron otomatis dengan portal sekolah & orang tua.
            </span>
            <button
              onClick={() => setActiveStudentDetail(null)}
              className="px-4 py-2 rounded-xl bg-[#172033] hover:bg-[#25324D] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Tutup Profil
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
