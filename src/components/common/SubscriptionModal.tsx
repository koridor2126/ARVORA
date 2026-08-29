import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../../context/AppContext";
import {
  X,
  Gift,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Sparkles,
  Lock,
  Clock,
  Info,
  Crown,
  AlertTriangle,
  ArrowRight,
  Upload,
} from "lucide-react";
import { ManualPaymentModal } from "./ManualPaymentModal";

export const SubscriptionModal: React.FC = () => {
  const {
    isUpgradeModalOpen,
    setIsUpgradeModalOpen,
    subscription,
    trialDaysRemaining,
    trialHoursRemaining,
    paymentSettings,
    showToast,
  } = useApp();

  const [isManualPaymentOpen, setIsManualPaymentOpen] = useState(false);
  const [selectedPlanForPayment, setSelectedPlanForPayment] = useState<string>("plan_1m");

  if (!isUpgradeModalOpen) return null;

  const isPending = subscription.payment_status === "PENDING_VERIFICATION";
  const isRejected = subscription.payment_status === "REJECTED";
  const isApproved = subscription.payment_status === "APPROVED" || subscription.subscription_status === "premium";

  const handleOpenPayment = (planId: string) => {
    setSelectedPlanForPayment(planId);
    setIsUpgradeModalOpen(false);
    setIsManualPaymentOpen(true);
  };

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/50 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.25 }}
            className="bg-white w-full max-w-2xl rounded-3xl border border-[#E7EAF0] shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-[#1557D6] via-[#2A6CEB] to-[#18B7D9] text-white p-5 sm:p-6 relative shrink-0">
              <button
                onClick={() => setIsUpgradeModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/20 uppercase tracking-wider backdrop-blur-xs">
                  {isApproved
                    ? "👑 AKUN PREMIUM AKTIF"
                    : isPending
                    ? "⏳ MENUNGGU VERIFIKASI ADMIN"
                    : isRejected
                    ? "⚠️ VERIFIKASI DITOLAK"
                    : "🎁 STATUS TRIAL PENGGUNA BARU"}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-display tracking-tight">
                {isApproved
                  ? "Selamat! Anda Adalah Pengguna Premium"
                  : isPending
                  ? "Verifikasi Pembayaran Sedang Diproses"
                  : isRejected
                  ? "Pengajuan Pembayaran Belum Disetujui"
                  : `Premium Trial Aktif (${trialDaysRemaining} Hari Tersisa)`}
              </h2>
              <p className="text-xs text-white/90 mt-1 max-w-md">
                {isApproved
                  ? `Paket ${subscription.active_plan_name || "Premium Pro"} aktif. Seluruh kurikulum dan Mentor AI tidak terbatas.`
                  : isPending
                  ? "Bukti transfer Anda telah dikirim dan sedang dalam antrean verifikasi Admin ARVORA."
                  : isRejected
                  ? `Alasan penolakan: "${subscription.rejection_reason || "Bukti tidak valid"}". Silakan unggah bukti transfer yang benar.`
                  : "Akses seluruh fitur materi kurikulum dan Mentor AI. Upgrade untuk melanjutkan setelah masa percobaan."}
              </p>
            </div>

            {/* Body content */}
            <div className="p-6 overflow-y-auto space-y-5">
              {/* Verification Status Banner if Pending or Rejected */}
              {isPending && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-amber-900">
                      Bukti Transfer Sedang Diverifikasi Admin
                    </h4>
                    <p className="text-xs text-amber-800 leading-relaxed">
                      Sistem verifikasi manual sedang memeriksa transaksi Anda. Akun Premium Anda akan aktif secara otomatis setelah disetujui oleh tim verifikator kami.
                    </p>
                  </div>
                </div>
              )}

              {isRejected && (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-rose-900">
                        Verifikasi Ditolak
                      </h4>
                      <p className="text-xs text-rose-800 leading-relaxed mt-0.5">
                        Alasan: <strong>{subscription.rejection_reason || "Bukti transfer tidak sesuai"}</strong>.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleOpenPayment("plan_1m")}
                    className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shrink-0 transition-colors"
                  >
                    Unggah Ulang
                  </button>
                </div>
              )}

              {/* Plans Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {paymentSettings.available_plans.map((plan) => {
                  const isPopular = plan.id === "plan_1m" || plan.badge === "Paling Laris";
                  return (
                    <div
                      key={plan.id}
                      className={`rounded-2xl border p-4 flex flex-col justify-between transition-all ${
                        isPopular
                          ? "border-[#1557D6] bg-blue-50/40 ring-2 ring-[#1557D6]/20 relative shadow-sm"
                          : "border-[#E7EAF0] bg-white hover:border-slate-300"
                      }`}
                    >
                      {plan.badge && (
                        <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#1557D6] text-white">
                          {plan.badge}
                        </span>
                      )}

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-extrabold text-[#172033]">
                            {plan.name}
                          </span>
                        </div>

                        <div className="mt-2 mb-3">
                          <span className="text-xl font-black font-display text-[#172033]">
                            {plan.price_formatted}
                          </span>
                          <span className="text-[11px] text-[#667085] ml-1">
                            / {plan.duration_months === 1 ? "bln" : `${plan.duration_months} bln`}
                          </span>
                          {plan.savings_text && (
                            <div className="text-[10px] font-bold text-emerald-600 mt-0.5">
                              {plan.savings_text}
                            </div>
                          )}
                        </div>

                        <ul className="space-y-1.5 border-t border-[#E7EAF0] pt-3 text-[11px] text-[#667085]">
                          {plan.features.slice(0, 4).map((f, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <CheckCircle2
                                className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                  isPopular ? "text-[#1557D6]" : "text-[#667085]"
                                }`}
                              />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        onClick={() => handleOpenPayment(plan.id)}
                        className={`mt-4 w-full py-2 rounded-xl text-xs font-bold transition-all ${
                          isPopular
                            ? "bg-[#1557D6] hover:bg-[#1244A8] text-white shadow-xs"
                            : "bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#172033] border border-[#E7EAF0]"
                        }`}
                      >
                        Pilih & Bayar
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Anti-Abuse Notice */}
              <div className="bg-[#F7F9FC] border border-[#E7EAF0] rounded-2xl p-3.5 text-xs text-[#667085] flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#1557D6] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#172033] block">
                    Metode Pembayaran Transfer Manual Terverifikasi
                  </span>
                  Transfer ke rekening resmi bank ARVORA dan unggah bukti transfer. Tim verifikator ARVORA akan memvalidasi keabsahan pembayaran sebelum langganan diaktifkan.
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-[#F7F9FC] px-6 py-3.5 border-t border-[#E7EAF0] flex items-center justify-between text-xs text-[#667085] shrink-0">
              <span>Rekening Resmi: {paymentSettings.bank_name} • {paymentSettings.account_holder}</span>
              <button
                onClick={() => setIsUpgradeModalOpen(false)}
                className="font-bold text-[#1557D6] hover:underline"
              >
                Tutup
              </button>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>

      <ManualPaymentModal
        isOpen={isManualPaymentOpen}
        onClose={() => setIsManualPaymentOpen(false)}
        initialPlanId={selectedPlanForPayment}
      />
    </>
  );
};
