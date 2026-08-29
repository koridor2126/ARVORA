import React from "react";
import {
  CreditCard,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Brain,
  Layers,
  ArrowRight,
  Zap,
} from "lucide-react";
import { School } from "../../types";

interface TeacherSubscriptionViewProps {
  school: School;
  showToast: (msg: string) => void;
}

export const TeacherSubscriptionView: React.FC<TeacherSubscriptionViewProps> = ({
  school,
  showToast,
}) => {
  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-blue-100 text-xs font-bold mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Lisensi Institusi Sekolah Terverifikasi</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold">
              ARVORA Teacher Pro
            </h1>
            <p className="text-xs text-blue-100/90 leading-relaxed">
              Akses tanpa batas ke seluruh modul Kurikulum Merdeka, Generator Soal AI, Buku Nilai Digital, dan Manajemen Rombel.
            </p>
          </div>

          <div className="px-4 py-2 rounded-2xl bg-white text-[#1557D6] font-bold text-xs shrink-0 shadow-md">
            Status: Aktif Penuh
          </div>
        </div>
      </div>

      {/* Benefits Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Brain className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-[#172033]">
            Mentor AI Guru Unlimited
          </h3>
          <p className="text-xs text-[#667085] leading-relaxed">
            Generate ribuan butir soal pilihan ganda, modul ajar RPP Merdeka, dan rubrik penilaian otomatis.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-[#172033]">
            Class Workspace Lengkap
          </h3>
          <p className="text-xs text-[#667085] leading-relaxed">
            Kelola banyak rombel kelas sekaligus dengan pembagian tugas, modul interaktif, dan presensi real-time.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-[#172033]">
            Ekspor Laporan Resmi
          </h3>
          <p className="text-xs text-[#667085] leading-relaxed">
            Unduh rekapitulasi buku nilai formatif & sumatif dalam format siap cetak standar Kemendikbudristek.
          </p>
        </div>
      </div>

      {/* School License Info */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-[#172033]">
            Lisensi Disediakan oleh {school.name}
          </h3>
          <p className="text-xs text-[#667085] mt-0.5">
            NPSN: {school.npsn || "10203040"} • Masa Berlaku: 2026/2027 Sepanjang Tahun Ajaran
          </p>
        </div>

        <button
          onClick={() => showToast("Lisensi pendidik terverifikasi aktif.")}
          className="px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#1557D6] font-bold text-xs border border-blue-200 cursor-pointer"
        >
          Cek Status Lisensi
        </button>
      </div>
    </div>
  );
};
