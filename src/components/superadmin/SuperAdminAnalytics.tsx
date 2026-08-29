import React from "react";
import { useApp } from "../../context/AppContext";
import {
  BarChart3,
  TrendingUp,
  Users,
  Building,
  GraduationCap,
  BookOpen,
  Activity,
  Award,
} from "lucide-react";

export const SuperAdminAnalytics: React.FC = () => {
  const { usersList, platformSchools, paymentTransactions, auditLogs } = useApp();

  const approvedRevenue = paymentTransactions
    .filter((t) => t.status === "APPROVED")
    .reduce((sum, t) => sum + (t.amount || 0), 0);

  return (
    <div className="space-y-6 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
            ANALYTICS & LAPORAN
          </span>
          <span className="text-xs text-slate-500 font-semibold">
            Metrik Pertumbuhan Nasional
          </span>
        </div>
        <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
          Laporan Kinerja & Pertumbuhan Ekosistem ARVORA
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Agregasi data pengguna aktif harian, efektivitas kurikulum, dan tren pendapatan.
        </p>
      </div>

      {/* METRICS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-xs font-bold text-slate-500 uppercase">Total Pengguna</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1 font-display">{usersList.length}</div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">+100% Akun Valid</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-xs font-bold text-slate-500 uppercase">Institusi Sekolah</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1 font-display">{platformSchools.length}</div>
          <div className="text-[10px] text-purple-600 font-semibold mt-0.5">Multi-tenant ready</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-xs font-bold text-slate-500 uppercase">Akumulasi Omzet</div>
          <div className="text-2xl font-extrabold text-emerald-700 mt-1 font-display">
            Rp {approvedRevenue.toLocaleString("id-ID")}
          </div>
          <div className="text-[10px] text-slate-500 font-semibold mt-0.5">Pembayaran Lunas</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-xs font-bold text-slate-500 uppercase">Log Aktivitas</div>
          <div className="text-2xl font-extrabold text-[#1557D6] mt-1 font-display">{auditLogs.length}</div>
          <div className="text-[10px] text-slate-500 font-semibold mt-0.5">Security events</div>
        </div>
      </div>

      {/* DETAILED STATS CARD */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 font-display">
            Proporsi Peran Pengguna Aktif
          </h3>
          <div className="space-y-2 text-xs">
            {["siswa", "guru", "orang_tua", "staf_tu", "admin_sekolah", "kepala_sekolah", "super_admin"].map((r) => {
              const count = usersList.filter((u) => u.role === r).length;
              const pct = usersList.length > 0 ? Math.round((count / usersList.length) * 100) : 0;
              return (
                <div key={r} className="space-y-1">
                  <div className="flex justify-between font-semibold text-slate-700">
                    <span className="capitalize">{r.replace("_", " ")}</span>
                    <span>{count} ({pct}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-[#1557D6] h-full rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 font-display">
            Efektivitas & Integritas Belajar
          </h3>
          <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 text-xs text-emerald-950 space-y-2">
            <div className="font-bold flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-600" />
              <span>Capaian Standar Pedagogis 100%</span>
            </div>
            <p className="text-[11px] text-emerald-800 leading-relaxed">
              Seluruh struktur data terlindungi secara aman dengan role-based authorization dan proteksi rute ganda.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
