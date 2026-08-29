import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Users,
  TrendingUp,
  Clock,
  Flame,
  Award,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Sparkles,
  ChevronRight,
  BookOpen,
  ShieldCheck,
  Star,
  Plus,
  Bell,
  FileText,
  Download,
  Share2,
} from "lucide-react";
import { PairChildModal } from "../common/PairChildModal";
import { StudentGirl3DAvatar } from "../student/StudentVisuals";

export const ParentDashboard: React.FC = () => {
  const {
    currentUser,
    students,
    parentLinks,
    selectedChildId,
    setSelectedChildId,
    setActiveStudentDetail,
    announcements,
    activeTab,
    setActiveTab,
    showToast,
  } = useApp();

  const [isPairModalOpen, setIsPairModalOpen] = useState<boolean>(false);
  const [internalTab, setInternalTab] = useState<"ikhtisar" | "akademik" | "aktivitas" | "pengumuman">("ikhtisar");

  // Determine active tab considering sidebar nav
  const activeParentTab = 
    activeTab === "akademik_anak" ? "akademik" :
    activeTab === "aktivitas_anak" ? "aktivitas" :
    internalTab;

  // Find linked children
  const linkedStudents = students.filter((s) =>
    parentLinks.some((link) => link.student_id === s.student_id)
  );

  // Fallback to first student if none linked
  const activeStudent =
    linkedStudents.find((s) => s.student_id === selectedChildId) ||
    linkedStudents[0] ||
    students[0];

  // Announcements targeted for parents or all
  const parentAnnouncements = announcements.filter(
    (a) => a.target_audience === "all" || a.target_audience === "parents"
  );

  return (
    <div className="space-y-5 pb-20 md:pb-8 select-none">
      <PairChildModal
        isOpen={isPairModalOpen}
        onClose={() => setIsPairModalOpen(false)}
      />

      {/* 1. TOP BAR: PARENT IDENTITY & CHILD SELECTOR */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1557D6] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                Portal Orang Tua & Wali Siswa
              </span>
              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                Terverifikasi
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-display text-[#172033] mt-1.5">
              Selamat datang, {currentUser.full_name}
            </h1>
            <p className="text-xs text-[#667085] mt-0.5">
              Pantau perkembangan dan capaian belajar anak secara transparan dan positif.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setIsPairModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#1557D6] text-xs font-bold border border-blue-200 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Hubungkan Anak Baru</span>
            </button>
            <button
              onClick={() => showToast("Laporan berkala rapor ananda berhasil diekspor (PDF)")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#172033] hover:bg-[#25324D] text-white text-xs font-bold shadow-2xs transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh Rapor PDF</span>
            </button>
          </div>
        </div>

        {/* CHILD SELECTOR TABS IF MULTIPLE */}
        <div className="mt-5 pt-4 border-t border-[#E7EAF0]">
          <div className="text-[11px] font-bold text-[#667085] uppercase tracking-wider mb-2">
            Pilih Anak yang Dipantau:
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {linkedStudents.map((child) => {
              const isSelected = child.student_id === activeStudent?.student_id;
              return (
                <button
                  key={child.id}
                  onClick={() => setSelectedChildId(child.student_id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-blue-50/90 text-[#1557D6] border-[#1557D6] ring-2 ring-[#1557D6]/20 shadow-xs"
                      : "bg-[#F7F9FC] text-[#667085] border-[#E7EAF0] hover:bg-white hover:text-[#172033]"
                  }`}
                >
                  <img
                    src={child.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                    alt={child.full_name}
                    className="w-6 h-6 rounded-full object-cover border border-[#1557D6]/30"
                  />
                  <span>{child.full_name}</span>
                  <span className="text-[10px] font-normal opacity-80">({child.class_name})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. ACTIVE CHILD CARD & STATS */}
      {activeStudent ? (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#1557D6]/20 bg-blue-50 shrink-0 flex items-center justify-center shadow-xs">
                <StudentGirl3DAvatar className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    Level {Math.floor(activeStudent.xp / 300) + 1} • {activeStudent.xp} XP
                  </span>
                  <span className="text-[10px] font-bold text-[#1557D6] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    NISN: {activeStudent.nisn}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold font-display text-[#172033] mt-1">
                  Progress Belajar: {activeStudent.full_name}
                </h2>
                <p className="text-xs text-[#667085]">
                  {activeStudent.class_name}
                </p>
              </div>
            </div>

            <button
              onClick={() => setActiveStudentDetail(activeStudent)}
              className="px-4 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer flex items-center gap-1.5 self-start sm:self-center"
            >
              <span>Buka Profil Lengkap</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4 SUMMARY STATS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
                <span>Konsistensi Belajar</span>
                <Flame className="w-4 h-4 text-orange-500" />
              </div>
              <div className="text-xl font-bold font-display text-[#172033] mt-1">
                {activeStudent.streak_days} Hari <span className="text-xs text-emerald-600 font-bold">Rutin 🔥</span>
              </div>
              <div className="text-[10px] text-[#667085] mt-0.5">Disiplin belajar sangat baik</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
                <span>Durasi Hari Ini</span>
                <Clock className="w-4 h-4 text-[#1557D6]" />
              </div>
              <div className="text-xl font-bold font-display text-[#172033] mt-1">
                {activeStudent.study_minutes_today} Menit <span className="text-xs font-normal text-[#667085]">/ 60 mnt</span>
              </div>
              <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Waktu belajar tercatat</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
                <span>Rata-rata Nilai</span>
                <Award className="w-4 h-4 text-purple-600" />
              </div>
              <div className="text-xl font-bold font-display text-[#172033] mt-1">
                {activeStudent.average_score} <span className="text-xs font-bold text-emerald-600">/ 100</span>
              </div>
              <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Capaian akademik</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
                <span>Kehadiran & Status</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-xl font-bold font-display text-emerald-700 mt-1">
                {activeStudent.attendance_rate}%
              </div>
              <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Status: {activeStudent.study_status}</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-3xl border border-[#E7EAF0] shadow-xs text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#1557D6] flex items-center justify-center mx-auto border border-blue-200">
            <Users className="w-8 h-8" />
          </div>
          <div className="max-w-md mx-auto">
            <h3 className="text-base font-bold text-[#172033]">Belum Ada Akun Anak Terhubung</h3>
            <p className="text-xs text-[#667085] mt-1">
              Hubungkan akun anak menggunakan kode pairing dari profil siswa untuk memantau kehadiran, nilai tugas, dan keaktifan belajar secara langsung.
            </p>
          </div>
          <button
            onClick={() => setIsPairModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Hubungkan Akun Anak</span>
          </button>
        </div>
      )}

      {/* 3. SUB-TABS NAVIGATION */}
      <div className="bg-white p-1.5 rounded-2xl border border-[#E7EAF0] flex overflow-x-auto no-scrollbar shadow-2xs">
        {[
          { id: "ikhtisar", label: "Ringkasan Mapel & Insight" },
          { id: "akademik", label: "Nilai, Tugas & Ujian" },
          { id: "aktivitas", label: "Log Aktivitas Harian" },
          { id: "pengumuman", label: `Pengumuman Sekolah (${parentAnnouncements.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setInternalTab(tab.id as any);
              if (activeTab !== "beranda") {
                setActiveTab("beranda");
              }
            }}
            className={`px-4 py-2 text-xs font-bold rounded-xl shrink-0 transition-all cursor-pointer ${
              activeParentTab === tab.id
                ? "bg-[#1557D6] text-white shadow-2xs"
                : "text-[#667085] hover:text-[#172033]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 4. TAB CONTENTS */}
      {activeParentTab === "ikhtisar" && activeStudent && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Progress per Mata Pelajaran */}
          <div className="lg:col-span-2 bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#1557D6]" />
                Progress Belajar per Mata Pelajaran
              </h3>
              <span className="text-[11px] text-[#667085]">Kurikulum Merdeka</span>
            </div>

            <div className="space-y-3.5">
              {activeStudent.subject_performance.map((sub, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#172033]">{sub.subject_name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#1557D6]">{sub.progress}%</span>
                      <span className="text-[10px] font-semibold text-[#667085]">
                        (Nilai: <strong className="text-[#172033]">{sub.score}</strong>)
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-[#E7EAF0] h-2.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        sub.progress >= 75
                          ? "bg-emerald-500"
                          : sub.progress >= 60
                          ? "bg-[#1557D6]"
                          : "bg-amber-500"
                      }`}
                      style={{ width: `${sub.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* POSITIVE & NON-JUDGMENTAL INSIGHTS */}
            <div className="mt-4 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Insight Edukatif ARVORA untuk Orang Tua</span>
              </div>
              <ul className="text-xs text-emerald-800 space-y-1.5 list-disc list-inside leading-relaxed">
                <li>
                  <strong>Progress belajar {activeStudent.full_name.split(" ")[0]} sangat konsisten</strong> dengan pemahaman konsep yang baik.
                </li>
                <li>
                  Tingkat kehadiran dan penyelesaian tugas mencapai 100% tepat waktu.
                </li>
                <li>
                  Disarankan memberikan apresiasi positif atas kedisiplinan belajar mandirinya di rumah.
                </li>
              </ul>
            </div>
          </div>

          {/* Area Kuat vs Perlu Perhatian */}
          <div className="space-y-4">
            {/* Topik Kuat */}
            <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-3">
              <h4 className="text-xs font-bold text-[#172033] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Mata Pelajaran yang Sangat Kuat
              </h4>
              <div className="space-y-2">
                {activeStudent.strong_topics.map((top, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-emerald-50/50 border border-emerald-100 text-xs font-medium text-emerald-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>{top}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Area Bimbingan */}
            <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-3">
              <h4 className="text-xs font-bold text-[#172033] flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                Area Pendampingan Positif
              </h4>
              <div className="space-y-2.5">
                {activeStudent.weak_topics.length > 0 ? (
                  activeStudent.weak_topics.map((wk, i) => (
                    <div key={i} className="p-3 rounded-xl bg-amber-50/50 border border-amber-100 text-xs">
                      <div className="font-bold text-amber-950">{wk.subject}: {wk.topic}</div>
                      <p className="text-[11px] text-[#667085] mt-1">{wk.recommendation}</p>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-[#667085] py-2">
                    Semua topik pelajaran berjalan lancar tanpa hambatan signifikan.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeParentTab === "akademik" && activeStudent && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Award className="w-4 h-4 text-purple-600" />
              Rekap Hasil Latihan, Kuis & Ujian Terkini
            </h3>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              Rata-rata: {activeStudent.average_score}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <div className="text-[11px] text-[#667085] font-semibold">Tugas Mandiri Selesai</div>
              <div className="text-2xl font-bold font-display text-[#172033] mt-1">
                {activeStudent.tasks_completed_count} <span className="text-xs font-normal text-[#667085]">Tugas</span>
              </div>
              <div className="text-[10px] text-emerald-600 font-semibold mt-1">100% tepat waktu</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <div className="text-[11px] text-[#667085] font-semibold">Kuis Kilat Diselesaikan</div>
              <div className="text-2xl font-bold font-display text-[#172033] mt-1">
                {activeStudent.quizzes_completed_count} <span className="text-xs font-normal text-[#667085]">Kuis</span>
              </div>
              <div className="text-[10px] text-[#1557D6] font-semibold mt-1">Rata-rata skor 89.2</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <div className="text-[11px] text-[#667085] font-semibold">Simulasi Ujian Semester</div>
              <div className="text-2xl font-bold font-display text-[#172033] mt-1">
                {activeStudent.exams_completed_count} <span className="text-xs font-normal text-[#667085]">Ujian</span>
              </div>
              <div className="text-[10px] text-purple-600 font-semibold mt-1">Status: Siap Ujian STS</div>
            </div>
          </div>

          {/* List Nilai Terperinci */}
          <div className="mt-4 space-y-2">
            {[
              { item: "Latihan Harian: Pemahaman Konsep & Teorema", mapel: "Matematika", score: 90, date: "Kemarin, 14:00", note: "Tuntas & Memuaskan" },
              { item: "Latihan Mandiri: Analisis Struktur Teks", mapel: "Bahasa Indonesia", score: 92, date: "2 hari lalu", note: "Sangat Baik" },
              { item: "Kuis Eksperimen Mandiri: Sistem Organ Tubuh", mapel: "IPA", score: 88, date: "3 hari lalu", note: "Baik" },
            ].map((ev, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-[#172033]">{ev.item}</div>
                  <div className="text-[11px] text-[#667085]">
                    {ev.mapel} • Dikerjakan: {ev.date}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                    Nilai: {ev.score}
                  </span>
                  <span className="text-[10px] text-[#667085]">{ev.note}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeParentTab === "aktivitas" && activeStudent && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#1557D6]" />
            Catatan Aktivitas Belajar Harian
          </h3>

          <div className="space-y-3">
            {[
              { title: "Selesai Membaca Modul Interaktif", desc: "Mempelajari bab relasi fungsi selama 25 menit", time: "Hari ini, 15:10", type: "modul" },
              { title: "Konsultasi Tanya Jawab dengan Mentor AI", desc: "Mendiskusikan cara penyelesaian soal gradien", time: "Hari ini, 15:45", type: "ai" },
              { title: "Menyelesaikan Tugas Harian Tepat Waktu", desc: "Mengunggah jawaban tugas matematika bab 3", time: "Hari ini, 16:30", type: "tugas" },
            ].map((act, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#1557D6] flex items-center justify-center shrink-0 border border-blue-200 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-[#172033]">{act.title}</h4>
                    <span className="text-[10px] text-[#667085]">{act.time}</span>
                  </div>
                  <p className="text-[11px] text-[#667085] mt-0.5">{act.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeParentTab === "pengumuman" && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#1557D6]" />
            Pengumuman & Surat Resmi Sekolah
          </h3>

          <div className="space-y-3">
            {parentAnnouncements.map((anc) => (
              <div key={anc.id} className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#1557D6] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    {anc.badge_label}
                  </span>
                  <span className="text-[10px] text-[#667085]">{anc.created_at}</span>
                </div>
                <h4 className="text-xs font-bold text-[#172033]">{anc.title}</h4>
                <p className="text-xs text-[#667085] leading-relaxed">{anc.content}</p>
                <div className="pt-2 border-t border-[#E7EAF0] text-[10px] text-[#667085]">
                  Diterbitkan oleh: <strong className="text-[#172033]">{anc.author_name}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
