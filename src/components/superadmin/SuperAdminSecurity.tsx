import React from "react";
import { useApp, SUPER_ADMIN_EMAIL } from "../../context/AppContext";
import {
  ShieldCheck,
  Lock,
  Key,
  AlertOctagon,
  CheckCircle2,
  Server,
  UserCheck,
  RefreshCw,
} from "lucide-react";

export const SuperAdminSecurity: React.FC = () => {
  const { currentUser, showToast } = useApp();

  return (
    <div className="space-y-6 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
            KEAMANAN & AKSES
          </span>
          <span className="text-xs text-slate-500 font-semibold">
            Role Authorization & Anti-Tampering
          </span>
        </div>
        <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
          Pusat Keamanan & Integritas Sesi ARVORA
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Verifikasi otentikasi ganda, status enkripsi, dan pembatasan eskalasi privilese.
        </p>
      </div>

      {/* SECURITY STATUS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Super Admin Protection */}
        <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>Super Admin Principal Protection</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
              AKTIF
            </span>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            Akun utama berotoritas tertinggi terikat secara deterministik pada email resmi:
          </p>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs font-bold text-slate-800">
            {SUPER_ADMIN_EMAIL}
          </div>
          <p className="text-[11px] text-slate-500">
            Akun ini dilindungi dari penghapusan dan penurunan peran (downgrade) tak terotorisasi.
          </p>
        </div>

        {/* Route Protection Guard */}
        <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
              <Lock className="w-5 h-5 text-[#1557D6]" />
              <span>Route Protection & Strict Isolation</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1557D6] text-[10px] font-bold">
              TERLINDUNGI
            </span>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            Rute <code className="text-rose-600 font-mono">/super-admin/*</code> diproteksi di tingkat guard aplikasi. Pengguna dengan peran selain Super Admin akan langsung dialihkan ke dashboard masing-masing.
          </p>
          <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Anti-Role Tampering Check Active</span>
          </div>
        </div>
      </div>

      {/* ACTIVE SESSION DETAILS */}
      <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 font-display">
          Sesi Login Saat Ini
        </h3>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <span className="text-slate-400 text-[10px] font-bold uppercase">Nama Pengguna</span>
            <div className="font-bold text-slate-900 mt-0.5">{currentUser.full_name}</div>
          </div>
          <div>
            <span className="text-slate-400 text-[10px] font-bold uppercase">Alamat Email</span>
            <div className="font-mono font-bold text-slate-900 mt-0.5">{currentUser.email}</div>
          </div>
          <div>
            <span className="text-slate-400 text-[10px] font-bold uppercase">Status Otorisasi</span>
            <div className="font-bold text-rose-700 mt-0.5 uppercase">{currentUser.role}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
