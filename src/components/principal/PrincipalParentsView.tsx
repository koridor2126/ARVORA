import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  HeartHandshake,
  Users,
  Search,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Phone,
  Mail,
  GraduationCap,
} from "lucide-react";

export const PrincipalParentsView: React.FC = () => {
  const { school, students, parentLinks } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [filterLinked, setFilterLinked] = useState<"all" | "linked" | "unlinked">("all");

  const schoolStudents = students.filter((s) => !s.school_id || s.school_id === school.id);

  // Linked students count
  const linkedStudents = schoolStudents.filter((s) => s.parent_linked);
  const unlinkedStudents = schoolStudents.filter((s) => !s.parent_linked);

  const totalParentsEstimated = new Set(
    schoolStudents.filter((s) => s.parent_name).map((s) => s.parent_name)
  ).size;

  const filteredStudents = schoolStudents.filter((s) => {
    const matchSearch =
      searchQuery === "" ||
      s.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.nisn.includes(searchQuery) ||
      (s.parent_name && s.parent_name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (s.pairing_code && s.pairing_code.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchLink =
      filterLinked === "all" ||
      (filterLinked === "linked" && s.parent_linked) ||
      (filterLinked === "unlinked" && !s.parent_linked);

    return matchSearch && matchLink;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0]">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-[#172033] flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-rose-600" />
            <span>Kemitraan & Monitoring Orang Tua / Wali</span>
          </h1>
          <p className="text-xs text-[#667085] mt-1">
            Pantau partisipasi orang tua dalam mendampingi belajar siswa dan status pairing akun keluarga
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-2xl bg-rose-50 text-rose-700 text-xs font-bold border border-rose-200">
            {linkedStudents.length} dari {schoolStudents.length} Anak Terhubung
          </span>
        </div>
      </div>

      {/* KPI Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
          <div className="text-xs font-bold text-[#667085] uppercase">Total Siswa</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#172033] mt-1">
            {schoolStudents.length}
          </div>
          <div className="text-[11px] text-[#667085] mt-1">Siswa terdaftar</div>
        </div>

        <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
          <div className="text-xs font-bold text-[#667085] uppercase">Anak Terhubung</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 mt-1">
            {linkedStudents.length}
          </div>
          <div className="text-[11px] text-[#667085] mt-1">
            {schoolStudents.length > 0
              ? `${Math.round((linkedStudents.length / schoolStudents.length) * 100)}% terhubung`
              : "0%"}
          </div>
        </div>

        <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
          <div className="text-xs font-bold text-[#667085] uppercase">Belum Terhubung</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 mt-1">
            {unlinkedStudents.length}
          </div>
          <div className="text-[11px] text-[#667085] mt-1">Perlu sosialisasi kode pairing</div>
        </div>

        <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
          <div className="text-xs font-bold text-[#667085] uppercase">Wali Terverifikasi</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#1557D6] mt-1">
            {totalParentsEstimated}
          </div>
          <div className="text-[11px] text-[#667085] mt-1">Akun orang tua unik</div>
        </div>
      </div>

      {/* Filters */}
      <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama siswa, wali, NISN, atau kode pairing..."
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-[#E7EAF0] text-xs text-[#172033] placeholder:text-[#667085] focus:outline-hidden focus:border-rose-600 bg-[#F7F9FC]"
            />
          </div>

          <div>
            <select
              value={filterLinked}
              onChange={(e) => setFilterLinked(e.target.value as any)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#E7EAF0] text-xs text-[#172033] bg-[#F7F9FC] focus:outline-hidden focus:border-rose-600"
            >
              <option value="all">Semua Status Kemitraan</option>
              <option value="linked">Hanya yang Sudah Terhubung</option>
              <option value="unlinked">Belum Terhubung (Kode Aktif)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Parent-Student List */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] overflow-hidden shadow-xs">
        {filteredStudents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F9FC] border-b border-[#E7EAF0] text-[#667085] font-bold">
                <tr>
                  <th className="py-3.5 px-4 sm:px-6">Nama Siswa</th>
                  <th className="py-3.5 px-4">Kelas / NISN</th>
                  <th className="py-3.5 px-4">Kode Pairing Siswa</th>
                  <th className="py-3.5 px-4">Nama Orang Tua / Wali</th>
                  <th className="py-3.5 px-4 text-center">Status Hubungan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EAF0]">
                {filteredStudents.map((s) => (
                  <tr key={s.id} className="hover:bg-[#F7F9FC]/60 transition-colors">
                    <td className="py-3.5 px-4 sm:px-6 font-bold text-[#172033]">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-rose-50 text-rose-700 font-bold flex items-center justify-center shrink-0 border border-rose-100">
                          {s.full_name.charAt(0)}
                        </div>
                        <span>{s.full_name}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#172033]">{s.class_name}</div>
                      <div className="text-[10px] text-[#667085]">NISN: {s.nisn}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-mono text-xs font-bold text-purple-700 bg-purple-50 px-2 py-1 rounded-md border border-purple-200">
                        {s.pairing_code}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      {s.parent_name ? (
                        <div>
                          <span className="font-bold text-[#172033]">{s.parent_name}</span>
                          {s.parent_phone && (
                            <span className="text-[10px] text-[#667085] block">{s.parent_phone}</span>
                          )}
                        </div>
                      ) : (
                        <span className="text-[#667085] italic text-[11px]">Belum ada data orang tua</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          s.parent_linked
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {s.parent_linked ? (
                          <>
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>Terhubung</span>
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-3 h-3 text-amber-600" />
                            <span>Menunggu Pairing</span>
                          </>
                        )}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-10 text-center space-y-2">
            <HeartHandshake className="w-10 h-10 text-[#667085] mx-auto opacity-40" />
            <h4 className="text-sm font-bold text-[#172033]">
              Tidak ada data orang tua/siswa yang sesuai.
            </h4>
            <p className="text-xs text-[#667085]">
              Gunakan kode pairing masing-masing siswa untuk menghubungkan akun orang tua.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
