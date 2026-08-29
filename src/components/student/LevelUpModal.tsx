import React from "react";
import { useApp } from "../../context/AppContext";
import { Sparkles, Trophy, Star } from "lucide-react";

export const LevelUpModal: React.FC = () => {
  const {
    isLevelUpModalOpen,
    setIsLevelUpModalOpen,
    newLevelAchieved,
    currentUser,
  } = useApp();

  if (!isLevelUpModalOpen) return null;

  const firstName = (currentUser.full_name || "").split(" ")[0] || "Juara";

  const getLevelTitle = (lvl: number) => {
    if (lvl >= 10) return "Master Bintang ARVORA 👑";
    if (lvl >= 8) return "Juara Pengetahuan 🏆";
    if (lvl >= 5) return "Penjelajah Cerdas 🚀";
    if (lvl >= 3) return "Pelajar Berbakat ✨";
    return "Pemula Antusias 🌟";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-sm bg-gradient-to-b from-[#1E293B] via-[#0F172A] to-[#020617] text-white rounded-3xl p-7 text-center shadow-2xl border border-amber-400/40 overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Glow ambient background circles */}
        <div className="absolute -top-12 -left-12 w-40 h-40 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Floating Stars */}
        <div className="flex items-center justify-center gap-2 text-amber-400 mb-2">
          <Star className="w-5 h-5 fill-amber-400 animate-bounce delay-100" />
          <Trophy className="w-8 h-8 text-amber-400" />
          <Star className="w-5 h-5 fill-amber-400 animate-bounce delay-200" />
        </div>

        <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest bg-amber-400/20 border border-amber-400/40 text-amber-300 px-3.5 py-1 rounded-full mb-3">
          Level Up Berhasil!
        </span>

        <h2 className="text-2xl font-black text-white tracking-tight">
          Selamat, {firstName}!
        </h2>

        {/* Big Animated Level Badge */}
        <div className="my-5 relative inline-block">
          <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-300 p-1 shadow-lg shadow-amber-500/40 flex items-center justify-center">
            <div className="w-full h-full bg-slate-900 rounded-[22px] flex flex-col items-center justify-center">
              <span className="text-[10px] uppercase font-black text-amber-400 tracking-wider">
                LEVEL
              </span>
              <span className="text-4xl font-black text-white leading-none">
                {newLevelAchieved}
              </span>
            </div>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white rounded-full p-1.5 shadow-md">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>

        <div className="space-y-1 mb-6">
          <div className="text-sm font-bold text-amber-300">
            {getLevelTitle(newLevelAchieved)}
          </div>
          <p className="text-xs text-slate-300 leading-relaxed max-w-xs mx-auto">
            Kerja keras belajarmu membuahkan hasil! Terus tingkatkan kemampuan dan taklukkan semua level pembelajaran.
          </p>
        </div>

        <button
          onClick={() => setIsLevelUpModalOpen(false)}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 text-slate-950 font-black text-sm shadow-lg shadow-amber-500/30 transition-all active:scale-98 cursor-pointer"
        >
          Lanjut Belajar & Kumpulkan XP ➔
        </button>
      </div>
    </div>
  );
};
