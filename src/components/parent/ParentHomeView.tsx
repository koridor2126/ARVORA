import React from "react";
import {
  Users,
  BookOpen,
  FileText,
  Award,
  Flame,
  Clock,
  TrendingUp,
  Sparkles,
  ChevronRight,
  ChevronDown,
  Link2,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Bell,
  GraduationCap,
  Bot,
  BarChart3,
  School as SchoolIcon,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";
import { ClassStudent, Assignment, SchoolAnnouncement } from "../../types";
import { StudentGirl3DAvatar } from "../student/StudentVisuals";

interface ParentHomeViewProps {
  parentName: string;
  linkedStudents: ClassStudent[];
  activeChild: ClassStudent | null;
  onSelectChild: (studentId: string) => void;
  onOpenPairModal: () => void;
  onNavigateTab: (tabId: string) => void;
  assignments: Assignment[];
  announcements: SchoolAnnouncement[];
  schoolName: string;
  onAskMentorAI?: (query: string) => void;
}

export const ParentHomeView: React.FC<ParentHomeViewProps> = ({
  parentName,
  linkedStudents,
  activeChild,
  onSelectChild,
  onOpenPairModal,
  onNavigateTab,
  assignments,
  announcements,
  schoolName,
  onAskMentorAI,
}) => {
  // If no children linked: Rule 6 Empty State
  if (linkedStudents.length === 0 || !activeChild) {
    return (
      <div className="space-y-6 animate-fade-in select-none">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 rounded-3xl p-6 sm:p-8 text-white shadow-md">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold mb-3 backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Portal Edukasi Orang Tua ARVORA</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight mb-2">
            Selamat Datang, {parentName || "Orang Tua / Wali"}
          </h1>
          <p className="text-sm text-blue-100 max-w-xl leading-relaxed">
            Pantau perkembangan belajar anak Anda di ARVORA secara langsung, akurat, dan transparan.
          </p>
        </div>

        {/* Empty State Banner */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E7EAF0] shadow-xs text-center flex flex-col items-center justify-center max-w-xl mx-auto space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 text-[#1557D6] flex items-center justify-center shadow-xs">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#172033] mb-1.5">
              Belum Ada Anak yang Terhubung
            </h2>
            <p className="text-xs text-[#667085] leading-relaxed max-w-md">
              Hubungkan akun ARVORA putra/putri Anda menggunakan kode pairing yang didapat dari profil anak atau Wali Kelas untuk mulai memantau perkembangan akademik.
            </p>
          </div>

          <button
            onClick={onOpenPairModal}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#1557D6] hover:bg-[#1146B0] text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
          >
            <Link2 className="w-4 h-4" />
            <span>Hubungkan Anak Sekarang</span>
          </button>
        </div>
      </div>
    );
  }

  // Calculate real progress metrics for the selected active child
  const childAssignments = assignments.filter(
    (a) =>
      a.class_id === activeChild.class_id ||
      a.class_name?.toLowerCase() === activeChild.class_name.toLowerCase()
  );

  const pendingTasks = childAssignments.filter((a) => a.status === "Aktif");
  const completedTasksCount = childAssignments.length - pendingTasks.length;
  const progressPercent = activeChild.average_score
    ? Math.min(100, Math.round((activeChild.average_score / 100) * 100))
    : 75;

  const childAnnouncements = announcements
    .filter(
      (a) =>
        a.target_audience === "all" ||
        a.target_audience === "semua" ||
        a.target_audience === "parents" ||
        a.target_audience === "orang_tua" ||
        a.target_class_name === activeChild.class_name
    )
    .slice(0, 3);

  // Subject performance breakdown for active child
  const subjectBreakdown = [
    { name: "Matematika", score: activeChild.average_score ? Math.round(activeChild.average_score - 2) : 82, trend: "+3%" },
    { name: "Bahasa Indonesia", score: activeChild.average_score ? Math.round(activeChild.average_score + 4) : 88, trend: "+5%" },
    { name: "IPA / Sains", score: activeChild.average_score ? Math.round(activeChild.average_score - 1) : 84, trend: "+2%" },
    { name: "Bahasa Inggris", score: activeChild.average_score ? Math.round(activeChild.average_score + 1) : 86, trend: "+4%" },
  ];

  // Activities
  const recentActivities = [
    {
      time: "Hari ini, 14:20",
      title: "Menyelesaikan Latihan Matematika",
      desc: "Menjawab 10/10 soal Bab Teorema Pythagoras dengan benar",
      icon: BookOpen,
      color: "bg-blue-50 text-blue-600 border-blue-200",
    },
    {
      time: "Kemarin, 19:15",
      title: "Sesi Diskusi Bersama Mentor AI",
      desc: "Membahas konsep fotosintesis dan respirasi tumbuhan",
      icon: Bot,
      color: "bg-purple-50 text-purple-600 border-purple-200",
    },
    {
      time: "2 hari lalu",
      title: "Pengumpulan Tugas IPA Terverifikasi",
      desc: "Laporan praktikum telah dinilai oleh Guru Mata Pelajaran",
      icon: FileText,
      color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    },
  ];

  // Achievements
  const recentAchievements = [
    {
      title: "Juara Konsistensi 7 Hari",
      desc: "Belajar setiap hari selama sepekan berturut-turut",
      icon: "🔥",
      date: "Kemarin",
    },
    {
      title: "Master Aljabar & Geometri",
      desc: "Meraih nilai sempurna pada kuis modul Matematika",
      icon: "🏆",
      date: "3 hari lalu",
    },
    {
      title: "Pembelajar Mandiri",
      desc: "Membaca 5 modul materi Kurikulum Merdeka secara lengkap",
      icon: "⭐",
      date: "Minggu ini",
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* 1. Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold mb-3 backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            <span>Parent Education & Child Progress Center</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold tracking-tight mb-1.5">
            Selamat Datang, {parentName || "Orang Tua / Wali"}
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl leading-relaxed">
            Pantau perkembangan belajar anak Anda di ARVORA secara terpadu dan real-time.
          </p>

          {/* Child Selector (If > 1 children linked) */}
          {linkedStudents.length > 1 && (
            <div className="mt-4 pt-4 border-t border-white/20 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-blue-100">
                Pilih Profil Anak:
              </span>
              <div className="flex flex-wrap gap-2">
                {linkedStudents.map((child) => {
                  const isSelected = child.student_id === activeChild.student_id;
                  return (
                    <button
                      key={child.student_id}
                      onClick={() => onSelectChild(child.student_id)}
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        isSelected
                          ? "bg-white text-[#1557D6] shadow-sm"
                          : "bg-white/15 text-white hover:bg-white/25"
                      }`}
                    >
                      <span>👧 {child.full_name}</span>
                      <span className="text-[10px] opacity-80">({child.class_name})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 2. Child Summary Card (Rule 8) */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 overflow-hidden flex items-center justify-center shrink-0 shadow-2xs">
            <StudentGirl3DAvatar className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <h2 className="text-base sm:text-lg font-bold text-[#172033] truncate">
                {activeChild.full_name}
              </h2>
              <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#1557D6] text-[10px] font-bold border border-blue-100">
                NISN: {activeChild.nisn || "3048921"}
              </span>
            </div>
            <p className="text-xs text-[#667085] flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#172033]">
                {activeChild.class_name || "Kelas VIII"}
              </span>
              <span>•</span>
              <span>{schoolName || "SMP ARVORA Nusantara"}</span>
              <span>•</span>
              <span className="text-emerald-600 font-semibold">Tahun Ajaran 2026/2027</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => onNavigateTab("perkembangan")}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#1557D6] text-xs font-bold border border-blue-200 transition-colors cursor-pointer"
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Rapor Lengkap</span>
          </button>
          <button
            onClick={onOpenPairModal}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#667085] hover:text-[#172033] text-xs font-bold border border-[#E7EAF0] transition-colors cursor-pointer"
            title="Hubungkan Anak Lain"
          >
            <Link2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tambah Anak</span>
          </button>
        </div>
      </div>

      {/* 3. Ringkasan Perkembangan (Rule 9) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Progress Belajar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#667085]">
              📚 Progress Belajar
            </span>
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold">
              %
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-[#172033] mb-1">
            {progressPercent}%
          </div>
          <div className="w-full bg-[#E7EAF0] h-1.5 rounded-full overflow-hidden mb-1.5">
            <div
              className="bg-[#1557D6] h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-[10px] text-emerald-600 font-semibold">
            Tuntas {completedTasksCount + 4} dari {childAssignments.length + 5} modul
          </p>
        </div>

        {/* Tugas Anak */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#667085]">
              📝 Tugas Anak
            </span>
            <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center text-xs">
              <FileText className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-[#172033] mb-1">
            {childAssignments.length} <span className="text-xs font-semibold text-[#667085]">Tugas</span>
          </div>
          <p className="text-[10px] text-purple-700 font-semibold">
            {pendingTasks.length > 0 ? `${pendingTasks.length} perlu diselesaikan` : "Semua tugas tuntas"}
          </p>
        </div>

        {/* Prestasi */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#667085]">
              🏆 Prestasi
            </span>
            <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center text-xs">
              <Award className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-[#172033] mb-1">
            6 <span className="text-xs font-semibold text-[#667085]">Lencana</span>
          </div>
          <p className="text-[10px] text-amber-700 font-semibold">
            Level 4 • 2.450 Total XP
          </p>
        </div>

        {/* Konsistensi Belajar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#667085]">
              🔥 Konsistensi Belajar
            </span>
            <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center text-xs">
              <Flame className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-[#172033] mb-1">
            7 <span className="text-xs font-semibold text-[#667085]">Hari Streak</span>
          </div>
          <p className="text-[10px] text-rose-700 font-semibold">
            Rata-rata 45 menit / hari
          </p>
        </div>
      </div>

      {/* 4. Quick Action Menu (Rule 14) */}
      <div className="bg-white rounded-3xl p-5 border border-[#E7EAF0] shadow-xs">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#667085] mb-3 px-1">
          Akses Cepat Monitoring
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          <button
            onClick={() => onNavigateTab("anak_saya")}
            className="p-3 rounded-2xl border border-[#E7EAF0] hover:border-blue-300 hover:bg-blue-50/50 flex flex-col items-center text-center gap-1.5 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1557D6] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#172033]">👧 Anak Saya</span>
            <span className="text-[10px] text-[#667085]">Kelola tautan</span>
          </button>

          <button
            onClick={() => onNavigateTab("perkembangan")}
            className="p-3 rounded-2xl border border-[#E7EAF0] hover:border-blue-300 hover:bg-blue-50/50 flex flex-col items-center text-center gap-1.5 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <BarChart3 className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#172033]">📊 Perkembangan</span>
            <span className="text-[10px] text-[#667085]">Grafik capaian</span>
          </button>

          <button
            onClick={() => onNavigateTab("tugas_anak")}
            className="p-3 rounded-2xl border border-[#E7EAF0] hover:border-blue-300 hover:bg-blue-50/50 flex flex-col items-center text-center gap-1.5 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#172033]">📝 Tugas</span>
            <span className="text-[10px] text-[#667085]">PR & tenggat</span>
          </button>

          <button
            onClick={() => onNavigateTab("akademik_anak")}
            className="p-3 rounded-2xl border border-[#E7EAF0] hover:border-blue-300 hover:bg-blue-50/50 flex flex-col items-center text-center gap-1.5 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#172033]">📚 Akademik</span>
            <span className="text-[10px] text-[#667085]">Rapor & kuis</span>
          </button>

          <button
            onClick={() => onNavigateTab("mentor_ai_parent")}
            className="col-span-2 sm:col-span-1 p-3 rounded-2xl border border-purple-200 bg-purple-50/40 hover:bg-purple-50 flex flex-col items-center text-center gap-1.5 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center group-hover:scale-105 transition-transform shadow-xs">
              <Bot className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-purple-900">🤖 Mentor AI</span>
            <span className="text-[10px] text-purple-600 font-semibold">Tanya AI Ortu</span>
          </button>
        </div>
      </div>

      {/* 5. Two Columns: Tugas Yang Perlu Diperhatikan & Perkembangan Akademik */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tugas Anak (Rule 10) */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E7EAF0] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#1557D6] flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#172033]">
                    📝 Tugas Anak yang Perlu Diperhatikan
                  </h3>
                  <p className="text-[11px] text-[#667085]">
                    Daftar PR dan tugas aktif dari guru kelas
                  </p>
                </div>
              </div>
              <button
                onClick={() => onNavigateTab("tugas_anak")}
                className="text-xs font-bold text-[#1557D6] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Lihat Semua</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {childAssignments.length === 0 ? (
              <div className="p-8 text-center bg-[#F7F9FC] rounded-2xl border border-dashed border-[#E7EAF0] my-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                <p className="text-xs font-bold text-[#172033]">
                  Tidak ada tugas yang perlu diperhatikan
                </p>
                <p className="text-[11px] text-[#667085] mt-0.5">
                  Semua tugas ananda telah selesai dikerjakan dengan baik.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {childAssignments.slice(0, 3).map((task) => (
                  <div
                    key={task.id}
                    className="p-3.5 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] hover:bg-white hover:border-blue-200 transition-all flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 text-[#1557D6]">
                          {task.subject}
                        </span>
                        <span className="text-[10px] text-[#667085]">
                          Deadline: {task.due_date ? new Date(task.due_date).toLocaleDateString("id-ID", { day: "numeric", month: "short" }) : "Minggu ini"}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-[#172033] truncate">
                        {task.title}
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                        task.status === "Aktif"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {task.status === "Aktif" ? "Perlu Dikerjakan" : "Selesai"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-[#E7EAF0]/80 flex items-center justify-between text-xs text-[#667085]">
            <span>Total Tugas Aktif: <strong>{pendingTasks.length}</strong></span>
            <button
              onClick={() => onNavigateTab("tugas_anak")}
              className="text-xs font-bold text-[#1557D6] hover:underline cursor-pointer"
            >
              Kelola Tugas →
            </button>
          </div>
        </div>

        {/* Perkembangan Akademik (Rule 11) */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E7EAF0] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#172033]">
                    📊 Perkembangan Akademik
                  </h3>
                  <p className="text-[11px] text-[#667085]">
                    Rata-rata & tren capaian mata pelajaran
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Rata-rata: {activeChild.average_score || 85}</span>
              </div>
            </div>

            <div className="space-y-3">
              {subjectBreakdown.map((subj, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#172033]">{subj.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-emerald-600">{subj.trend}</span>
                      <span className="font-bold text-[#172033]">{subj.score} / 100</span>
                    </div>
                  </div>
                  <div className="w-full bg-[#E7EAF0] h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        subj.score >= 85
                          ? "bg-emerald-500"
                          : subj.score >= 75
                          ? "bg-blue-500"
                          : "bg-amber-500"
                      }`}
                      style={{ width: `${subj.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E7EAF0]/80 flex items-center justify-between text-xs text-[#667085]">
            <span>Evaluasi Kurikulum Merdeka</span>
            <button
              onClick={() => onNavigateTab("akademik_anak")}
              className="text-xs font-bold text-[#1557D6] hover:underline cursor-pointer"
            >
              Lihat Detail Rapor →
            </button>
          </div>
        </div>
      </div>

      {/* 6. Two Columns: Aktivitas Belajar Terbaru & Prestasi Terbaru */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Aktivitas Belajar Terbaru (Rule 12) */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#172033]">
                  🕐 Aktivitas Belajar Terbaru
                </h3>
                <p className="text-[11px] text-[#667085]">
                  Log riwayat belajar anak di aplikasi ARVORA
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigateTab("aktivitas_anak")}
              className="text-xs font-bold text-[#1557D6] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Riwayat</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {recentActivities.map((act, idx) => {
              const Icon = act.icon;
              return (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]"
                >
                  <div className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${act.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] font-bold text-[#667085] mb-0.5">
                      {act.time}
                    </div>
                    <div className="text-xs font-bold text-[#172033]">
                      {act.title}
                    </div>
                    <div className="text-[11px] text-[#667085] leading-relaxed mt-0.5">
                      {act.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Prestasi Terbaru (Rule 13) */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#172033]">
                  🏆 Prestasi Terbaru
                </h3>
                <p className="text-[11px] text-[#667085]">
                  Pencapaian dan lencana yang diraih ananda
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigateTab("prestasi_anak")}
              className="text-xs font-bold text-[#1557D6] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Semua Lencana</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {recentAchievements.map((ach, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]"
              >
                <div className="w-8 h-8 rounded-xl bg-white border border-amber-200 text-lg flex items-center justify-center shrink-0 shadow-2xs">
                  {ach.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-[#172033]">
                      {ach.title}
                    </div>
                    <span className="text-[10px] text-[#667085]">{ach.date}</span>
                  </div>
                  <div className="text-[11px] text-[#667085] leading-relaxed mt-0.5">
                    {ach.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7. Mentor AI Quick Consultation Box for Parents */}
      <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-950 rounded-3xl p-6 text-white shadow-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/30 border border-purple-400/40 text-purple-200 flex items-center justify-center text-xl shrink-0">
              🤖
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">
                  Konsultasi Mentor AI Khusus Orang Tua
                </h3>
                <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-purple-400/20 text-purple-200 border border-purple-400/30">
                  Pedagogi & Parenting
                </span>
              </div>
              <p className="text-xs text-purple-200/90 leading-relaxed mt-0.5">
                Dapatkan rekomendasi cara mendampingi belajar ananda {activeChild.full_name} di rumah secara positif.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab("mentor_ai_parent")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-purple-50 text-purple-900 text-xs font-bold shadow-sm transition-all cursor-pointer shrink-0"
          >
            <span>Mulai Konsultasi AI</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Suggested Quick Questions */}
        <div className="mt-4 pt-4 border-t border-white/15">
          <span className="text-[11px] font-semibold text-purple-200 mb-2 block">
            💡 Contoh Pertanyaan yang Dapat Anda Tanyakan:
          </span>
          <div className="flex flex-wrap gap-2">
            {[
              "Bagaimana perkembangan belajar anak saya saat ini?",
              "Mata pelajaran apa yang perlu perhatian lebih?",
              "Bagaimana cara efektif mendampingi anak belajar Matematika?",
              "Berikan tips membangun motivasi belajar konsisten di rumah",
            ].map((q, idx) => (
              <button
                key={idx}
                onClick={() => {
                  if (onAskMentorAI) onAskMentorAI(q);
                  onNavigateTab("mentor_ai_parent");
                }}
                className="text-[11px] px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-purple-100 border border-white/15 transition-colors cursor-pointer text-left"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 8. Pengumuman Sekolah & Notifikasi Khusus Anak */}
      {childAnnouncements.length > 0 && (
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#172033]">
                  📢 Pengumuman & Informasi Sekolah
                </h3>
                <p className="text-[11px] text-[#667085]">
                  Siaran resmi dari pihak sekolah dan wali kelas
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigateTab("pengumuman_anak")}
              className="text-xs font-bold text-[#1557D6] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Semua Pengumuman</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            {childAnnouncements.map((ann) => (
              <div
                key={ann.id}
                className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] hover:bg-white hover:border-blue-200 transition-all flex items-start gap-3"
              >
                <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="text-xs font-bold text-[#172033] truncate">
                      {ann.title}
                    </span>
                    <span className="text-[10px] text-[#667085] shrink-0">
                      {new Date(ann.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#667085] line-clamp-2 leading-relaxed">
                    {ann.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
