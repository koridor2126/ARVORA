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
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Search,
  Download,
} from "lucide-react";

export const SuperAdminDashboard: React.FC = () => {
  const {
    school,
    platformSchools,
    auditLogs,
    addPlatformSchool,
    deletePlatformSchool,
    addAuditLog,
    activeTab,
    setActiveTab,
    showToast,
  } = useApp();

  const [internalTab, setInternalTab] = useState<"platform" | "schools" | "ai_metrics" | "billing">("platform");

  // Determine current active tab
  const currentTab = 
    activeTab === "sekolah_nasional" ? "schools" :
    activeTab === "ai_analytics" ? "ai_metrics" :
    internalTab;

  // Add School Modal State
  const [isAddSchoolOpen, setIsAddSchoolOpen] = useState<boolean>(false);
  const [newSchoolName, setNewSchoolName] = useState<string>("");
  const [newSchoolNpsn, setNewSchoolNpsn] = useState<string>("");
  const [newSchoolProvince, setNewSchoolProvince] = useState<string>("Jawa Barat");
  const [newSchoolCity, setNewSchoolCity] = useState<string>("Bandung");
  const [newSchoolPlan, setNewSchoolPlan] = useState<"Enterprise Pro" | "Starter School" | "Standard">("Enterprise Pro");

  // Audit Search State
  const [auditSearch, setAuditSearch] = useState<string>("");

  const handleAddSchool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSchoolName.trim() || !newSchoolNpsn.trim()) return;

    addPlatformSchool({
      name: newSchoolName.trim(),
      npsn: newSchoolNpsn.trim(),
      province: newSchoolProvince,
      city: newSchoolCity,
      education_level: "smp",
      total_students: 0,
      total_teachers: 0,
      plan: newSchoolPlan,
      status: "Aktif",
      license_expires_at: "2027-12-31",
    });

    setIsAddSchoolOpen(false);
    setNewSchoolName("");
    setNewSchoolNpsn("");
  };

  const filteredLogs = auditLogs.filter((log) => {
    const q = (auditSearch || "").toLowerCase();
    return (
      log.action.toLowerCase().includes(q) ||
      log.actor_name.toLowerCase().includes(q) ||
      log.actor_role.toLowerCase().includes(q) ||
      log.target.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-5 pb-20 md:pb-8 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                Super Admin ARVORA
              </span>
              <span className="text-xs text-[#667085] font-semibold">
                Founder & Architect Console • By. Arvin Erlangga
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-display text-[#172033] mt-1.5">
              Pusat Kendali Ekosistem Nasional ARVORA
            </h1>
            <p className="text-xs text-[#667085] mt-0.5">
              Infrastruktur Terdistribusi Multi-Tenant • Pengawasan AI & Kemitraan Sekolah
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Sistem Operasional 100%
            </span>
            <button
              onClick={() => setIsAddSchoolOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-2xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Daftarkan Sekolah Mitra</span>
            </button>
          </div>
        </div>

        {/* 4 STATS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Sekolah Mitra Nasional</span>
              <Building className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-[#172033] mt-1">{platformSchools.length} Sekolah</div>
            <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Tersebar di berbagai provinsi</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>AI Token Ingestion</span>
              <Bot className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-bold text-[#172033] mt-1">1.8M Tokens</div>
            <div className="text-[10px] text-purple-600 font-semibold mt-0.5">Latency 240ms avg</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Total Audit Trail Log</span>
              <Activity className="w-4 h-4 text-[#1557D6]" />
            </div>
            <div className="text-2xl font-bold text-[#1557D6] mt-1">{auditLogs.length} Event</div>
            <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Immutable Security Log</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Status Server & Gateway</span>
              <Server className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-bold text-emerald-700 mt-1">99.99%</div>
            <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Zero Downtime Cloud</div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="bg-white p-1.5 rounded-2xl border border-[#E7EAF0] flex overflow-x-auto no-scrollbar shadow-2xs">
        {[
          { id: "platform", label: "Ringkasan Ekosistem Nasional" },
          { id: "schools", label: `Jaringan Sekolah Mitra (${platformSchools.length})` },
          { id: "ai_metrics", label: "Pengawasan Mentor AI & Audit Log" },
          { id: "billing", label: "Lisensi & Kebijakan Platform" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setInternalTab(tab.id as any);
              if (activeTab !== "beranda") {
                setActiveTab("beranda");
              }
            }}
            className={`px-4 py-2 text-xs font-bold rounded-xl shrink-0 transition-all cursor-pointer ${
              currentTab === tab.id
                ? "bg-[#1557D6] text-white shadow-2xs"
                : "text-[#667085] hover:text-[#172033]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: SCHOOLS */}
      {currentTab === "schools" && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#172033]">
              Daftar Sekolah Mitra Terdaftar
            </h3>
            <button
              onClick={() => setIsAddSchoolOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
            >
              <Plus className="w-3.5 h-3.5" />
              Daftarkan Sekolah Baru
            </button>
          </div>

          <div className="space-y-3">
            {platformSchools.map((sch) => (
              <div
                key={sch.id}
                className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#172033]">{sch.name}</span>
                    <span className="text-[10px] font-bold text-[#1557D6] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      NPSN: {sch.npsn}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#667085] mt-1">
                    Provinsi: {sch.province} • Kota: {sch.city} • Paket: {sch.plan}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                    {sch.status}
                  </span>
                  <button
                    onClick={() => deletePlatformSchool(sch.id)}
                    className="p-1.5 rounded-lg text-[#667085] hover:text-rose-600 hover:bg-rose-50"
                    title="Hapus Kemitraan"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: AI METRICS & AUDIT LOG */}
      {currentTab === "ai_metrics" && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-5">
          <div>
            <h3 className="text-sm font-bold text-[#172033]">
              Audit Trail & Aktivitas Sistem Nasional
            </h3>
            <p className="text-xs text-[#667085]">
              Log peristiwa keamanan, perubahan data, dan pemanfaatan sistem real-time.
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari aksi, actor, atau target log..."
              value={auditSearch}
              onChange={(e) => setAuditSearch(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl border border-[#E7EAF0] bg-[#F7F9FC] focus:bg-white"
            />
          </div>

          <div className="space-y-2">
            {filteredLogs.length > 0 ? (
              filteredLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-xs font-bold text-[#172033] flex items-center gap-2">
                      <span>{log.action}</span>
                      <span className="text-[10px] font-mono text-[#667085]">{log.timestamp}</span>
                    </div>
                    <div className="text-[11px] text-[#667085] mt-0.5">
                      Actor: <strong>{log.actor_name}</strong> ({log.actor_role}) • Target: {log.target} • IP: {log.ip_address}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 self-start sm:self-center">
                    {log.status}
                  </span>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-xs text-[#667085]">
                Tidak ada riwayat log yang sesuai dengan filter.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: PLATFORM & BILLING */}
      {(currentTab === "platform" || currentTab === "billing") && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-[#172033]">
            Kebijakan & Lisensi Platform Multi-Tenant ARVORA
          </h3>
          <p className="text-xs text-[#667085] leading-relaxed">
            ARVORA dirancang untuk sekolah berstandar Kurikulum Merdeka di seluruh Indonesia dengan arsitektur privasi data terisolasi, enkripsi end-to-end, dan pemantauan AI pedagogis terpusat.
          </p>
          <div className="pt-2 flex items-center gap-2">
            <button
              onClick={() => showToast("Laporan eksekutif platform nasional diekspor.")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#172033] text-white text-xs font-bold"
            >
              <Download className="w-3.5 h-3.5" />
              Unduh Rekap Ekosistem Nasional
            </button>
          </div>
        </div>
      )}

      {/* ADD SCHOOL MODAL */}
      {isAddSchoolOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#1557D6]" />
              Daftarkan Sekolah Mitra Baru
            </h3>
            <form onSubmit={handleAddSchool} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Nama Satuan Pendidikan</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: SMP Negeri 2 Bandung"
                  value={newSchoolName}
                  onChange={(e) => setNewSchoolName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">NPSN</label>
                <input
                  type="text"
                  required
                  placeholder="8 digit NPSN..."
                  value={newSchoolNpsn}
                  onChange={(e) => setNewSchoolNpsn(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Provinsi</label>
                  <input
                    type="text"
                    required
                    value={newSchoolProvince}
                    onChange={(e) => setNewSchoolProvince(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Kota/Kabupaten</label>
                  <input
                    type="text"
                    required
                    value={newSchoolCity}
                    onChange={(e) => setNewSchoolCity(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Paket Lisensi</label>
                <select
                  value={newSchoolPlan}
                  onChange={(e) => setNewSchoolPlan(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                >
                  <option value="Enterprise Pro">Enterprise Pro</option>
                  <option value="Starter School">Starter School</option>
                  <option value="Standard">Standard</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddSchoolOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
                >
                  Simpan Sekolah
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
