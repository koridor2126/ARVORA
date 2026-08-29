import React, { useState } from "react";
import {
  BarChart3,
  Search,
  Filter,
  Download,
  Award,
  TrendingUp,
  Users,
  CheckCircle2,
  AlertCircle,
  Printer,
} from "lucide-react";
import { ClassStudent, EcosystemClass } from "../../types";

interface TeacherGradesViewProps {
  students: ClassStudent[];
  assignedClasses: EcosystemClass[];
  teacherSubject: string;
}

export const TeacherGradesView: React.FC<TeacherGradesViewProps> = ({
  students,
  assignedClasses,
  teacherSubject,
}) => {
  const [selectedClassFilter, setSelectedClassFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPredicateFilter, setSelectedPredicateFilter] = useState("all");

  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.nisn && s.nisn.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesClass = selectedClassFilter === "all" || s.class_id === selectedClassFilter;

    const avg = s.average_score || 0;
    const predicate = avg >= 85 ? "A" : avg >= 75 ? "B" : avg >= 60 ? "C" : "D";
    const matchesPredicate = selectedPredicateFilter === "all" || predicate === selectedPredicateFilter;

    return matchesSearch && matchesClass && matchesPredicate;
  });

  // Calculate Overall Class Average
  const totalScore = students.reduce((acc, s) => acc + (s.average_score || 0), 0);
  const classAvgScore = students.length > 0 ? Math.round(totalScore / students.length) : 0;
  const passedStudentsCount = students.filter((s) => (s.average_score || 0) >= 75).length;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#1557D6] text-xs font-bold mb-2">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Buku Nilai & Rekap Capaian</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Buku Nilai Akademik Siswa
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Rekapitulasi nilai tugas, kuis interaktif, asesmen sumatif, dan capaian kompetensi pembelajaran.
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#172033] font-bold text-xs border border-[#E7EAF0] shadow-xs transition-all cursor-pointer shrink-0"
        >
          <Printer className="w-4 h-4 text-[#667085]" />
          <span>Cetak / Unduh Rekap Nilai</span>
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-[#667085] uppercase">Rata-rata Keseluruhan</p>
            <p className="text-2xl font-bold text-[#172033] mt-0.5">{classAvgScore}</p>
            <p className="text-[10px] text-[#667085]">Skala 0 - 100</p>
          </div>
        </div>

        <div className="p-4 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-[#667085] uppercase">Tuntas Pembelajaran</p>
            <p className="text-2xl font-bold text-emerald-700 mt-0.5">
              {passedStudentsCount} / {students.length} Siswa
            </p>
            <p className="text-[10px] text-[#667085]">Nilai di atas KKM (75)</p>
          </div>
        </div>

        <div className="p-4 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-[#667085] uppercase">Perlu Remedial</p>
            <p className="text-2xl font-bold text-amber-700 mt-0.5">
              {students.length - passedStudentsCount} Siswa
            </p>
            <p className="text-[10px] text-[#667085]">Memerlukan bimbingan</p>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#98A2B3] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari siswa berdasarkan nama atau NISN..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E7EAF0] rounded-2xl text-xs text-[#172033] focus:outline-none focus:border-[#1557D6]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <select
            value={selectedClassFilter}
            onChange={(e) => setSelectedClassFilter(e.target.value)}
            className="px-3 py-2.5 bg-white border border-[#E7EAF0] rounded-2xl text-xs text-[#172033] font-medium focus:outline-none focus:border-[#1557D6]"
          >
            <option value="all">Semua Kelas</option>
            {assignedClasses.map((cls) => (
              <option key={cls.id} value={cls.id}>
                {cls.name}
              </option>
            ))}
          </select>

          <select
            value={selectedPredicateFilter}
            onChange={(e) => setSelectedPredicateFilter(e.target.value)}
            className="px-3 py-2.5 bg-white border border-[#E7EAF0] rounded-2xl text-xs text-[#172033] font-medium focus:outline-none focus:border-[#1557D6]"
          >
            <option value="all">Semua Predikat</option>
            <option value="A">Predikat A (Sangat Baik)</option>
            <option value="B">Predikat B (Baik)</option>
            <option value="C">Predikat C (Cukup)</option>
            <option value="D">Predikat D (Perlu Bimbingan)</option>
          </select>
        </div>
      </div>

      {/* Grade Table / Empty State */}
      {filteredStudents.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-[#E7EAF0] text-center max-w-md mx-auto space-y-3">
          <div className="w-14 h-14 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <BarChart3 className="w-7 h-7" />
          </div>
          <h3 className="text-sm font-bold text-[#172033]">
            {searchQuery ? "Siswa tidak ditemukan" : "Belum ada data nilai siswa."}
          </h3>
          <p className="text-xs text-[#667085]">
            Data nilai akan otomatis terakumulasi setelah siswa menyelesaikan tugas dan kuis yang Anda buat.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#E7EAF0] text-[#667085] bg-[#F7F9FC]">
                  <th className="py-3 px-4 rounded-l-xl">Nama Siswa</th>
                  <th className="py-3 px-4">Kelas</th>
                  <th className="py-3 px-4">NISN</th>
                  <th className="py-3 px-4 text-center">Tugas</th>
                  <th className="py-3 px-4 text-center">Kuis</th>
                  <th className="py-3 px-4 text-center">Nilai Akhir</th>
                  <th className="py-3 px-4 text-center">Predikat</th>
                  <th className="py-3 px-4 text-center rounded-r-xl">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EAF0]">
                {filteredStudents.map((s) => {
                  const avg = s.average_score || 0;
                  const isPassed = avg >= 75;
                  const predicate = avg >= 85 ? "A (Sangat Baik)" : avg >= 75 ? "B (Baik)" : avg >= 60 ? "C (Cukup)" : "D (Perlu Bimbingan)";

                  return (
                    <tr key={s.id} className="hover:bg-blue-50/20 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-[#172033]">
                        {s.full_name}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#667085]">
                        {s.class_name}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[#667085]">
                        {s.nisn || "-"}
                      </td>
                      <td className="py-3.5 px-4 text-center font-bold text-[#172033]">
                        {s.tasks_completed_count || 0}
                      </td>
                      <td className="py-3.5 px-4 text-center font-bold text-[#172033]">
                        {s.quizzes_completed_count || 0}
                      </td>
                      <td className="py-3.5 px-4 text-center font-bold text-blue-600 text-sm">
                        {avg}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          avg >= 75 ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}>
                          {predicate}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          isPassed ? "bg-blue-50 text-blue-700" : "bg-rose-50 text-rose-700"
                        }`}>
                          {isPassed ? "Tuntas" : "Remedial"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
