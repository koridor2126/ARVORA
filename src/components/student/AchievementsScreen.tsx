import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { AchievementBadge } from "../../types";
import {
  Award,
  Flame,
  Zap,
  Target,
  Sparkles,
  CheckCircle2,
  Lock,
  Trophy,
  Star,
  ChevronRight,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BadgeTopPerformer, GoldenTrophyIllustration } from "./StudentVisuals";

export const AchievementsScreen: React.FC = () => {
  const { studentProfile, badges } = useApp();
  const [inspectedBadge, setInspectedBadge] = useState<AchievementBadge | null>(null);

  const nextLevelXP = studentProfile.level * 300;
  const currentLevelBaseXP = (studentProfile.level - 1) * 300;
  const progressInLevel = studentProfile.xp - currentLevelBaseXP;
  const levelPercentage = Math.min(100, Math.max(0, Math.round((progressInLevel / 300) * 100)));

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* 1. HEADER HERO BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#1557D6] via-[#2563EB] to-[#3B82F6] text-white p-6 shadow-sm">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-white/20 text-white backdrop-blur-xs">
                Pusat Prestasi Siswa
              </span>
              <span className="text-xs text-blue-100 font-medium">
                {studentProfile.education_level.toUpperCase()} • {studentProfile.grade}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black font-display text-white">
              Prestasi & Rekor Belajar
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-md">
              Kumpulkan XP, buka lencana 3D prestisius, dan pertahankan rekor belajarmu setiap hari.
            </p>
          </div>

          {/* Streak pill */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3.5 flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-amber-950 flex items-center justify-center font-bold text-lg shadow-sm">
              🔥
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase text-amber-200">Streak Belajar</div>
              <div className="text-sm font-black text-white">
                {studentProfile.streak} Hari Berturut-turut
              </div>
            </div>
          </div>
        </div>

        {/* Level XP Progress Bar */}
        <div className="mt-5 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
          <div className="flex items-center justify-between mb-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-amber-400 text-amber-950 font-black flex items-center justify-center text-xs">
                {studentProfile.level}
              </span>
              <span className="font-bold text-white">Level {studentProfile.level}</span>
              <span className="text-[11px] text-blue-200">({studentProfile.xp} XP total)</span>
            </div>
            <span className="font-extrabold text-amber-300">
              {progressInLevel} / 300 XP Menuju Level {studentProfile.level + 1}
            </span>
          </div>

          <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-300 to-yellow-400 rounded-full transition-all duration-500"
              style={{ width: `${levelPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2. TARGET MINGGUAN & METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-[#E5E7EB] shadow-xs">
          <div className="flex items-center gap-2 mb-2 text-[#1557D6]">
            <Target className="w-4 h-4" />
            <span className="text-xs font-bold text-[#111827]">Target Belajar Mingguan</span>
          </div>
          <div className="text-lg font-black text-[#111827]">5 / 7 Hari Selesai</div>
          <p className="text-xs text-[#6B7280] mt-1">2 hari lagi menuju target minggu ini</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-[#E5E7EB] shadow-xs">
          <div className="flex items-center gap-2 mb-2 text-purple-600">
            <Zap className="w-4 h-4" />
            <span className="text-xs font-bold text-[#111827]">Latihan Soal Selesai</span>
          </div>
          <div className="text-lg font-black text-[#111827]">
            {studentProfile.today_questions_solved * 4} Soal Terjawab
          </div>
          <p className="text-xs text-[#6B7280] mt-1">Akurasi rata-rata 88%</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-[#E5E7EB] shadow-xs">
          <div className="flex items-center gap-2 mb-2 text-emerald-600">
            <Trophy className="w-4 h-4" />
            <span className="text-xs font-bold text-[#111827]">Peringkat Kelas</span>
          </div>
          <div className="text-lg font-black text-emerald-600">Peringkat #3 Se-Kelas</div>
          <p className="text-xs text-emerald-700 font-semibold mt-1">Top 5% siswa teladan</p>
        </div>
      </div>

      {/* 3. KOLEKSI BADGE / ACHIEVEMENT */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-extrabold text-[#111827] flex items-center gap-2">
              <Award className="w-5 h-5 text-[#1557D6]" />
              Koleksi Lencana Prestasi ({badges.filter((b) => b.is_unlocked).length}/{badges.length})
            </h2>
            <p className="text-xs text-[#6B7280] mt-0.5">
              Buka lencana penghargaan dengan menyelesaikan tantangan dan latihan soal.
            </p>
          </div>
          <span className="text-xs text-[#6B7280]">Klik untuk detail</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              onClick={() => setInspectedBadge(badge)}
              className={`p-5 rounded-3xl border cursor-pointer transition-all hover:scale-[1.02] flex flex-col justify-between ${
                badge.is_unlocked
                  ? "bg-white border-[#E5E7EB] hover:border-blue-300 shadow-xs"
                  : "bg-slate-50/70 border-[#E5E7EB] opacity-60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl border ${
                      badge.is_unlocked
                        ? "bg-blue-50 text-[#1557D6] border-blue-200 shadow-2xs"
                        : "bg-white text-[#94A3B8] border-[#E5E7EB]"
                    }`}
                  >
                    {badge.is_unlocked ? "🏆" : <Lock className="w-5 h-5 text-slate-400" />}
                  </div>
                  <span className="text-[11px] font-black text-[#1557D6] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                    +{badge.xp_reward} XP
                  </span>
                </div>

                <h3 className="text-sm font-bold text-[#111827]">{badge.title}</h3>
                <p className="text-xs text-[#6B7280] mt-1 line-clamp-2 leading-relaxed">
                  {badge.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                {badge.is_unlocked ? (
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Terbuka
                  </span>
                ) : (
                  <span className="text-[#6B7280] font-medium flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5" /> Terkunci
                  </span>
                )}
                <span className="text-[#1557D6] font-bold">Detail ➔</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. MODAL INSPECT BADGE */}
      <AnimatePresence>
        {inspectedBadge && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111827]/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              className="bg-white rounded-3xl border border-[#E5E7EB] p-6 max-w-sm w-full shadow-2xl relative text-center"
            >
              <button
                onClick={() => setInspectedBadge(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full text-[#6B7280] hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-20 h-20 rounded-3xl bg-blue-50 text-[#1557D6] border border-blue-200 flex items-center justify-center text-4xl mx-auto mb-3 shadow-xs">
                {inspectedBadge.is_unlocked ? "🏆" : "🔒"}
              </div>

              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-black bg-blue-100 text-[#1557D6] mb-2 uppercase">
                +{inspectedBadge.xp_reward} XP Reward
              </span>

              <h3 className="text-lg font-black text-[#111827]">
                {inspectedBadge.title}
              </h3>
              <p className="text-xs text-[#6B7280] mt-1.5 leading-relaxed">
                {inspectedBadge.description}
              </p>

              <div className="mt-5 p-3.5 rounded-2xl bg-slate-50 border border-[#E5E7EB] text-xs text-[#111827]">
                Status:{" "}
                <span className="font-bold text-emerald-600">
                  {inspectedBadge.is_unlocked ? "Telah Berhasil Diraih ✅" : "Belum Diraih (Selesaikan materi terkait)"}
                </span>
              </div>

              <button
                onClick={() => setInspectedBadge(null)}
                className="mt-4 w-full py-3 rounded-full bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold cursor-pointer"
              >
                Tutup
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
