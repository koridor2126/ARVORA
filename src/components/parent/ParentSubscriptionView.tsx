import React from "react";
import {
  CreditCard,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Gift,
  Zap,
  ArrowRight,
} from "lucide-react";
import { Subscription } from "../../types";

interface ParentSubscriptionViewProps {
  subscription: Subscription;
  trialDaysRemaining: number;
  onOpenUpgradeModal: () => void;
}

export const ParentSubscriptionView: React.FC<ParentSubscriptionViewProps> = ({
  subscription,
  trialDaysRemaining,
  onOpenUpgradeModal,
}) => {
  const isTrial = subscription.plan === "trial" || trialDaysRemaining > 0;

  const features = [
    {
      title: "Monitoring Real-time Nilai & Tugas",
      desc: "Akses tanpa batas ke buku nilai digital, status PR harian, dan rapor berkala.",
    },
    {
      title: "Mentor AI Pendampingan Belajar",
      desc: "Konsultasi strategi belajar dan pedagogi parenting berbasis AI 24/7.",
    },
    {
      title: "Hubungkan Multi-Akun Anak",
      desc: "Dukungan pantauan lebih dari satu anak dalam satu akun keluarga ARVORA.",
    },
    {
      title: "Rapor Evaluasi & Rekomendasi Belajar",
      desc: "Analisis kekuatan dan kelemahan topik per mata pelajaran Kurikulum Merdeka.",
    },
    {
      title: "Notifikasi Cepat Pengumuman Sekolah",
      desc: "Pemberitahuan instan untuk edaran resmi, jadwal ujian, dan evaluasi guru.",
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-xs font-bold mb-2">
            <CreditCard className="w-3.5 h-3.5" />
            <span>Paket & Fasilitas Langganan</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Langganan ARVORA Family
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Kelola status keanggotaan dan nikmati akses penuh seluruh modul pendampingan belajar.
          </p>
        </div>

        <button
          onClick={onOpenUpgradeModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-sm transition-all cursor-pointer shrink-0"
        >
          <Sparkles className="w-4 h-4 text-yellow-300" />
          <span>{isTrial ? "Upgrade ke Premium" : "Kelola Paket"}</span>
        </button>
      </div>

      {/* Plan Status Banner */}
      <div className="bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold mb-2 backdrop-blur-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Status: {isTrial ? "Masa Percobaan Aktif (Trial)" : "ARVORA Premium Family"}</span>
            </div>
            <h2 className="text-2xl font-black mb-1">
              {isTrial ? "Paket Percobaan Premium 7 Hari" : "ARVORA Family Pro Plan"}
            </h2>
            <p className="text-xs text-blue-200">
              {isTrial
                ? `Tersisa ${trialDaysRemaining || 1} hari masa percobaan gratis tanpa batasan fitur.`
                : "Langganan aktif hingga 31 Desember 2027 • Pembayaran Otomatis"}
            </p>
          </div>

          <div className="bg-white/10 p-4 rounded-2xl border border-white/15 text-center min-w-[140px]">
            <span className="text-[10px] uppercase font-bold text-blue-200 block">
              Sisa Masa Percobaan
            </span>
            <div className="text-2xl sm:text-3xl font-black mt-0.5">
              {trialDaysRemaining || 1} <span className="text-xs font-medium">Hari</span>
            </div>
          </div>
        </div>
      </div>

      {/* Features List */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-[#172033]">
          Fasilitas Unggulan ARVORA untuk Orang Tua:
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex items-start gap-3"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#172033]">
                  {feat.title}
                </h4>
                <p className="text-[11px] text-[#667085] leading-relaxed mt-0.5">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
