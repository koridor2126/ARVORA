import React from "react";
import {
  Award,
  Sparkles,
  Flame,
  Star,
  CheckCircle2,
  Trophy,
  Target,
  Zap,
} from "lucide-react";
import { ClassStudent } from "../../types";

interface ParentAchievementsViewProps {
  activeChild: ClassStudent | null;
  onOpenPairModal: () => void;
}

export const ParentAchievementsView: React.FC<ParentAchievementsViewProps> = ({
  activeChild,
  onOpenPairModal,
}) => {
  if (!activeChild) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E7EAF0] shadow-xs text-center flex flex-col items-center justify-center max-w-xl mx-auto space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 text-[#1557D6] flex items-center justify-center">
          <Award className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-base font-bold text-[#172033] mb-1.5">
            Belum Ada Data Anak Terhubung
          </h2>
          <p className="text-xs text-[#667085] leading-relaxed max-w-md">
            Silakan hubungkan akun ananda terlebih dahulu untuk melihat koleksi lencana dan prestasi.
          </p>
        </div>
        <button
          onClick={onOpenPairModal}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#1557D6] hover:bg-[#1146B0] text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
        >
          <span>Hubungkan Anak Sekarang</span>
        </button>
      </div>
    );
  }

  const badges = [
    {
      id: "b1",
      title: "Juara Konsistensi 7 Hari",
      desc: "Menyelesaikan sesi belajar setiap hari tanpa terputus selama 7 hari.",
      icon: "🔥",
      category: "Streak",
      unlockedAt: "Kemarin",
      xp: 250,
    },
    {
      id: "b2",
      title: "Master Aljabar & Geometri",
      desc: "Meraih nilai sempurna 100 pada modul matematika Kurikulum Merdeka.",
      icon: "📐",
      category: "Akademik",
      unlockedAt: "3 hari lalu",
      xp: 300,
    },
    {
      id: "b3",
      title: "Pembaca Kritis Teks Literasi",
      desc: "Membaca 5 teks eksplanasi dan menyimpulkan ide pokok dengan tepat.",
      icon: "📚",
      category: "Literasi",
      unlockedAt: "Minggu ini",
      xp: 200,
    },
    {
      id: "b4",
      title: "Eksplorer Sains Nusantara",
      desc: "Menyelesaikan 10 praktikum observasi alam dan biologi mandiri.",
      icon: "🔬",
      category: "Eksplorasi",
      unlockedAt: "2 minggu lalu",
      xp: 350,
    },
    {
      id: "b5",
      title: "Pelajar Pancasila Berakhlak",
      desc: "Menyelesaikan studi kasus etika dan musyawarah gotong royong.",
      icon: "🌟",
      category: "Karakter",
      unlockedAt: "Bulan ini",
      xp: 200,
    },
    {
      id: "b6",
      title: "Pemberani Tanya Mentor AI",
      desc: "Berdiskusi aktif menanyakan konsep sulit kepada asisten AI ARVORA.",
      icon: "🤖",
      category: "Interaktif",
      unlockedAt: "Bulan ini",
      xp: 150,
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold mb-2">
            <Trophy className="w-3.5 h-3.5" />
            <span>Prestasi & Lencana Keberhasilan</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Prestasi Ananda {activeChild.full_name}
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Apresiasi atas kegigihan belajar, konsistensi, dan ketuntasan materi di platform ARVORA.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-4 py-2 rounded-2xl bg-amber-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs">
            <Zap className="w-4 h-4" />
            <span>Level 4 • 2.450 Total XP</span>
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {badges.map((badge) => (
          <div
            key={badge.id}
            className="bg-white rounded-3xl p-5 border border-[#E7EAF0] shadow-xs flex flex-col justify-between hover:border-amber-300 transition-all space-y-3"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-2xl flex items-center justify-center shadow-2xs">
                  {badge.icon}
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                  ✓ Terbuka ({badge.unlockedAt})
                </span>
              </div>

              <h3 className="text-sm font-bold text-[#172033] mb-1">
                {badge.title}
              </h3>
              <p className="text-xs text-[#667085] leading-relaxed">
                {badge.desc}
              </p>
            </div>

            <div className="pt-2 border-t border-[#E7EAF0] flex items-center justify-between text-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">
                {badge.category}
              </span>
              <span className="font-bold text-amber-600">
                +{badge.xp} XP
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
