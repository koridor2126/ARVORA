import React from "react";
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
} from "lucide-react";
import { StudentGirl3DAvatar } from "../student/StudentVisuals";

export const ParentDashboard: React.FC = () => {
  const { currentUser, studentProfile, categories, showToast } = useApp();

  const child = {
    name: "Aisyah Putri Rahmadani",
    grade: `${studentProfile.education_level.toUpperCase()} • ${studentProfile.grade}`,
    school: "SD / SMP Unggulan Nusantara",
    streak: studentProfile.streak || 5,
    todayMinutes: studentProfile.today_study_minutes || 45,
    targetMinutes: studentProfile.study_target_minutes || 60,
    totalXP: studentProfile.xp || 1250,
    level: studentProfile.level || 5,
    weeklyAverageScore: 88.5,
    subjects: [
      { name: "Matematika", progress: 82, score: 85, status: "Baik" },
      { name: "Ilmu Pengetahuan Alam (IPA)", progress: 88, score: 89, status: "Sangat Baik" },
      { name: "Bahasa Inggris", progress: 91, score: 92, status: "Unggul" },
      { name: "Bahasa Indonesia", progress: 81, score: 84, status: "Baik" },
    ],
    weakTopics: [
      { topic: "Gradien Garis Lurus Saling Tegak Lurus", subject: "Matematika", recommendation: "Perlu latihan 3 soal variasi tambahan" },
      { topic: "Enzim Pencernaan & Uji Nutrisi Makanan", subject: "IPA", recommendation: "Review ringkasan materi video interaktif" },
    ],
    recentActivities: [
      { action: "Menyelesaikan Kuis: Bilangan Loncat & Penjumlahan", time: "Hari ini, 15:30", result: "Nilai 100 (+40 XP)" },
      { action: "Menyelesaikan Modul Membaca Cerita Pendek", time: "Hari ini, 14:15", result: "Klaim Tantangan Harian (+50 XP)" },
      { action: "Membuka Lencana Bintang Rajin Belajar", time: "Kemarin, 19:40", result: "Streak 5 Hari Beruntun 🔥" },
    ],
  };

  return (
    <div className="space-y-5 pb-20 md:pb-6 select-none">
      {/* 1. HEADER & PROFIL ANAK */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#1557D6]/20 bg-blue-50 shrink-0 flex items-center justify-center">
              <StudentGirl3DAvatar className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Dashboard Orang Tua / Wali
                </span>
                <span className="text-[10px] font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                  Level {child.level} • {child.totalXP} XP
                </span>
              </div>
              <h1 className="text-xl font-bold font-display text-[#172033] mt-1">
                Perkembangan Belajar: {child.name}
              </h1>
              <p className="text-xs text-[#667085]">
                {child.grade} • {child.school}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => showToast("Laporan mingguan Aisyah berhasil diunduh (PDF)")}
              className="px-3.5 py-2 rounded-xl border border-[#E7EAF0] bg-[#F7F9FC] hover:bg-white text-xs font-bold text-[#172033] transition-colors cursor-pointer"
            >
              Unduh Rapor PDF
            </button>
          </div>
        </div>

        {/* 4 STATS UTAMA UNTUK ORANG TUA */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Konsistensi Belajar</span>
              <Flame className="w-4 h-4 text-orange-500" />
            </div>
            <div className="text-lg font-bold text-[#172033] mt-1">
              {child.streak} Hari <span className="text-[10px] text-emerald-600 font-bold">Rutin 🔥</span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Durasi Hari Ini</span>
              <Clock className="w-4 h-4 text-[#1557D6]" />
            </div>
            <div className="text-lg font-bold text-[#172033] mt-1">
              {child.todayMinutes} Menit <span className="text-[10px] font-normal text-[#667085]">/ {child.targetMinutes} mnt</span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Rata-rata Nilai Kuis</span>
              <Award className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-lg font-bold text-[#172033] mt-1">
              {child.weeklyAverageScore} <span className="text-[10px] font-bold text-emerald-600">+3.1 poin</span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Status Belajar</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-lg font-bold text-emerald-700 mt-1">
              Sangat Aktif
            </div>
          </div>
        </div>
      </div>

      {/* 2. PROGRESS KATEGORI BELAJAR ANAK */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <h2 className="text-sm font-bold text-[#172033] mb-3 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#1557D6]" />
          Penguasaan Modul Belajar (Kurikulum Merdeka)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {categories.map((cat) => {
            const percentage = Math.round((cat.completedLevels / cat.totalLevels) * 100);
            return (
              <div key={cat.id} className="p-3.5 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{cat.icon}</span>
                    <span className="text-xs font-bold text-[#172033]">{cat.name}</span>
                  </div>
                  <span className="text-xs font-bold text-[#1557D6]">{percentage}%</span>
                </div>
                <div className="w-full bg-[#E7EAF0] h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ backgroundColor: cat.accentColor, width: `${percentage}%` }}
                  />
                </div>
                <div className="text-[10px] text-[#667085] mt-1.5 font-medium">
                  {cat.completedLevels} dari {cat.totalLevels} Level Selesai
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. MATERI YANG PERLU DIPERKUAT & AKTIVITAS TERBARU */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Materi Perlu Diperkuat */}
        <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <h3 className="text-xs font-bold text-[#172033]">
              Fokus Penguatan Topik
            </h3>
          </div>
          <div className="space-y-2.5">
            {child.weakTopics.map((wt, i) => (
              <div key={i} className="p-3 rounded-2xl border border-amber-200 bg-amber-50/50">
                <div className="text-xs font-bold text-[#172033]">{wt.topic}</div>
                <div className="text-[10px] font-semibold text-amber-800 mt-0.5">
                  {wt.subject}
                </div>
                <p className="text-[11px] text-[#667085] mt-1">
                  💡 Saran: {wt.recommendation}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Aktivitas Belajar Terkini */}
        <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-[#1557D6]" />
            <h3 className="text-xs font-bold text-[#172033]">
              Aktivitas Belajar Terkini
            </h3>
          </div>
          <div className="space-y-2.5">
            {child.recentActivities.map((act, i) => (
              <div key={i} className="p-3 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC]">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-[#172033]">{act.action}</div>
                  <span className="text-[10px] text-[#667085]">{act.time}</span>
                </div>
                <div className="text-[11px] text-[#1557D6] font-semibold mt-0.5">
                  {act.result}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
