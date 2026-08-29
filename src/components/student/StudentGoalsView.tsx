import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Flame,
  Target,
  Clock,
  Zap,
  CheckCircle2,
  Sparkles,
  Award,
  Plus,
} from "lucide-react";

export const StudentGoalsView: React.FC = () => {
  const {
    studentProfile,
    addStudyMinutes,
    weeklyStreak,
    showToast,
  } = useApp();

  const [targetMins, setTargetMins] = useState(studentProfile.study_target_minutes || 45);

  const handleQuickStudy = (mins: number) => {
    addStudyMinutes(mins);
    showToast(`✓ Sesi belajar +${mins} menit berhasil dicatat!`);
  };

  const progressPercent = Math.min(
    100,
    Math.round(((studentProfile.today_study_minutes || 0) / (targetMins || 45)) * 100)
  );

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-6 sm:p-8 text-white shadow-md">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-xs mb-3">
              <Flame className="w-3.5 h-3.5" />
              <span>Target & Streak Harian</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Disiplin & Konsistensi Belajar
            </h1>
            <p className="text-sm text-amber-100 mt-1 max-w-xl">
              Bangun kebiasaan belajar harian, jaga api streak, dan raih pencapaian akademik terbaikmu setiap hari.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 p-3.5 rounded-xl backdrop-blur-xs border border-white/10 shrink-0">
            <div className="text-center px-2">
              <div className="text-3xl font-black text-amber-200">
                {studentProfile.streak || 5}
              </div>
              <div className="text-[11px] text-amber-100 font-medium">Hari Streak</div>
            </div>
          </div>
        </div>
      </div>

      {/* Target Progress Card */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#172033] flex items-center gap-2">
              <Target className="w-5 h-5 text-amber-600" />
              Target Belajar Hari Ini
            </h3>
            <p className="text-xs text-[#667085]">
              {studentProfile.today_study_minutes} dari {targetMins} menit tercapai
            </p>
          </div>

          <span className="text-2xl font-black text-amber-600">
            {progressPercent}%
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#EAECF0] h-4 rounded-full overflow-hidden p-0.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Quick Log Buttons */}
        <div className="pt-2">
          <div className="text-xs font-bold text-[#172033] mb-3">
            Catat Sesi Belajar Mandiri:
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[15, 30, 45].map((mins) => (
              <button
                key={mins}
                onClick={() => handleQuickStudy(mins)}
                className="py-3 px-4 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                +{mins} Menit
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 7 Days Streak Calendar */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] p-6 space-y-4 shadow-xs">
        <h3 className="text-base font-bold text-[#172033] flex items-center gap-2">
          <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
          Kalender Streak 7 Hari Terakhir
        </h3>

        <div className="grid grid-cols-7 gap-2 pt-2">
          {weeklyStreak.map((day, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-2xl border text-center transition-all ${
                day.isCompleted
                  ? "bg-amber-50 border-amber-300 text-amber-900 shadow-2xs"
                  : "bg-slate-50 border-[#E7EAF0] text-[#9CA3AF]"
              }`}
            >
              <div className="text-xs font-black">{day.dayName}</div>
              <div className="my-2 flex items-center justify-center">
                {day.isCompleted ? (
                  <Flame className="w-5 h-5 text-amber-500 fill-amber-500" />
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
    </div>
  );
};
