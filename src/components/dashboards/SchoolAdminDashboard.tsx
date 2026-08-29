import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  ShieldCheck,
  Users,
  BookOpen,
  Settings,
  Bell,
  Activity,
  Plus,
  KeyRound,
  Layers,
} from "lucide-react";

export const SchoolAdminDashboard: React.FC = () => {
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState<"users" | "config" | "logs">("users");

  const usersList = [
    { name: "Drs. Bambang Sudarsono, M.Pd.", role: "Guru Matematika", email: "bambang@smp1nusantara.sch.id", status: "Aktif", lastLogin: "Hari ini, 07:15" },
    { name: "Siti Rahmawati, S.Pd.", role: "Guru IPA", email: "siti.rahma@smp1nusantara.sch.id", status: "Aktif", lastLogin: "Hari ini, 08:30" },
    { name: "Aisyah Putri Rahmadani", role: "Siswa (Kelas 8-A)", email: "aisyah.p@siswa.smp1.id", status: "Aktif", lastLogin: "Hari ini, 15:40" },
    { name: "Hendra Wijaya, S.E.", role: "Staf Tata Usaha", email: "tu.hendra@smp1nusantara.sch.id", status: "Aktif", lastLogin: "Kemarin, 16:00" },
  ];

  return (
    <div className="space-y-5 pb-20 md:pb-6">
      {/* HEADER */}
      <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1557D6] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
              Admin Sekolah
            </span>
            <h1 className="text-xl font-bold font-display text-[#172033] mt-1">
              Pusat Kendali Sistem Sekolah
            </h1>
            <p className="text-xs text-[#667085]">
              Manajemen akun pengguna, hak akses RBAC, dan integrasi kurikulum.
            </p>
          </div>

          <button
            onClick={() => showToast("Membuka dialog tambah akun pengguna")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-2xs transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Pengguna</span>
          </button>
        </div>

        {/* 4 STATS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Total Akun Aktif</span>
              <Users className="w-4 h-4 text-[#1557D6]" />
            </div>
            <div className="text-xl font-bold text-[#172033] mt-1">792 Akun</div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Mata Pelajaran Aktif</span>
              <BookOpen className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-xl font-bold text-[#172033] mt-1">14 Mapel</div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Keamanan RBAC</span>
              <KeyRound className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-xl font-bold text-emerald-700 mt-1">Terenkripsi</div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Status Server Sekolah</span>
              <Activity className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-xl font-bold text-emerald-700 mt-1">99.9% Online</div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="bg-white p-1 rounded-xl border border-[#E7EAF0] flex overflow-x-auto shadow-2xs">
        {[
          { id: "users", label: "Manajemen Akun & Role" },
          { id: "config", label: "Pengaturan Kurikulum & Rombel" },
          { id: "logs", label: "Log Aktivitas Sistem" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 text-xs font-bold rounded-lg shrink-0 transition-all ${
              activeTab === tab.id
                ? "bg-[#1557D6] text-white shadow-2xs"
                : "text-[#667085] hover:text-[#172033]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* USERS TABLE */}
      {activeTab === "users" && (
        <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-[#172033]">
              Daftar Pengguna Terdaftar di Sekolah
            </h2>
            <span className="text-xs text-[#667085]">Menampilkan 4 dari 792 pengguna</span>
          </div>

          <div className="space-y-2.5">
            {usersList.map((u, i) => (
              <div key={i} className="p-3.5 rounded-xl border border-[#E7EAF0] bg-[#F7F9FC] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-[#172033]">{u.name}</div>
                  <div className="text-[11px] text-[#667085]">
                    {u.role} • {u.email}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-[#667085]">Login: {u.lastLogin}</span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {u.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab !== "users" && (
        <div className="bg-white p-6 rounded-2xl border border-[#E7EAF0] text-center text-xs text-[#667085]">
          Modul konfigurasi kurikulum & log aktivitas sistem RBAC siap dikelola.
        </div>
      )}
    </div>
  );
};
