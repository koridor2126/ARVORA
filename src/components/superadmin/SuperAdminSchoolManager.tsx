import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { PlatformRegisteredSchool, EducationLevel } from "../../types";
import {
  Building,
  Search,
  Plus,
  Trash2,
  Edit,
  CheckCircle2,
  MapPin,
  Users,
  GraduationCap,
  Calendar,
  X,
} from "lucide-react";

export const SuperAdminSchoolManager: React.FC = () => {
  const {
    platformSchools,
    addPlatformSchool,
    deletePlatformSchool,
    showToast,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form State
  const [schoolName, setSchoolName] = useState("");
  const [npsn, setNpsn] = useState("");
  const [province, setProvince] = useState("Jawa Barat");
  const [city, setCity] = useState("Bandung");
  const [level, setLevel] = useState<EducationLevel>("smp");
  const [plan, setPlan] = useState<"Enterprise Pro" | "Starter School" | "Standard">("Enterprise Pro");

  const handleAddSchool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schoolName.trim() || !npsn.trim()) {
      showToast("Nama sekolah dan NPSN wajib diisi.");
      return;
    }

    addPlatformSchool({
      name: schoolName.trim(),
      npsn: npsn.trim(),
      province,
      city,
      education_level: level,
      total_students: 0,
      total_teachers: 0,
      plan,
      status: "Aktif",
      license_expires_at: "2027-12-31",
    });

    setIsAddModalOpen(false);
    setSchoolName("");
    setNpsn("");
    showToast(`✓ Sekolah ${schoolName} berhasil didaftarkan.`);
  };

  const filteredSchools = platformSchools.filter((s) => {
    const q = searchQuery.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.npsn.toLowerCase().includes(q) ||
      s.city.toLowerCase().includes(q) ||
      s.province.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
              MANAJEMEN SEKOLAH
            </span>
            <span className="text-xs text-slate-500 font-semibold">
              {platformSchools.length} Institusi Terdaftar
            </span>
          </div>
          <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
            Sekolah & Institusi Mitra Ekosistem
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Integrasi multi-tenant, lisensi institusional, dan pengaturan tenancy sekolah.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-2xs transition-colors shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Daftarkan Sekolah Baru</span>
        </button>
      </div>

      {/* SEARCH */}
      <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari sekolah berdasarkan nama, NPSN, atau kota/kabupaten..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9.5 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1557D6]/20 focus:border-[#1557D6]"
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Institusi Sekolah</th>
                <th className="py-3 px-4">NPSN</th>
                <th className="py-3 px-4">Wilayah</th>
                <th className="py-3 px-4">Jenjang</th>
                <th className="py-3 px-4">Paket Lisensi</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredSchools.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    <Building className="w-8 h-8 mx-auto text-slate-300 mb-2" />
                    <p className="font-semibold">Belum ada data sekolah mitra.</p>
                  </td>
                </tr>
              ) : (
                filteredSchools.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      {s.name}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-600 text-[11px]">
                      {s.npsn}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {s.city}, {s.province}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="uppercase font-bold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px]">
                        {s.education_level}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-purple-700">
                      {s.plan}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {s.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => {
                          if (window.confirm(`Hapus sekolah ${s.name}?`)) {
                            deletePlatformSchool(s.id);
                          }
                        }}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Hapus Sekolah"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL: ADD SCHOOL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 font-display">
                Daftarkan Sekolah Baru
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSchool} className="space-y-4 mt-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Nama Sekolah / Institusi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="SMP Negeri 1 Bandung"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#1557D6]"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Nomor Pokok Sekolah Nasional (NPSN) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="20219876"
                  value={npsn}
                  onChange={(e) => setNpsn(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#1557D6]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Kota / Kabupaten</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Provinsi</label>
                  <input
                    type="text"
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Jenjang Pendidikan</label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold"
                  >
                    <option value="paud">PAUD / TK</option>
                    <option value="sd">SD / MI</option>
                    <option value="smp">SMP / MTs</option>
                    <option value="sma">SMA / SMK</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Paket Lisensi</label>
                  <select
                    value={plan}
                    onChange={(e) => setPlan(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold"
                  >
                    <option value="Enterprise Pro">Enterprise Pro</option>
                    <option value="Starter School">Starter School</option>
                    <option value="Standard">Standard</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white font-bold shadow-2xs"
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
