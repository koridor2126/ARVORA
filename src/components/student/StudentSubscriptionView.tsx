import React, { useState } from "react";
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
  Clock,
  AlertTriangle,
  Upload,
  Building,
  Check,
} from "lucide-react";
import { ManualPaymentModal } from "../common/ManualPaymentModal";

export const StudentSubscriptionView: React.FC = () => {
  const {
    subscription,
    trialDaysRemaining,
    trialHoursRemaining,
    paymentSettings,
    setIsUpgradeModalOpen,
  } = useApp();

  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const isPending = subscription.payment_status === "PENDING_VERIFICATION";
  const isRejected = subscription.payment_status === "REJECTED";
  const isApproved = subscription.payment_status === "APPROVED" || subscription.subscription_status === "premium";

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
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-800 via-blue-700 to-[#1557D6] p-6 sm:p-8 text-white shadow-md">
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

          <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xs border border-white/10 shrink-0 text-center min-w-[170px]">
            <div className="text-xs font-bold text-blue-100">Status Saat Ini:</div>
            <div className="text-base sm:text-lg font-black text-amber-300 mt-0.5">
              {isApproved
                ? "ARVORA Premium"
                : isPending
                ? "Menunggu Verifikasi"
                : isRejected
                ? "Verifikasi Ditolak"
                : "Masa Uji Coba (Trial)"}
            </div>
            <div className="text-[11px] text-blue-200 mt-1">
              {isApproved
                ? `Aktif hingga ${new Date(subscription.premium_until || "").toLocaleDateString("id-ID")}`
                : isPending
                ? "Sedang diperiksa Admin"
                : isRejected
                ? "Silakan unggah ulang bukti"
                : `Sisa Trial: ${trialDaysRemaining} Hari`}
            </div>
          </div>
        </div>
      </div>

      {/* Conditional Status Cards */}
      {isPending && (
        <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5 sm:p-6 flex items-start gap-4 shadow-xs">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-amber-900">
              Bukti Transfer Sedang Diverifikasi Admin ARVORA
            </h3>
            <p className="text-xs text-amber-800 leading-relaxed">
              Anda telah mengunggah bukti pembayaran untuk paket <strong>{subscription.active_plan_name || "Premium Pro"}</strong>. Tim Admin akan memeriksa keaslian mutasi rekening dan mengaktifkan akun Premium Anda dalam 1x24 jam kerja.
            </p>
          </div>
        </div>
      )}

      {isRejected && (
        <div className="bg-rose-50 border border-rose-200 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-rose-900">
                Verifikasi Pembayaran Ditolak
              </h3>
              <p className="text-xs text-rose-800 leading-relaxed">
                Alasan Admin: <em>"{subscription.rejection_reason || "Bukti transfer tidak terbaca atau nominal tidak sesuai."}"</em>
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsPaymentModalOpen(true)}
            className="px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors shrink-0"
          >
            Unggah Bukti Baru
          </button>
        </div>
      )}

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
            Transfer manual resmi ke rekening <strong>{paymentSettings.bank_name} a/n {paymentSettings.account_holder}</strong>.
          </div>

          <button
            onClick={() => setIsPaymentModalOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#1557D6] hover:bg-[#1146B0] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            <Crown className="w-4 h-4 text-amber-300" />
            {isApproved ? "Perpanjang Masa Premium" : isPending ? "Lihat Status / Unggah Ulang" : "Tingkatkan ke Premium Sekarang"}
          </button>
        </div>
      </div>

      <ManualPaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
      />
    </div>
  );
};
