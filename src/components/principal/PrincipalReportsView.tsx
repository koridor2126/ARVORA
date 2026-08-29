import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  FileSpreadsheet,
  Download,
  Printer,
  FileText,
  Users,
  GraduationCap,
  Activity,
  CheckCircle2,
  BookOpen,
} from "lucide-react";

export const PrincipalReportsView: React.FC = () => {
  const { school, students, classes, staffMembers, assignments, quizzesExams, teacherModules } = useApp();

  const [selectedReportType, setSelectedReportType] = useState<"siswa" | "guru" | "akademik" | "aktivitas">("siswa");

  // School isolation
  const schoolStudents = students.filter((s) => !s.school_id || s.school_id === school.id);
  const schoolClasses = classes.filter((c) => !c.school_id || c.school_id === school.id);
  const schoolTeachers = staffMembers.filter(
    (st) =>
      (!st.school_id || st.school_id === school.id) &&
      (st.role === "guru" || st.role_title?.toLowerCase().includes("guru"))
  );
  const schoolAssignments = assignments.filter((a) => !a.school_id || a.school_id === school.id);
  const schoolQuizzes = quizzesExams.filter((q) => !q.school_id || q.school_id === school.id);

  // Generate real CSV Download
  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    let filename = `Laporan_${selectedReportType}_${school.name.replace(/\s+/g, "_")}_${new Date().toISOString().slice(0, 10)}.csv`;

    if (selectedReportType === "siswa") {
      csvContent += "No,Nama Siswa,NISN,Kelas,Rata-rata Nilai,Progres Belajar,Status Belajar,Wali Terhubung\r\n";
      schoolStudents.forEach((s, idx) => {
        csvContent += `"${idx + 1}","${s.full_name}","${s.nisn}","${s.class_name}","${s.average_score || 0}","${s.overall_progress || 0}%","${s.study_status}","${s.parent_linked ? "Ya" : "Tidak"}"\r\n`;
      });
    } else if (selectedReportType === "guru") {
      csvContent += "No,Nama Guru,NIP,Jabatan,Email,Telepon,Status\r\n";
      schoolTeachers.forEach((t, idx) => {
        csvContent += `"${idx + 1}","${t.full_name || t.name}","${t.nip || "-"}","${t.role_title}","${t.email || "-"}","${t.phone || "-"}","${t.status}"\r\n`;
      });
    } else if (selectedReportType === "akademik") {
      csvContent += "No,Nama Rombel,Tingkat,Wali Kelas,Jumlah Siswa,Rata-rata Nilai,Ketuntasan Tugas\r\n";
      schoolClasses.forEach((c, idx) => {
        const cStudents = schoolStudents.filter((s) => s.class_id === c.id || s.class_name === c.name);
        const avg = cStudents.length > 0 ? (cStudents.reduce((acc, s) => acc + (s.average_score || 0), 0) / cStudents.length).toFixed(1) : "0";
        csvContent += `"${idx + 1}","${c.name}","${c.grade}","${c.homeroom_teacher || "-"}","${cStudents.length}","${avg}","${c.task_completion_rate || 0}%"\r\n`;
      });
    } else {
      csvContent += "No,Judul Tugas/Kuis,Tipe,Kelas,Mata Pelajaran,Pendidik,Terkumpul\r\n";
      schoolAssignments.forEach((a, idx) => {
        csvContent += `"${idx + 1}","${a.title}","Tugas","${a.class_name}","${a.subject}","${a.teacher_name}","${a.submitted_count || 0}"\r\n`;
      });
      schoolQuizzes.forEach((q, idx) => {
        csvContent += `"${schoolAssignments.length + idx + 1}","${q.title}","Kuis/Ujian","${q.class_name}","${q.subject}","-","Rata: ${q.average_score || 0}"\r\n`;
      });
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Generate real Print / PDF window
  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0]">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-[#172033] flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-teal-600" />
            <span>Pusat Laporan Eksekutif & Ekspor Data</span>
          </h1>
          <p className="text-xs text-[#667085] mt-1">
            Unduh rekapitulasi data resmi untuk keperluan evaluasi dinas, yayasan, dan arsip sekolah
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Ekspor Excel/CSV</span>
          </button>
          <button
            onClick={handlePrintPDF}
            className="px-4 py-2.5 rounded-2xl bg-[#172033] hover:bg-[#24314A] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / PDF</span>
          </button>
        </div>
      </div>

      {/* Category selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { id: "siswa", label: "Laporan Siswa", icon: GraduationCap, count: `${schoolStudents.length} Data` },
          { id: "guru", label: "Laporan Guru", icon: Users, count: `${schoolTeachers.length} Data` },
          { id: "akademik", label: "Laporan Rombel & Nilai", icon: BookOpen, count: `${schoolClasses.length} Rombel` },
          { id: "aktivitas", label: "Laporan Pembelajaran", icon: Activity, count: `${schoolAssignments.length + schoolQuizzes.length} Sesi` },
        ].map((item) => {
          const Icon = item.icon;
          const isSelected = selectedReportType === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setSelectedReportType(item.id as any)}
              className={`p-4 rounded-3xl border text-left transition-all cursor-pointer ${
                isSelected
                  ? "bg-teal-50/70 border-teal-500 shadow-xs"
                  : "bg-white border-[#E7EAF0] hover:border-teal-300"
              }`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${isSelected ? "bg-teal-600 text-white" : "bg-[#F7F9FC] text-[#667085]"}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className={`text-xs font-bold ${isSelected ? "text-teal-900" : "text-[#172033]"}`}>
                {item.label}
              </div>
              <div className="text-[11px] text-[#667085] mt-0.5">{item.count}</div>
            </button>
          );
        })}
      </div>

      {/* Report Preview Table */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] overflow-hidden shadow-xs p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[#E7EAF0] pb-3">
          <div>
            <h3 className="text-sm font-bold text-[#172033]">
              Pratinjau Data Laporan: {selectedReportType.toUpperCase()}
            </h3>
            <p className="text-xs text-[#667085]">
              Institusi: {school.name} (NPSN: {school.npsn || "-"}) • Tahun Ajaran {school.academic_year || "2024/2025"}
            </p>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F7F9FC] text-[#667085] border border-[#E7EAF0]">
            Format Terstandarisasi
          </span>
        </div>

        {/* Dynamic Table Preview */}
        {selectedReportType === "siswa" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F9FC] text-[#667085] font-bold">
                <tr>
                  <th className="p-3">No</th>
                  <th className="p-3">Nama Siswa</th>
                  <th className="p-3">NISN</th>
                  <th className="p-3">Kelas</th>
                  <th className="p-3 text-center">Rata-rata Nilai</th>
                  <th className="p-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EAF0]">
                {schoolStudents.map((s, idx) => (
                  <tr key={s.id}>
                    <td className="p-3 text-[#667085]">{idx + 1}</td>
                    <td className="p-3 font-bold text-[#172033]">{s.full_name}</td>
                    <td className="p-3">{s.nisn}</td>
                    <td className="p-3">{s.class_name}</td>
                    <td className="p-3 text-center font-bold text-emerald-700">
                      {s.average_score > 0 ? s.average_score.toFixed(1) : "0"}
                    </td>
                    <td className="p-3 text-center">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                        {s.study_status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selectedReportType === "guru" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F9FC] text-[#667085] font-bold">
                <tr>
                  <th className="p-3">No</th>
                  <th className="p-3">Nama Pendidik</th>
                  <th className="p-3">NIP</th>
                  <th className="p-3">Jabatan / Mapel</th>
                  <th className="p-3">Kontak Email / Telp</th>
                  <th className="p-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EAF0]">
                {schoolTeachers.map((t, idx) => (
                  <tr key={t.id}>
                    <td className="p-3 text-[#667085]">{idx + 1}</td>
                    <td className="p-3 font-bold text-[#172033]">{t.full_name || t.name}</td>
                    <td className="p-3">{t.nip || "-"}</td>
                    <td className="p-3">{t.role_title}</td>
                    <td className="p-3 text-[#667085]">{t.email || t.phone || "-"}</td>
                    <td className="p-3 text-center">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                        {t.status === "active" ? "Aktif" : "Non-Aktif"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selectedReportType === "akademik" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F9FC] text-[#667085] font-bold">
                <tr>
                  <th className="p-3">No</th>
                  <th className="p-3">Nama Rombel</th>
                  <th className="p-3">Tingkat</th>
                  <th className="p-3">Wali Kelas</th>
                  <th className="p-3 text-center">Rata-rata Nilai</th>
                  <th className="p-3 text-center">Ketuntasan Tugas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EAF0]">
                {schoolClasses.map((c, idx) => {
                  const cStudents = schoolStudents.filter((s) => s.class_id === c.id || s.class_name === c.name);
                  const avg = cStudents.length > 0 ? (cStudents.reduce((acc, s) => acc + (s.average_score || 0), 0) / cStudents.length).toFixed(1) : "0";
                  return (
                    <tr key={c.id}>
                      <td className="p-3 text-[#667085]">{idx + 1}</td>
                      <td className="p-3 font-bold text-[#172033]">{c.name}</td>
                      <td className="p-3">{c.grade}</td>
                      <td className="p-3">{c.homeroom_teacher || "-"}</td>
                      <td className="p-3 text-center font-bold text-emerald-700">{avg}</td>
                      <td className="p-3 text-center font-bold text-[#1557D6]">{c.task_completion_rate || 0}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {selectedReportType === "aktivitas" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F9FC] text-[#667085] font-bold">
                <tr>
                  <th className="p-3">No</th>
                  <th className="p-3">Judul Sesi / Penugasan</th>
                  <th className="p-3">Tipe</th>
                  <th className="p-3">Kelas</th>
                  <th className="p-3">Mata Pelajaran</th>
                  <th className="p-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EAF0]">
                {schoolAssignments.map((a, idx) => (
                  <tr key={a.id}>
                    <td className="p-3 text-[#667085]">{idx + 1}</td>
                    <td className="p-3 font-bold text-[#172033]">{a.title}</td>
                    <td className="p-3 text-[#1557D6] font-bold">Tugas</td>
                    <td className="p-3">{a.class_name}</td>
                    <td className="p-3">{a.subject}</td>
                    <td className="p-3 text-center">{a.submitted_count || 0} Terkumpul</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
