import React from "react";
import { useApp } from "../../context/AppContext";
import {
  Award,
  Trophy,
  Flame,
  Star,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Target,
  GraduationCap,
} from "lucide-react";

export const PrincipalAchievementsView: React.FC = () => {
  const { school, students, badges } = useApp();

  const schoolStudents = students.filter((s) => !s.school_id || s.school_id === school.id);

  // Top learners by XP
  const topByXp = [...schoolStudents].sort((a, b) => (b.xp || 0) - (a.xp || 0)).slice(0, 5);

  // Top by consistency / streak
  const topByStreak = [...schoolStudents]
    .sort((a, b) => (b.streak_days || 0) - (a.streak_days || 0))
    .slice(0, 5);

  // Top improving / high score
  const topScores = [...schoolStudents]
    .sort((a, b) => (b.average_score || 0) - (a.average_score || 0))
    .slice(0, 5);

  // Total school XP
  const totalSchoolXP = schoolStudents.reduce((acc, s) => acc + (s.xp || 0), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0]">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-[#172033] flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span>Prestasi, Talenta & Apresiasi Siswa</span>
          </h1>
          <p className="text-xs text-[#667085] mt-1">
            Rekap apresiasi positif atas ketekunan belajar, keaktifan, dan capaian kompetensi unggul siswa
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-2xl bg-amber-50 text-amber-900 text-xs font-bold border border-amber-200 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Total {totalSchoolXP} XP Terkumpul</span>
          </span>
        </div>
      </div>

      {/* 4 Pillars of Recognition */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 1. Siswa dengan Capaian Akademik Tertinggi */}
        <div className="p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0] space-y-3">
          <div className="flex items-center justify-between border-b border-[#E7EAF0] pb-3">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500" />
              <span>Capaian Akademik Terbaik</span>
            </h3>
            <span className="text-[11px] text-[#667085]">Rata-rata Nilai</span>
          </div>

          {topScores.length > 0 ? (
            <div className="space-y-2.5">
              {topScores.map((s, idx) => (
                <div
                  key={s.id}
                  className="p-3 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC]/60 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full font-bold text-xs flex items-center justify-center ${
                        idx === 0
                          ? "bg-amber-100 text-amber-800"
                          : idx === 1
                          ? "bg-slate-200 text-slate-800"
                          : "bg-orange-100 text-orange-800"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="font-bold text-[#172033] truncate">{s.full_name}</div>
                      <div className="text-[11px] text-[#667085]">{s.class_name} • NISN: {s.nisn}</div>
                    </div>
                  </div>
                  <span className="font-extrabold text-emerald-700">
                    {s.average_score > 0 ? s.average_score.toFixed(1) : "0"}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center text-xs text-[#667085]">Belum ada data nilai siswa.</div>
          )}
        </div>

        {/* 2. Konsistensi Belajar (Streak Belajar) */}
        <div className="p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0] space-y-3">
          <div className="flex items-center justify-between border-b border-[#E7EAF0] pb-3">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Flame className="w-4 h-4 text-orange-500" />
              <span>Konsistensi Belajar (Streak)</span>
            </h3>
            <span className="text-[11px] text-[#667085]">Hari Berturut-turut</span>
          </div>

          {topByStreak.length > 0 ? (
            <div className="space-y-2.5">
              {topByStreak.map((s, idx) => (
                <div
                  key={s.id}
                  className="p-3 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC]/60 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-orange-50 text-orange-700 font-bold text-xs flex items-center justify-center border border-orange-200">
                      #{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="font-bold text-[#172033] truncate">{s.full_name}</div>
                      <div className="text-[11px] text-[#667085]">{s.class_name}</div>
                    </div>
                  </div>
                  <span className="font-extrabold text-orange-600 flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 fill-orange-500" />
                    <span>{s.streak_days || 0} Hari</span>
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center text-xs text-[#667085]">Belum ada aktivitas streak belajar.</div>
          )}
        </div>

        {/* 3. Peringkat XP & Keaktifan Belajar */}
        <div className="p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0] space-y-3">
          <div className="flex items-center justify-between border-b border-[#E7EAF0] pb-3">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Trophy className="w-4 h-4 text-purple-600" />
              <span>Siswa Teraktif Belajar (XP)</span>
            </h3>
            <span className="text-[11px] text-[#667085]">Poin Pengalaman Belajar</span>
          </div>

          {topByXp.length > 0 ? (
            <div className="space-y-2.5">
              {topByXp.map((s, idx) => (
                <div
                  key={s.id}
                  className="p-3 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC]/60 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-800 font-bold text-xs flex items-center justify-center">
                      #{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="font-bold text-[#172033] truncate">{s.full_name}</div>
                      <div className="text-[11px] text-[#667085]">{s.class_name}</div>
                    </div>
                  </div>
                  <span className="font-extrabold text-[#1557D6]">
                    {s.xp || 0} XP
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center text-xs text-[#667085]">Belum ada akumulasi XP siswa.</div>
          )}
        </div>

        {/* 4. Target Belajar Tercapai & Badge Sekolah */}
        <div className="p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0] space-y-3">
          <div className="flex items-center justify-between border-b border-[#E7EAF0] pb-3">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-600" />
              <span>Target & Lencana Keberhasilan</span>
            </h3>
            <span className="text-[11px] text-[#667085]">Kategori Badge</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {[
              { label: "Bintang Literasi", desc: "Membaca >10 modul", icon: "📚", color: "bg-blue-50 text-blue-800" },
              { label: "Penakluk Tugas", desc: "Tuntas tugas tepat waktu", icon: "🎯", color: "bg-emerald-50 text-emerald-800" },
              { label: "Juara Kuis", desc: "Skor sempurna ujian", icon: "🏆", color: "bg-amber-50 text-amber-800" },
              { label: "Siswa Teladan", desc: "Konsistensi 7 hari", icon: "⭐", color: "bg-purple-50 text-purple-800" },
            ].map((badge) => (
              <div key={badge.label} className="p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0] space-y-1">
                <div className="text-base">{badge.icon}</div>
                <div className="text-xs font-bold text-[#172033]">{badge.label}</div>
                <p className="text-[10px] text-[#667085]">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
