import React from "react";
import { useApp } from "../../context/AppContext";
import {
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export const SuperAdminModeration: React.FC = () => {
  const { moderationItems, updateModerationItem, showToast } = useApp();

  return (
    <div className="space-y-6 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
            MODERASI & LAPORAN
          </span>
          <span className="text-xs text-slate-500 font-semibold">
            Integritas Komunitas Belajar
          </span>
        </div>
        <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
          Pengawasan & Moderasi Konten Pengguna
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Tinjau laporan konten tidak layak, ujaran kebencian, atau pelanggaran etika belajar.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-[#E7EAF0] shadow-xs p-12 text-center text-slate-400 text-xs">
        <ShieldCheck className="w-8 h-8 mx-auto text-emerald-500 mb-2" />
        <p className="font-bold text-slate-700">Komunitas Aman & Kondusif</p>
        <p className="text-slate-500 text-[11px] mt-0.5">Tidak ada laporan pelanggaran aktif saat ini.</p>
      </div>
    </div>
  );
};
