import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  GraduationCap,
  Search,
  Plus,
  Filter,
  Download,
  MoreHorizontal,
  Eye,
  Trash2,
  Edit2,
  Users,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";
import { TUAddStudentModal } from "./modals/TUAddStudentModal";
import { ClassStudent } from "../../types";

export const TUStudentsView: React.FC = () => {
  const {
    school,
    students,
    classes,
    deleteStudent,
    setActiveStudentDetail,
    addAuditLog,
    currentUser,
    showToast,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClassFilter, setSelectedClassFilter] = useState("all");
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);

  const schoolStudents = students.filter((s) => !s.school_id || s.school_id === school.id);

  const filteredStudents = schoolStudents.filter((s) => {
    const matchClass = selectedClassFilter === "all" || s.class_id === selectedClassFilter || s.class_name === selectedClassFilter;
    const query = searchQuery.trim().toLowerCase();
    const matchQuery =
      !query ||
      s.full_name.toLowerCase().includes(query) ||
      s.nisn.includes(query) ||
      s.class_name.toLowerCase().includes(query);
    return matchClass && matchQuery;
  });

  const handleDelete = (student: ClassStudent) => {
    if (confirm(`Apakah Anda yakin ingin menghapus data siswa ${student.full_name} (NISN: ${student.nisn})?`)) {
      deleteStudent(student.id);
      addAuditLog({
        actor_name: currentUser.full_name || "Staf Tata Usaha",
        actor_role: "Staf TU",
        action: `Hapus Data Siswa: ${student.full_name} (${student.class_name})`,
        target: `Buku Induk Siswa - NISN ${student.nisn}`,
        ip_address: "127.0.0.1",
        status: "WARNING",
      });
    }
  };

  const handleExportCSV = () => {
    const headers = ["No", "NISN", "Nama Lengkap", "Kelas", "Status", "Nama Orang Tua", "No HP Orang Tua", "Kode Pairing"];
    const rows = filteredStudents.map((s, idx) => [
      idx + 1,
      s.nisn,
      s.full_name,
      s.class_name,
      s.study_status,
      s.parent_name || "-",
      s.parent_phone || "-",
      s.pairing_code,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.map((val) => `"${val}"`).join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Buku_Induk_Siswa_${school.name.replace(/\s+/g, "_")}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast("Data siswa berhasil diekspor ke CSV.");
  };

  return (
    <div className="space-y-5 pb-20 md:pb-10 select-none">
      {/* Header Bar */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1557D6] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
              Buku Induk Sekolah
            </span>
            <span className="text-xs text-[#667085]">
              Total {schoolStudents.length} Siswa Terdaftar
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold font-display text-[#172033] mt-1.5">
            Data Master Siswa
          </h1>
          <p className="text-xs text-[#667085] mt-0.5">
            Kelola identitas, rombel, kode pairing wali murid, dan catatan induk {school.name}.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-center">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl border border-[#E7EAF0] bg-[#F7F9FC] hover:bg-slate-100 text-xs font-bold text-[#172033] transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <Download className="w-3.5 h-3.5 text-[#667085]" />
            <span>Ekspor CSV</span>
          </button>
          <button
            onClick={() => setIsAddStudentOpen(true)}
            className="px-4 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Siswa</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-[#667085] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari berdasarkan nama siswa, NISN, atau kelas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-[#F7F9FC] rounded-xl border border-[#E7EAF0] focus:bg-white focus:outline-none focus:border-[#1557D6]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[#667085] shrink-0" />
          <select
            value={selectedClassFilter}
            onChange={(e) => setSelectedClassFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-[#F7F9FC] rounded-xl border border-[#E7EAF0] focus:bg-white focus:outline-none focus:border-[#1557D6] font-semibold text-[#172033] w-full sm:w-auto"
          >
            <option value="all">Semua Rombel ({schoolStudents.length})</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.grade})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Students Table / Grid */}
      {filteredStudents.length > 0 ? (
        <div className="bg-white rounded-3xl border border-[#E7EAF0] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F7F9FC] border-b border-[#E7EAF0] text-[#667085] text-[11px] font-bold uppercase tracking-wider">
                  <th className="py-3.5 px-4">Siswa</th>
                  <th className="py-3.5 px-4">NISN</th>
                  <th className="py-3.5 px-4">Rombel</th>
                  <th className="py-3.5 px-4">Wali Murid</th>
                  <th className="py-3.5 px-4">Kode Pairing</th>
                  <th className="py-3.5 px-4 text-center">Status</th>
                  <th className="py-3.5 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EAF0]">
                {filteredStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="hover:bg-[#F7F9FC]/80 transition-colors group"
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-2xl bg-blue-50 text-[#1557D6] flex items-center justify-center font-bold text-xs shrink-0 border border-blue-100">
                          {student.full_name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-bold text-[#172033] group-hover:text-[#1557D6] transition-colors">
                            {student.full_name}
                          </div>
                          <div className="text-[10px] text-[#667085]">
                            Kehadiran: {student.attendance_rate}%
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-mono font-semibold text-[#172033]">
                      {student.nisn}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#1557D6] font-semibold text-[11px] border border-blue-100">
                        {student.class_name}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      {student.parent_name ? (
                        <div>
                          <div className="font-semibold text-[#172033] flex items-center gap-1">
                            <HeartHandshake className="w-3 h-3 text-purple-600" />
                            <span>{student.parent_name}</span>
                          </div>
                          <div className="text-[10px] text-[#667085]">{student.parent_phone || "-"}</div>
                        </div>
                      ) : (
                        <span className="text-[#667085] italic text-[11px]">Belum terhubung</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-mono text-[11px] bg-slate-100 px-2 py-0.5 rounded border border-slate-200 text-[#172033] font-bold">
                        {student.pairing_code}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {student.study_status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setActiveStudentDetail(student)}
                          className="p-1.5 rounded-lg text-[#667085] hover:text-[#1557D6] hover:bg-blue-50 transition-colors cursor-pointer"
                          title="Lihat Profil Siswa"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(student)}
                          className="p-1.5 rounded-lg text-[#667085] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          title="Hapus Siswa"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white p-12 rounded-3xl border border-[#E7EAF0] text-center space-y-3 shadow-xs">
          <GraduationCap className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-[#172033]">Data Siswa Tidak Ditemukan</h3>
          <p className="text-xs text-[#667085] max-w-sm mx-auto">
            Tidak ada siswa yang sesuai dengan filter atau kata kunci pencarian.
          </p>
          <button
            onClick={() => setIsAddStudentOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Siswa Baru</span>
          </button>
        </div>
      )}

      {/* Add Student Modal */}
      <TUAddStudentModal
        isOpen={isAddStudentOpen}
        onClose={() => setIsAddStudentOpen(false)}
      />
    </div>
  );
};
