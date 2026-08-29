import React from "react";
import { useApp } from "../../context/AppContext";
import {
  Sparkles,
  CheckCircle2,
  Crown,
  ShieldCheck,
  Zap,
  BookOpen,
  Brain,
  Award,
} from "lucide-react";

export const StudentSubscriptionView: React.FC = () => {
  const {
    subscription,
    trialDaysRemaining,
    trialHoursRemaining,
    setIsUpgradeModalOpen,
  } = useApp();

  const isPremiumActive = trialDaysRemaining <= 0;

  const features = [
    { title: "Akses Penuh Seluruh Kurikulum", desc: "Rangkuman bab, materi interaktif, dan ribuan bank soal." },
    { title: "Mentor AI Cerdas 24/7", desc: "Tanya PR dan pembahasan langkah demi langkah tanpa batas." },
    { title: "Simulasi Ujian Sumatif (SAS/PTS)", desc: "Latihan try out otomatis dengan analisis kunci jawaban." },
    { title: "Laporan Rapor & Analisis Belajar", desc: "Grafik penguasaan topik dan rekomendasi belajar adaptif." },
    { title: "Bebas Iklan & Akses Lebih Cepat", desc: "Pengalaman belajar premium tanpa distraksi." },
  ];

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-700 via-blue-700 to-[#1557D6] p-6 sm:p-8 text-white shadow-md">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-xs mb-3">
              <Crown className="w-3.5 h-3.5 text-amber-300" />
              <span>Paket Belajar ARVORA</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Status Langganan & Akses Siswa
            </h1>
            <p className="text-sm text-blue-100 mt-1 max-w-xl">
              Nikmati seluruh fitur belajar pintar, bank soal, dan pendampingan Mentor AI tanpa batas.
            </p>
          </div>

          <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xs border border-white/10 shrink-0 text-center">
            <div className="text-xs font-bold text-blue-100">Status Saat Ini:</div>
            <div className="text-xl font-black text-amber-300 mt-0.5">
              {isPremiumActive ? "ARVORA Premium" : "Masa Percobaan (Trial)"}
            </div>
            <div className="text-[11px] text-blue-200 mt-1">
              Sisa Waktu: {trialDaysRemaining} Hari ({trialHoursRemaining} Jam)
            </div>
          </div>
        </div>
      </div>

      {/* Feature List Card */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] p-6 sm:p-8 shadow-xs space-y-6">
        <h3 className="text-base sm:text-lg font-bold text-[#172033] flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#1557D6]" />
          Keuntungan Akses Belajar ARVORA Premium
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F9FAFB] flex items-start gap-3.5"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <h4 className="text-xs sm:text-sm font-bold text-[#172033]">
                  {feat.title}
                </h4>
                <p className="text-xs text-[#667085] leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Upgrade Trigger */}
        <div className="pt-4 border-t border-[#E7EAF0] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#667085]">
            Diaktifkan melalui kemitraan sekolah dan lisensi edukasi resmi ARVORA.
          </div>

          <button
            onClick={() => setIsUpgradeModalOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1557D6] hover:bg-[#1146B0] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            <Crown className="w-4 h-4 text-amber-300" />
            Tingkatkan ke Premium Sekarang
          </button>
        </div>
      </div>
    </div>
  );
};
