import React, { useState } from "react";
import {
  CreditCard,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Gift,
  Zap,
  ArrowRight,
  Clock,
  AlertTriangle,
  Building,
  Crown,
} from "lucide-react";
import { Subscription } from "../../types";
import { useApp } from "../../context/AppContext";
import { ManualPaymentModal } from "../common/ManualPaymentModal";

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
  const { paymentSettings } = useApp();
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const isPending = subscription.payment_status === "PENDING_VERIFICATION";
  const isRejected = subscription.payment_status === "REJECTED";
  const isApproved = subscription.payment_status === "APPROVED" || subscription.subscription_status === "premium";
  const isTrial = !isApproved && trialDaysRemaining > 0;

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
            Langganan ARVORA Family & Siswa
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Kelola status keanggotaan dan nikmati akses penuh seluruh modul pendampingan belajar.
          </p>
        </div>

        <button
          onClick={() => setIsPaymentModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-sm transition-all cursor-pointer shrink-0"
        >
          <Sparkles className="w-4 h-4 text-yellow-300" />
          <span>{isApproved ? "Perpanjang Paket" : isPending ? "Status Verifikasi" : "Upgrade ke Premium"}</span>
        </button>
      </div>

      {/* Conditional Status Banner */}
      {isPending && (
        <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5 sm:p-6 flex items-start gap-4 shadow-xs">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-amber-900">
              Bukti Transfer Pembayaran Sedang Diverifikasi
            </h3>
            <p className="text-xs text-amber-800 leading-relaxed">
              Bukti transfer untuk <strong>{subscription.active_plan_name || "ARVORA Premium"}</strong> telah kami terima. Tim Admin sedang memvalidasi transaksi dan akun Premium akan aktif setelah disetujui.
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
                Alasan Admin: <em>"{subscription.rejection_reason || "Bukti transfer tidak dapat divalidasi."}"</em>
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsPaymentModalOpen(true)}
            className="px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors shrink-0"
          >
            Kirim Bukti Ulang
          </button>
        </div>
      )}

      {/* Plan Status Banner */}
      <div className="bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold mb-2 backdrop-blur-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                Status: {isApproved ? "ARVORA Premium Aktif" : isPending ? "Sedang Diverifikasi" : isTrial ? "Masa Uji Coba (Trial)" : "Paket Free"}
              </span>
            </div>
            <h2 className="text-2xl font-black mb-1">
              {isApproved ? "ARVORA Premium Pro Family" : isPending ? "Pengajuan Premium Pro" : "Paket Uji Coba 3 Hari"}
            </h2>
            <p className="text-xs text-blue-200">
              {isApproved
                ? `Langganan aktif hingga ${new Date(subscription.premium_until || "").toLocaleDateString("id-ID")}`
                : isPending
                ? "Menunggu persetujuan Admin ARVORA"
                : `Tersisa ${trialDaysRemaining || 1} hari masa percobaan gratis tanpa batasan fitur.`}
            </p>
          </div>

          <div className="bg-white/10 p-4 rounded-2xl border border-white/15 text-center min-w-[150px]">
            <span className="text-[10px] uppercase font-bold text-blue-200 block">
              {isApproved ? "Status Akses" : "Masa Percobaan"}
            </span>
            <div className="text-xl sm:text-2xl font-black mt-0.5">
              {isApproved ? "FULL ACCESS" : `${trialDaysRemaining || 1} Hari`}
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

      <ManualPaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
      />
    </div>
  );
};
