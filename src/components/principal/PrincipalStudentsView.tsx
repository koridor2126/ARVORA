import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { ClassStudent } from "../../types";
import {
  GraduationCap,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  AlertCircle,
  Clock,
  UserCheck,
  ChevronRight,
} from "lucide-react";
import { StudentAcademicProfileModal } from "./StudentAcademicProfileModal";

export const PrincipalStudentsView: React.FC = () => {
  const { school, students, classes } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClass, setSelectedClass] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [activeStudentModal, setActiveStudentModal] = useState<ClassStudent | null>(null);

  // School isolation
  const schoolStudents = students.filter((s) => !s.school_id || s.school_id === school.id);
  const schoolClasses = classes.filter((c) => !c.school_id || c.school_id === school.id);

  // Filter students based on search, class, and study status
  const filteredStudents = schoolStudents.filter((s) => {
    const matchSearch =
      searchQuery === "" ||
      s.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.nisn.includes(searchQuery) ||
      (s.pairing_code && s.pairing_code.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchClass =
      selectedClass === "all" || s.class_id === selectedClass || s.class_name === selectedClass;

    const matchStatus =
      selectedStatus === "all" || s.study_status === selectedStatus;

    return matchSearch && matchClass && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0]">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-[#172033] flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-[#1557D6]" />
            <span>Monitoring Siswa Sekolah</span>
          </h1>
          <p className="text-xs text-[#667085] mt-1">
            Pantau perkembangan akademik, keaktifan belajar, dan status pendampingan seluruh siswa
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-2xl bg-blue-50 text-[#1557D6] text-xs font-bold border border-blue-200">
            {filteredStudents.length} dari {schoolStudents.length} Siswa Terdaftar
          </span>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0] space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Search Input */}
          <div className="relative sm:col-span-1">
            <Search className="w-4 h-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama, NISN, atau kode..."
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-[#E7EAF0] text-xs text-[#172033] placeholder:text-[#667085] focus:outline-hidden focus:border-[#1557D6] bg-[#F7F9FC]"
            />
          </div>

          {/* Class Filter */}
          <div>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#E7EAF0] text-xs text-[#172033] bg-[#F7F9FC] focus:outline-hidden focus:border-[#1557D6]"
            >
              <option value="all">Semua Rombongan Belajar</option>
              {schoolClasses.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.name} ({cls.grade})
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#E7EAF0] text-xs text-[#172033] bg-[#F7F9FC] focus:outline-hidden focus:border-[#1557D6]"
            >
              <option value="all">Semua Status Belajar</option>
              <option value="Aktif Belajar">Aktif Belajar</option>
              <option value="Selesai Tugas">Selesai Tugas</option>
              <option value="Perlu Bimbingan">Perlu Bimbingan</option>
              <option value="Offline">Offline</option>
            </select>
          </div>
        </div>
      </div>

      {/* Student List */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] overflow-hidden shadow-xs">
        {filteredStudents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F9FC] border-b border-[#E7EAF0] text-[#667085] font-bold">
                <tr>
                  <th className="py-3.5 px-4 sm:px-6">Nama Siswa / NISN</th>
                  <th className="py-3.5 px-4">Kelas</th>
                  <th className="py-3.5 px-4 text-center">Rata-rata Nilai</th>
                  <th className="py-3.5 px-4 text-center">Progres Belajar</th>
                  <th className="py-3.5 px-4 text-center">Status Belajar</th>
                  <th className="py-3.5 px-4 text-center">Wali Murid</th>
                  <th className="py-3.5 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EAF0]">
                {filteredStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="hover:bg-[#F7F9FC]/60 transition-colors group cursor-pointer"
                    onClick={() => setActiveStudentModal(student)}
                  >
                    <td className="py-3.5 px-4 sm:px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-[#1557D6] font-bold flex items-center justify-center shrink-0">
                          {student.full_name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-[#172033] group-hover:text-[#1557D6] transition-colors">
                            {student.full_name}
                          </div>
                          <div className="text-[11px] text-[#667085]">
                            NISN: {student.nisn} • Pairing: <span className="font-mono text-purple-700">{student.pairing_code}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-blue-50 text-[#1557D6] border border-blue-200">
                        {student.class_name}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center font-bold text-emerald-700">
                      {student.average_score > 0 ? student.average_score.toFixed(1) : "0"}
                      <span className="text-[10px] text-[#667085] font-normal"> /100</span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <div className="inline-flex items-center gap-2">
                        <span className="font-bold text-[#1557D6]">{student.overall_progress || 0}%</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          student.study_status === "Aktif Belajar"
                            ? "bg-emerald-100 text-emerald-700"
                            : student.study_status === "Perlu Bimbingan"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {student.study_status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          student.parent_linked
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {student.parent_linked ? "Terhubung" : "Belum"}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveStudentModal(student);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-[#1557D6] text-[#1557D6] hover:text-white text-[11px] font-bold transition-all inline-flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Detail</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-10 text-center space-y-2">
            <GraduationCap className="w-10 h-10 text-[#667085] mx-auto opacity-40" />
            <h4 className="text-sm font-bold text-[#172033]">
              {searchQuery || selectedClass !== "all" || selectedStatus !== "all"
                ? "Tidak ada siswa yang sesuai dengan filter."
                : "Belum ada data siswa terdaftar di sekolah ini."}
            </h4>
            <p className="text-xs text-[#667085]">
              {searchQuery || selectedClass !== "all" || selectedStatus !== "all"
                ? "Coba ubah kata kunci pencarian atau sesuaikan filter."
                : "Data siswa akan otomatis tampil saat rombel diisi melalui manajemen sekolah."}
            </p>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {activeStudentModal && (
        <StudentAcademicProfileModal
          student={activeStudentModal}
          onClose={() => setActiveStudentModal(null)}
        />
      )}
    </div>
  );
};
