import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Sliders,
  Building,
  Users,
  Bot,
  CreditCard,
  ShieldCheck,
  Server,
  Activity,
  Cpu,
  Sparkles,
  Zap,
} from "lucide-react";

export const SuperAdminDashboard: React.FC = () => {
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState<"platform" | "schools" | "ai_metrics" | "billing">("platform");

  const schools = [
    { name: "SMP Negeri 1 Nusantara", province: "DKI Jakarta", students: 740, teachers: 48, plan: "Enterprise Pro", status: "Aktif" },
    { name: "SMA Unggulan Harapan Bangsa", province: "Jawa Barat", students: 1250, teachers: 84, plan: "Enterprise Pro", status: "Aktif" },
    { name: "SD Perintis Mandiri", province: "Jawa Timur", students: 420, teachers: 26, plan: "Starter School", status: "Aktif" },
    { name: "TK & PAUD Kasih Ibu", province: "DI Yogyakarta", students: 110, teachers: 12, plan: "Standard", status: "Aktif" },
  ];

  return (
    <div className="space-y-5 pb-20 md:pb-6">
      {/* HEADER */}
      <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                Super Admin ARVORA
              </span>
              <span className="text-xs text-[#667085] font-semibold">
                Founder & Architect Console
              </span>
            </div>
            <h1 className="text-xl font-bold font-display text-[#172033] mt-1">
              Pusat Kendali Ekosistem Nasional ARVORA
            </h1>
            <p className="text-xs text-[#667085]">
              By. Arvin Erlangga • Infrastruktur Terdistribusi Multi-Tenant
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Sistem Operasional 100%
            </span>
          </div>
        </div>

        {/* 4 STATS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Total Pengguna Aktif</span>
              <Users className="w-4 h-4 text-[#1557D6]" />
            </div>
            <div className="text-xl font-bold text-[#172033] mt-1">42.850</div>
            <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">+1.240 minggu ini</div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Institusi Sekolah Tergabung</span>
              <Building className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-xl font-bold text-[#172033] mt-1">128 Sekolah</div>
            <div className="text-[10px] text-[#667085] mt-0.5">14 Provinsi di Indonesia</div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>AI Token Ingestion</span>
              <Bot className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-xl font-bold text-[#172033] mt-1">1.8M Tokens</div>
            <div className="text-[10px] text-purple-600 font-semibold mt-0.5">Latency 240ms avg</div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Status Lisensi Trial</span>
              <CreditCard className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-xl font-bold text-[#172033] mt-1">3 Hari Active</div>
            <div className="text-[10px] text-amber-700 font-semibold mt-0.5">Anti-Abuse Engine V1</div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="bg-white p-1 rounded-xl border border-[#E7EAF0] flex overflow-x-auto shadow-2xs">
        {[
          { id: "platform", label: "Ringkasan Ekosistem" },
          { id: "schools", label: "Jaringan Sekolah Nasional" },
          { id: "ai_metrics", label: "Pengawasan Mentor AI" },
          { id: "billing", label: "Langganan & Lisensi" },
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

      {/* TAB CONTENT */}
      {activeTab === "schools" && (
        <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-[#172033]">
              Daftar Sekolah Mitra ARVORA
            </h2>
            <span className="text-xs text-[#667085]">Terdistribusi Nasional</span>
          </div>
          <div className="space-y-2.5">
            {schools.map((sch, idx) => (
              <div key={idx} className="p-3.5 rounded-xl border border-[#E7EAF0] bg-[#F7F9FC] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-[#172033]">{sch.name}</div>
                  <div className="text-[11px] text-[#667085]">
                    {sch.province} • {sch.students} Siswa • {sch.teachers} Guru
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-[#1557D6] bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
                    {sch.plan}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-200">
                    {sch.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab !== "schools" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-[#172033] flex items-center gap-2">
              <Server className="w-4 h-4 text-[#1557D6]" />
              Status Infrastruktur Cloud & Database
            </h3>
            <div className="space-y-2 text-xs text-[#667085]">
              <div className="flex justify-between p-2.5 bg-[#F7F9FC] rounded-lg">
                <span>Database Schema:</span>
                <span className="font-bold text-[#172033]">Firestore Schema Ready</span>
              </div>
              <div className="flex justify-between p-2.5 bg-[#F7F9FC] rounded-lg">
                <span>Multi-Role RBAC:</span>
                <span className="font-bold text-[#172033]">7 Roles Enforced</span>
              </div>
              <div className="flex justify-between p-2.5 bg-[#F7F9FC] rounded-lg">
                <span>Level Separation:</span>
                <span className="font-bold text-[#172033]">PAUD, SD, SMP, SMA Guarded</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-[#172033] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600" />
              Sistem Lisensi & Trial 3 Hari
            </h3>
            <div className="space-y-2 text-xs text-[#667085]">
              <div className="flex justify-between p-2.5 bg-[#F7F9FC] rounded-lg">
                <span>Periode Trial:</span>
                <span className="font-bold text-[#172033]">3 Hari (72 Jam) Penuh</span>
              </div>
              <div className="flex justify-between p-2.5 bg-[#F7F9FC] rounded-lg">
                <span>Anti-Abuse Proteksi:</span>
                <span className="font-bold text-[#172033]">Aktif (Device Hash + Server Timestamp)</span>
              </div>
              <div className="flex justify-between p-2.5 bg-[#F7F9FC] rounded-lg">
                <span>Grace Period Transisi:</span>
                <span className="font-bold text-[#172033]">Auto Fallback to Free (No Data Loss)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
