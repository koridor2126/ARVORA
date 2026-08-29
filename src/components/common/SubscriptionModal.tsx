import React from "react";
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
} from "lucide-react";

export const SubscriptionModal: React.FC = () => {
  const {
    isUpgradeModalOpen,
    setIsUpgradeModalOpen,
    trialDaysRemaining,
    trialHoursRemaining,
    showToast,
  } = useApp();

  if (!isUpgradeModalOpen) return null;

  const plans = [
    {
      name: "FREE",
      price: "Rp 0",
      period: "Selamanya",
      badge: "Dasar",
      highlight: false,
      features: [
        "Akses materi ringkasan dasar",
        "Latihan 5 soal per hari",
        "Chat Mentor AI terbatas (3 sesi/hari)",
        "Progress tracking harian",
      ],
    },
    {
      name: "PREMIUM PRO",
      price: "Rp 49.000",
      period: "/ bulan",
      badge: "Populer",
      highlight: true,
      features: [
        "Akses SEMUA materi & video interaktif",
        "Bank ribuan soal & pembahasan tuntas",
        "Mentor AI tanpa batas (Unlimited 24/7)",
        "Analisis kelemahan & rekomendasi cerdas",
        "Laporan perkembangan untuk orang tua & guru",
        "Bebas iklan & prioritas server cepat",
      ],
    },
    {
      name: "SEKOLAH / INSTITUSI",
      price: "Kustom",
      period: "/ siswa / semester",
      badge: "Institusi",
      highlight: false,
      features: [
        "Semua fitur Premium untuk seluruh siswa & guru",
        "Dashboard Kepala Sekolah & Staf TU lengkap",
        "Integrasi rapor, absensi, & jadwal pelajaran",
        "Dukungan teknis khusus ARVORA Enterprise",
      ],
    },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/50 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.25 }}
          className="bg-white w-full max-w-2xl rounded-2xl border border-[#E7EAF0] shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
        >
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-[#1557D6] via-[#2A6CEB] to-[#18B7D9] text-white p-5 relative shrink-0">
            <button
              onClick={() => setIsUpgradeModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/20 uppercase tracking-wider backdrop-blur-xs">
                🎁 Status Trial Pengguna Baru
              </span>
            </div>
            <h2 className="text-xl font-bold font-display tracking-tight">
              Premium Trial 3 Hari Aktif
            </h2>
            <p className="text-xs text-white/90 mt-1 max-w-md">
              Sisa masa uji coba Anda adalah <span className="font-bold underline">{trialDaysRemaining} hari ({trialHoursRemaining} jam)</span>. Setelah trial berakhir, akun tetap aktif di paket Free tanpa kehilangan data.
            </p>
          </div>

          {/* Body content */}
          <div className="p-6 overflow-y-auto space-y-6">
            {/* Anti-Abuse & Trial Architecture Spec Notice (Section 24 & 25) */}
            <div className="bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl p-3 text-xs text-[#667085] flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#1557D6] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#172033] block">
                  Fondasi Keamanan & Kebijakan Anti-Abuse ARVORA
                </span>
                Sistem menghitung masa aktif trial dari server backend resmi dengan proteksi verifikasi perangkat multi-sinyal guna mencegah penyalahgunaan tanpa melanggar privasi pengguna.
              </div>
            </div>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-xl border p-4 flex flex-col justify-between transition-all ${
                    plan.highlight
                      ? "border-[#1557D6] bg-blue-50/40 ring-2 ring-[#1557D6]/20 relative shadow-sm"
                      : "border-[#E7EAF0] bg-white hover:border-[#CBD5E1]"
                  }`}
                >
                  {plan.highlight && (
                    <span className="absolute -top-2.5 right-4 px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#1557D6] text-white">
                      Rekomendasi
                    </span>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-extrabold text-[#172033]">
                        {plan.name}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded font-semibold bg-[#E7EAF0] text-[#667085]">
                        {plan.badge}
                      </span>
                    </div>

                    <div className="mt-2 mb-3">
                      <span className="text-xl font-bold font-display text-[#172033]">
                        {plan.price}
                      </span>
                      <span className="text-[11px] text-[#667085] ml-1">
                        {plan.period}
                      </span>
                    </div>

                    <ul className="space-y-2 border-t border-[#E7EAF0] pt-3 text-[11px] text-[#667085]">
                      {plan.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              plan.highlight ? "text-[#1557D6]" : "text-[#667085]"
                            }`}
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      showToast(`Struktur UI Paket ${plan.name} (Fitur pembayaran aktif di Tahap 2)`);
                      setIsUpgradeModalOpen(false);
                    }}
                    className={`mt-4 w-full py-2 rounded-lg text-xs font-bold transition-all ${
                      plan.highlight
                        ? "bg-[#1557D6] hover:bg-[#1244A8] text-white shadow-xs"
                        : "bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#172033] border border-[#E7EAF0]"
                    }`}
                  >
                    {plan.highlight ? "Pilih Paket Pro" : "Lihat Detail"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="bg-[#F7F9FC] px-6 py-3 border-t border-[#E7EAF0] flex items-center justify-between text-xs text-[#667085] shrink-0">
            <span>Tahap 1: Pratinjau Sistem Langganan & Trial</span>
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
  );
};
