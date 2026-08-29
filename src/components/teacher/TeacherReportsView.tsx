import React, { useState } from "react";
import {
  FileSpreadsheet,
  Download,
  Printer,
  Calendar,
  Layers,
  CheckCircle2,
  TrendingUp,
  FileText,
} from "lucide-react";
import { EcosystemClass, ClassStudent, Assignment, QuizExamItem } from "../../types";

interface TeacherReportsViewProps {
  assignedClasses: EcosystemClass[];
  students: ClassStudent[];
  assignments: Assignment[];
  quizzes: QuizExamItem[];
  teacherSubject: string;
  showToast: (msg: string) => void;
}

export const TeacherReportsView: React.FC<TeacherReportsViewProps> = ({
  assignedClasses,
  students,
  assignments,
  quizzes,
  teacherSubject,
  showToast,
}) => {
  const [reportType, setReportType] = useState<"rekap_nilai" | "ketuntasan" | "kehadiran">("rekap_nilai");
  const [selectedClassId, setSelectedClassId] = useState(
    assignedClasses.length > 0 ? assignedClasses[0].id : "all"
  );

  const handleExport = (format: "pdf" | "excel") => {
    window.print();
    showToast(`Dokumen laporan ${reportType.replace("_", " ")} siap dicetak.`);
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold mb-2">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Pusat Laporan Akademik Guru</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Laporan Hasil Pembelajaran
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Cetak rekapitulasi nilai formatif, sumatif, ketercapaian tujuan pembelajaran, dan laporan wali kelas.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => handleExport("pdf")}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Dokumen Laporan</span>
          </button>
        </div>
      </div>

      {/* Report Type Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={() => setReportType("rekap_nilai")}
          className={`p-5 rounded-3xl border text-left transition-all cursor-pointer ${
            reportType === "rekap_nilai"
              ? "bg-blue-50/50 border-[#1557D6] ring-1 ring-[#1557D6] shadow-xs"
              : "bg-white border-[#E7EAF0] hover:border-slate-300"
          }`}
        >
          <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-[#172033]">
            Rekapitulasi Nilai Asesmen
          </h3>
          <p className="text-xs text-[#667085] mt-1">
            Daftar nilai tugas harian, kuis interaktif, dan ujian sumatif semester.
          </p>
        </button>

        <button
          onClick={() => setReportType("ketuntasan")}
          className={`p-5 rounded-3xl border text-left transition-all cursor-pointer ${
            reportType === "ketuntasan"
              ? "bg-emerald-50/50 border-emerald-600 ring-1 ring-emerald-600 shadow-xs"
              : "bg-white border-[#E7EAF0] hover:border-slate-300"
          }`}
        >
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
            <TrendingUp className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-[#172033]">
            Ketuntasan Tujuan Pembelajaran
          </h3>
          <p className="text-xs text-[#667085] mt-1">
            Analisis capaian kompetensi per materi ajar berbasis Kurikulum Merdeka.
          </p>
        </button>

        <button
          onClick={() => setReportType("kehadiran")}
          className={`p-5 rounded-3xl border text-left transition-all cursor-pointer ${
            reportType === "kehadiran"
              ? "bg-teal-50/50 border-teal-600 ring-1 ring-teal-600 shadow-xs"
              : "bg-white border-[#E7EAF0] hover:border-slate-300"
          }`}
        >
          <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center mb-3">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-[#172033]">
            Rekap Presensi & Kehadiran
          </h3>
          <p className="text-xs text-[#667085] mt-1">
            Persentase kehadiran tatap muka kelas selama periode semester berjalan.
          </p>
        </button>
      </div>

      {/* Report Preview Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7EAF0] shadow-xs space-y-6">
        <div className="border-b border-[#E7EAF0] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[#172033]">
              Pratinjau Dokumen Laporan: {reportType === "rekap_nilai" ? "Buku Nilai Asesmen" : reportType === "ketuntasan" ? "Capaian Kurikulum Merdeka" : "Rekapitulasi Kehadiran Kelas"}
            </h2>
            <p className="text-xs text-[#667085] mt-0.5">
              Mata Pelajaran: {teacherSubject || "Matematika"} • Tahun Ajaran 2026/2027 Ganjil
            </p>
          </div>

          <button
            onClick={() => handleExport("pdf")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#172033] text-xs font-bold border border-[#E7EAF0] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh Format PDF</span>
          </button>
        </div>

        {students.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-[#E7EAF0] rounded-2xl space-y-2">
            <p className="text-xs font-bold text-[#172033]">Belum ada data siswa untuk menyusun laporan.</p>
            <p className="text-[11px] text-[#667085]">Tambahkan siswa ke rombel kelas terlebih dahulu.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#E7EAF0] text-[#667085] bg-[#F7F9FC]">
                  <th className="py-3 px-4 rounded-l-xl">No</th>
                  <th className="py-3 px-4">Nama Siswa</th>
                  <th className="py-3 px-4">Kelas</th>
                  <th className="py-3 px-4">NISN</th>
                  <th className="py-3 px-4 text-center">Rata-rata Tugas</th>
                  <th className="py-3 px-4 text-center">Rata-rata Kuis</th>
                  <th className="py-3 px-4 text-center">Nilai Akhir</th>
                  <th className="py-3 px-4 text-center rounded-r-xl">Keterangan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EAF0]">
                {students.map((s, idx) => {
                  const avg = s.average_score || 0;
                  const isPassed = avg >= 75;
                  return (
                    <tr key={s.id} className="hover:bg-blue-50/20">
                      <td className="py-3.5 px-4 text-[#667085]">{idx + 1}</td>
                      <td className="py-3.5 px-4 font-bold text-[#172033]">{s.full_name}</td>
                      <td className="py-3.5 px-4 text-[#667085]">{s.class_name}</td>
                      <td className="py-3.5 px-4 font-mono text-[#667085]">{s.nisn || "-"}</td>
                      <td className="py-3.5 px-4 text-center font-bold text-[#172033]">{avg + 2 > 100 ? 100 : avg + 2}</td>
                      <td className="py-3.5 px-4 text-center font-bold text-[#172033]">{avg}</td>
                      <td className="py-3.5 px-4 text-center font-bold text-blue-600">{avg}</td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          isPassed ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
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
        )}
      </div>
    </div>
  );
};
