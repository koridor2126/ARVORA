import React from "react";
import { useApp } from "../../context/AppContext";
import {
  CreditCard,
  CheckCircle2,
  Clock,
  Gift,
  ShieldCheck,
  Zap,
  TrendingUp,
} from "lucide-react";

export const SuperAdminSubscriptions: React.FC = () => {
  const { usersList, paymentTransactions, subscription, paymentSettings } = useApp();

  const premiumUsers = usersList.filter((u) => {
    // In our system, check approved transactions or active premium status
    return paymentTransactions.some(
      (t) => t.user_email === u.email && t.status === "APPROVED"
    );
  });

  const trialUsers = usersList.filter(
    (u) => !paymentTransactions.some((t) => t.user_email === u.email && t.status === "APPROVED")
  );

  const monthlyPrice =
    paymentSettings.monthly_price ??
    paymentSettings.available_plans?.[0]?.price ??
    49000;
  const annualPrice =
    paymentSettings.annual_price ??
    paymentSettings.available_plans?.[3]?.price ??
    499000;

  return (
    <div className="space-y-6 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
            PREMIUM & LANGGANAN
          </span>
          <span className="text-xs text-slate-500 font-semibold">
            Monetisasi & Akses Belajar
          </span>
        </div>
        <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
          Manajemen Status Langganan & Masa Trial
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Pantau status 3-Day Free Trial siswa, konversi akun ke Premium, dan riwayat paket langganan.
        </p>
      </div>

      {/* METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase">Akun Premium Aktif</span>
            <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 mt-2 font-display">
            {premiumUsers.length}
          </div>
          <div className="text-[11px] text-purple-700 font-semibold mt-1">
            Mendapatkan akses penuh tanpa batas
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase">Masa Trial 3 Hari</span>
            <div className="p-2 rounded-xl bg-blue-50 text-[#1557D6]">
              <Gift className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 mt-2 font-display">
            {trialUsers.length}
          </div>
          <div className="text-[11px] text-[#1557D6] font-semibold mt-1">
            Uji coba materi lengkap aktif
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase">Paket Aktif</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 mt-2 font-display">
            2 Paket
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Rp {monthlyPrice.toLocaleString("id-ID")}/bln & Rp {annualPrice.toLocaleString("id-ID")}/thn
          </div>
        </div>
      </div>

      {/* PLAN PRICING SNAPSHOT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-[#1557D6] uppercase">
              Paket Bulanan
            </span>
            <span className="text-lg font-extrabold text-slate-900">
              Rp {monthlyPrice.toLocaleString("id-ID")} / bulan
            </span>
          </div>
          <ul className="text-xs text-slate-600 space-y-1.5 pt-2 border-t border-slate-100">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Akses penuh seluruh modul Kurikulum Merdeka</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Tanya Mentor AI tanpa batas harian</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Laporan & Analitik Progres Belajar</span>
            </li>
          </ul>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 uppercase">
              Paket Tahunan (Hemat)
            </span>
            <span className="text-lg font-extrabold text-slate-900">
              Rp {annualPrice.toLocaleString("id-ID")} / tahun
            </span>
          </div>
          <ul className="text-xs text-slate-600 space-y-1.5 pt-2 border-t border-slate-100">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Semua fitur paket bulanan selama 12 bulan penuh</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Prioritas antrean server AI & dukungan bantuan</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Sertifikat Capaian Akademik Resmi ARVORA</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
