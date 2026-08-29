import React from "react";
import { useApp } from "../../context/AppContext";
import {
  BookOpen,
  Calendar,
  Layers,
  GraduationCap,
  Users,
  CheckCircle2,
  Clock,
  School,
  FileText,
} from "lucide-react";

export const PrincipalAcademicView: React.FC = () => {
  const { school, classes, staffMembers, subjects, teacherModules } = useApp();

  const schoolClasses = classes.filter((c) => !c.school_id || c.school_id === school.id);
  const schoolTeachers = staffMembers.filter(
    (st) =>
      (!st.school_id || st.school_id === school.id) &&
      (st.role === "guru" || st.role_title?.toLowerCase().includes("guru"))
  );
  const schoolModules = teacherModules.filter((m) => !m.school_id || m.school_id === school.id);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0]">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-[#172033] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#1557D6]" />
            <span>Struktur Kurikulum & Akademik Sekolah</span>
          </h1>
          <p className="text-xs text-[#667085] mt-1">
            Pengawasan struktur mata pelajaran, kurikulum operasional, dan alokasi guru pengampu
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-2xl bg-blue-50 text-[#1557D6] text-xs font-bold border border-blue-200">
            Kurikulum Merdeka (Nasional)
          </span>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
          <div className="text-xs font-bold text-[#667085] uppercase">Tahun Pelajaran</div>
          <div className="text-xl sm:text-2xl font-extrabold text-[#172033] mt-1">
            {school.academic_year || "2024/2025"}
          </div>
          <div className="text-[11px] text-purple-700 font-bold mt-1">
            {school.semester || "Semester 1 (Ganjil)"}
          </div>
        </div>

        <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
          <div className="text-xs font-bold text-[#667085] uppercase">Total Mata Pelajaran</div>
          <div className="text-xl sm:text-2xl font-extrabold text-[#1557D6] mt-1">
            {subjects.length > 0 ? subjects.length : 8} Mapel
          </div>
          <div className="text-[11px] text-[#667085] mt-1">Muatan Nasional & Pilihan</div>
        </div>

        <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
          <div className="text-xs font-bold text-[#667085] uppercase">Rombongan Belajar</div>
          <div className="text-xl sm:text-2xl font-extrabold text-emerald-700 mt-1">
            {schoolClasses.length} Rombel
          </div>
          <div className="text-[11px] text-[#667085] mt-1">Seluruh jenjang aktif</div>
        </div>

        <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
          <div className="text-xs font-bold text-[#667085] uppercase">Modul Digital Terbit</div>
          <div className="text-xl sm:text-2xl font-extrabold text-amber-600 mt-1">
            {schoolModules.length} Modul
          </div>
          <div className="text-[11px] text-[#667085] mt-1">Materi terunggah</div>
        </div>
      </div>

      {/* Mata Pelajaran & Tenaga Pengampu Directory */}
      <div className="p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0] space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#1557D6]" />
            <span>Struktur Mata Pelajaran & Alokasi Pengampu</span>
          </h3>
          <span className="text-xs text-[#667085]">Status Beban Pengajar</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {(subjects.length > 0
            ? subjects
            : [
                { id: "mat", name: "Matematika", icon: "📐" },
                { id: "ipa", name: "Ilmu Pengetahuan Alam (IPA)", icon: "🔬" },
                { id: "ips", name: "Ilmu Pengetahuan Sosial (IPS)", icon: "🌏" },
                { id: "bin", name: "Bahasa Indonesia", icon: "📖" },
                { id: "bing", name: "Bahasa Inggris", icon: "💬" },
                { id: "inf", name: "Informatika & Komputasi", icon: "💻" },
                { id: "ppkn", name: "Pendidikan Pancasila", icon: "🇮🇩" },
                { id: "pai", name: "Pendidikan Agama & Budi Pekerti", icon: "✨" },
              ]
          ).map((subj: any, i) => {
            // Find teachers teaching this subject
            const assignedTeachers = schoolTeachers.filter(
              (t) =>
                (t.role_title && t.role_title.toLowerCase().includes(subj.name.toLowerCase())) ||
                (t.subjects && t.subjects.includes(subj.name))
            );

            return (
              <div
                key={subj.id || i}
                className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC]/60 hover:bg-[#F7F9FC] transition-colors flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#1557D6] flex items-center justify-center font-bold text-base border border-blue-100 shrink-0">
                    {subj.icon || "📚"}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-[#172033] truncate">{subj.name}</h4>
                    <p className="text-[11px] text-[#667085] mt-0.5">
                      Pengampu:{" "}
                      {assignedTeachers.length > 0 ? (
                        <span className="font-semibold text-[#172033]">
                          {assignedTeachers.map((t) => t.full_name || t.name).join(", ")}
                        </span>
                      ) : (
                        <span className="text-slate-500 italic">Guru Mata Pelajaran Sekolah</span>
                      )}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5 text-[10px] text-[#667085]">
                      <span className="px-1.5 py-0.5 rounded-md bg-white border border-[#E7EAF0] font-semibold">
                        4 JP / Minggu
                      </span>
                      <span className="px-1.5 py-0.5 rounded-md bg-white border border-[#E7EAF0] font-semibold text-emerald-700">
                        KKTP: 75
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Kalender & Supervisi Akademik */}
      <div className="p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0] space-y-3">
        <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
          <Calendar className="w-4 h-4 text-purple-600" />
          <span>Agenda Supervisi Akademik Kepala Sekolah</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0]">
            <div className="text-[10px] font-bold text-[#667085] uppercase">Supervisi RPP/Modul</div>
            <div className="text-xs font-bold text-[#172033] mt-1">Pemeriksaan Modul Ajar</div>
            <div className="text-[11px] text-emerald-700 mt-0.5">Pekan ke-1 Setiap Bulan</div>
          </div>
          <div className="p-3.5 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0]">
            <div className="text-[10px] font-bold text-[#667085] uppercase">Evaluasi Tengah Semester</div>
            <div className="text-xs font-bold text-[#172033] mt-1">Rapat Koordinasi Rapor PTS</div>
            <div className="text-[11px] text-[#1557D6] mt-0.5">Tengah Semester Berjalan</div>
          </div>
          <div className="p-3.5 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0]">
            <div className="text-[10px] font-bold text-[#667085] uppercase">Asesmen Akhir Semester</div>
            <div className="text-xs font-bold text-[#172033] mt-1">Evaluasi Capaian Pembelajaran</div>
            <div className="text-[11px] text-purple-700 mt-0.5">Pekan Terakhir Semester</div>
          </div>
        </div>
      </div>
    </div>
  );
};
