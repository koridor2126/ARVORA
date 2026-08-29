import React from "react";
import { useApp } from "../../context/AppContext";
import {
  BarChart3,
  TrendingUp,
  Flame,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Zap,
  Target,
  Sparkles,
} from "lucide-react";

export const StudentProgressView: React.FC = () => {
  const {
    studentProfile,
    subjects,
    weeklyStreak,
    badges,
    submissions,
    setActiveTab,
  } = useApp();

  const totalBadgesUnlocked = badges.filter((b) => b.is_unlocked).length;

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 p-6 sm:p-8 text-white shadow-md">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-xs mb-3">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Analitik Belajar Personal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Progress & Capaian Belajar
            </h1>
            <p className="text-sm text-emerald-100 mt-1 max-w-xl">
              Pantau perkembangan kurikulum, konsistensi waktu belajar harian, dan pencapaian kompetensi secara terukur.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 p-3.5 rounded-xl backdrop-blur-xs border border-white/10 shrink-0">
            <div className="text-center px-2">
              <div className="text-3xl font-black text-amber-200">
                {studentProfile.streak || 5}
              </div>
              <div className="text-[11px] text-emerald-100 font-medium">Hari Streak</div>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center px-2">
              <div className="text-3xl font-black text-white">
                {studentProfile.level}
              </div>
              <div className="text-[11px] text-emerald-100 font-medium">Level Juara</div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: 4 Key Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="bg-white rounded-2xl border border-[#E7EAF0] p-4 text-center space-y-1">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1557D6] flex items-center justify-center mx-auto mb-2">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="text-2xl font-black text-[#172033]">
            {studentProfile.learning_progress || 42}%
          </div>
          <div className="text-[11px] text-[#667085] font-semibold">Materi Diselesaikan</div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E7EAF0] p-4 text-center space-y-1">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-2">
            <Zap className="w-5 h-5" />
          </div>
          <div className="text-2xl font-black text-[#172033]">
            {studentProfile.xp} XP
          </div>
          <div className="text-[11px] text-[#667085] font-semibold">Total Poin Belajar</div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E7EAF0] p-4 text-center space-y-1">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-2">
            <Clock className="w-5 h-5" />
          </div>
          <div className="text-2xl font-black text-[#172033]">
            {studentProfile.today_study_minutes} Mnt
          </div>
          <div className="text-[11px] text-[#667085] font-semibold">Waktu Belajar Hari Ini</div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E7EAF0] p-4 text-center space-y-1">
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mx-auto mb-2">
            <Award className="w-5 h-5" />
          </div>
          <div className="text-2xl font-black text-[#172033]">
            {totalBadgesUnlocked}
          </div>
          <div className="text-[11px] text-[#667085] font-semibold">Lencana Diperoleh</div>
        </div>
      </div>

      {/* Weekly Activity Tracker */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] p-6 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#172033] flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
            Aktivitas Belajar Mingguan
          </h3>
          <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
            🔥 {studentProfile.streak || 5} Hari Berturut-turut!
          </span>
        </div>

        <div className="grid grid-cols-7 gap-2 pt-2">
          {weeklyStreak.map((day, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-2xl border text-center transition-all ${
                day.isCompleted
                  ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                  : "bg-slate-50 border-[#E7EAF0] text-[#9CA3AF]"
              }`}
            >
              <div className="text-xs font-black">{day.dayName}</div>
              <div className="my-1.5 flex items-center justify-center">
                {day.isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-dashed border-[#D0D5DD]" />
                )}
              </div>
              <div className="text-[10px] font-bold">
                {day.isCompleted ? `${day.minutes || 35}m` : "-"}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subject Mastery Breakdown */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] p-6 space-y-4 shadow-xs">
        <h3 className="text-base font-bold text-[#172033] flex items-center gap-2">
          <Target className="w-4 h-4 text-[#1557D6]" />
          Penguasaan Kurikulum Per Mata Pelajaran
        </h3>

        <div className="space-y-4 pt-1">
          {subjects.map((subj, index) => {
            const completion = Math.min(100, 30 + ((index * 15) % 65));
            return (
              <div key={subj.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#172033]">{subj.name}</span>
                  <span className="font-extrabold text-[#1557D6]">{completion}% Selesai</span>
                </div>
                <div className="w-full bg-[#EAECF0] h-2.5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#1557D6] to-indigo-600 transition-all duration-500"
                    style={{ width: `${completion}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
