import React from "react";
import { useApp } from "../../context/AppContext";
import {
  Users,
  Building,
  GraduationCap,
  CreditCard,
  CheckCircle2,
  Bot,
  Activity,
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Server,
  Layers,
} from "lucide-react";

interface SuperAdminOverviewProps {
  onNavigate: (tabId: string) => void;
}

export const SuperAdminOverview: React.FC<SuperAdminOverviewProps> = ({ onNavigate }) => {
  const {
    usersList,
    platformSchools,
    paymentTransactions,
    subscription,
    aiSettings,
    auditLogs,
    subjects,
  } = useApp();

  // Calculate real metrics
  const totalUsers = usersList.length;
  const siswaCount = usersList.filter((u) => u.role === "siswa").length;
  const guruCount = usersList.filter((u) => u.role === "guru").length;
  const ortuCount = usersList.filter((u) => u.role === "orang_tua").length;
  const staffCount = usersList.filter((u) => u.role === "staf_tu" || u.role === "admin_sekolah" || u.role === "kepala_sekolah").length;

  const pendingPayments = paymentTransactions.filter((p) => p.status === "PENDING_VERIFICATION");
  const approvedPayments = paymentTransactions.filter((p) => p.status === "APPROVED");
  const totalRevenue = approvedPayments.reduce((acc, curr) => acc + (curr.amount || 0), 0);

  return (
    <div className="space-y-6 select-none">
      {/* 1. HERO BANNER */}
      <div className="bg-gradient-to-r from-[#1557D6] to-[#6C4CE8] rounded-3xl p-6 text-white shadow-sm relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-[11px] font-bold text-white border border-white/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Sistem Operasional 100% • Single Authoritative Source
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-display">
              Pusat Kendali Ekosistem Nasional ARVORA
            </h1>
            <p className="text-xs text-white/80 leading-relaxed">
              Arsitektur terintegrasi lintas peran: Siswa, Guru, Orang Tua, Staf TU, Kepala Sekolah, dan Institusi Mitra.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onNavigate("users")}
              className="px-4 py-2.5 rounded-xl bg-white text-[#1557D6] font-bold text-xs hover:bg-white/95 transition-all shadow-2xs cursor-pointer"
            >
              Kelola Pengguna
            </button>
            <button
              onClick={() => onNavigate("payments")}
              className="px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-xs transition-all border border-white/30 cursor-pointer"
            >
              Verifikasi Pembayaran ({pendingPayments.length})
            </button>
          </div>
        </div>
      </div>

      {/* 2. REAL-TIME METRICS GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Pengguna */}
        <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Total Pengguna</span>
            <div className="p-2 rounded-xl bg-blue-50 text-[#1557D6]">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 font-display">
            {totalUsers}
          </div>
          <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5">
            <span>{siswaCount} Siswa</span> • <span>{guruCount} Guru</span> • <span>{ortuCount} Ortu</span>
          </div>
        </div>

        {/* Sekolah Terdaftar */}
        <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Sekolah Mitra</span>
            <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
              <Building className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 font-display">
            {platformSchools.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            {platformSchools.length === 0 ? "Belum ada data sekolah" : "Terverifikasi di sistem"}
          </div>
        </div>

        {/* Verifikasi Pembayaran */}
        <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Verifikasi Menunggu</span>
            <div className={`p-2 rounded-xl ${pendingPayments.length > 0 ? "bg-amber-100 text-amber-800" : "bg-emerald-50 text-emerald-600"}`}>
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 font-display">
            {pendingPayments.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            {pendingPayments.length > 0 ? "Perlu konfirmasi Admin" : "Semua pembayaran tuntas"}
          </div>
        </div>

        {/* Pendapatan Terverifikasi */}
        <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Total Pendapatan</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 mt-2 font-display">
            Rp {totalRevenue.toLocaleString("id-ID")}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            {approvedPayments.length} transaksi disetujui
          </div>
        </div>
      </div>

      {/* 3. MIDDLE SECTION: PENDING PAYMENTS ALERT & QUICK MODULES */}
      {pendingPayments.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-amber-950">
                Terdapat {pendingPayments.length} Bukti Transfer Menunggu Verifikasi
              </div>
              <div className="text-[11px] text-amber-800">
                Tinjau bukti bayar dan aktifkan status Premium pengguna segera.
              </div>
            </div>
          </div>
          <button
            onClick={() => onNavigate("payments")}
            className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs transition-colors shrink-0 cursor-pointer"
          >
            Buka Antrean Verifikasi
          </button>
        </div>
      )}

      {/* 4. ECOSYSTEM ROLE DISTRIBUTION & SYSTEM STATUS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Role Breakdown */}
        <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 font-display">Distribusi Peran Pengguna</h3>
            <button
              onClick={() => onNavigate("users")}
              className="text-xs font-bold text-[#1557D6] hover:underline"
            >
              Lihat Semua
            </button>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
              <span className="font-semibold text-slate-700">🎓 Siswa</span>
              <span className="font-bold text-slate-900">{siswaCount} Pengguna</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
              <span className="font-semibold text-slate-700">📚 Guru</span>
              <span className="font-bold text-slate-900">{guruCount} Pengguna</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
              <span className="font-semibold text-slate-700">👨‍👩‍👧 Orang Tua</span>
              <span className="font-bold text-slate-900">{ortuCount} Pengguna</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
              <span className="font-semibold text-slate-700">🏫 Staf & Admin Sekolah</span>
              <span className="font-bold text-slate-900">{staffCount} Pengguna</span>
            </div>
          </div>
        </div>

        {/* AI & Infrastructure Overview */}
        <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 font-display">Status AI & Infrastruktur</h3>
            <button
              onClick={() => onNavigate("mentor_ai")}
              className="text-xs font-bold text-[#1557D6] hover:underline"
            >
              Konfigurasi
            </button>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
              <span className="text-slate-600">Model AI Utama</span>
              <span className="font-bold font-mono text-[#1557D6]">{aiSettings.primary_model}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
              <span className="text-slate-600">Safety Guardrails</span>
              <span className="font-bold text-emerald-600">
                {aiSettings.safety_guardrails ? "Aktif (Strict Mode)" : "Nonaktif"}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
              <span className="text-slate-600">Rate Limit Per Menit</span>
              <span className="font-bold text-slate-900">{aiSettings.rate_limit_rpm} RPM</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
              <span className="text-slate-600">Total Audit Logs</span>
              <span className="font-bold text-slate-900">{auditLogs.length} Records</span>
            </div>
          </div>
        </div>

        {/* Quick Management Shortcuts */}
        <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-3">
          <h3 className="text-sm font-bold text-slate-900 font-display">Aksi Cepat Super Admin</h3>

          <div className="grid grid-cols-1 gap-2">
            <button
              onClick={() => onNavigate("education")}
              className="w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <GraduationCap className="w-4 h-4 text-[#1557D6]" />
                <span>Manajemen Kurikulum & Jenjang</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              onClick={() => onNavigate("payment_settings")}
              className="w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <CreditCard className="w-4 h-4 text-emerald-600" />
                <span>Pengaturan Rekening & Harga</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              onClick={() => onNavigate("security")}
              className="w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <ShieldCheck className="w-4 h-4 text-purple-600" />
                <span>Pusat Keamanan & Sesi</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              onClick={() => onNavigate("settings")}
              className="w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <Server className="w-4 h-4 text-rose-600" />
                <span>Konfigurasi Platform & Trial</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      </div>

      {/* 5. RECENT AUDIT LOGS SNAPSHOT */}
      <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 font-display">Aktivitas Audit Log Terkini</h3>
            <p className="text-xs text-slate-500">Log sistem real-time untuk transparansi dan auditabilitas</p>
          </div>
          <button
            onClick={() => onNavigate("audit_log")}
            className="text-xs font-bold text-[#1557D6] hover:underline"
          >
            Buka Seluruh Log ({auditLogs.length})
          </button>
        </div>

        {auditLogs.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs border border-dashed border-slate-200 rounded-2xl">
            Belum ada data audit log tercatat.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 overflow-x-auto">
            {auditLogs.slice(0, 5).map((log) => (
              <div key={log.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
                    log.status === "SUCCESS" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" :
                    log.status === "WARNING" ? "bg-amber-50 text-amber-700 border border-amber-200" :
                    "bg-rose-50 text-rose-700 border border-rose-200"
                  }`}>
                    {log.action}
                  </span>
                  <span className="font-semibold text-slate-800 truncate">{log.target}</span>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-slate-500 font-mono text-[10px]">{log.actor_name} ({log.actor_role})</div>
                  <div className="text-slate-400 text-[9px]">{new Date(log.timestamp).toLocaleString("id-ID")}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
