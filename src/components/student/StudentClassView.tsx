import React from "react";
import { useApp } from "../../context/AppContext";
import {
  Users,
  School as SchoolIcon,
  UserCheck,
  BookOpen,
  Mail,
  Phone,
  Sparkles,
  Award,
} from "lucide-react";

export const StudentClassView: React.FC = () => {
  const { school, studentProfile, subjects } = useApp();

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800 to-indigo-900 p-6 sm:p-8 text-white shadow-md">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-xs mb-3">
              <Users className="w-3.5 h-3.5" />
              <span>Rombongan Belajar</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Kelas 8-A (Unggulan)
            </h1>
            <p className="text-sm text-slate-200 mt-1 max-w-xl">
              {school.name} • Tahun Ajaran {school.academic_year || "2026/2027 Ganjil"}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 p-3.5 rounded-xl backdrop-blur-xs border border-white/10 shrink-0">
            <div className="text-center px-2">
              <div className="text-2xl font-black">32</div>
              <div className="text-[11px] text-slate-200">Siswa Aktif</div>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center px-2">
              <div className="text-2xl font-black text-amber-300">A</div>
              <div className="text-[11px] text-slate-200">Akreditasi</div>
            </div>
          </div>
        </div>
      </div>

      {/* Homeroom Teacher Card */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-100 border border-blue-200 flex items-center justify-center text-2xl font-black text-[#1557D6]">
            BS
          </div>
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-50 text-blue-700 border border-blue-200">
              <UserCheck className="w-3 h-3" />
              Wali Kelas 8-A
            </div>
            <h3 className="text-base font-bold text-[#172033]">
              Budi Santoso, S.Pd.
            </h3>
            <p className="text-xs text-[#667085]">
              Guru Pengampu Matematika & Pembina Kelas
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-xs text-[#667085] bg-[#F9FAFB] px-3.5 py-2 rounded-xl border border-[#E7EAF0]">
            NIP: 19850412 201001 1 008
          </div>
        </div>
      </div>

      {/* Subjects & Teachers Directory */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] p-6 space-y-4 shadow-xs">
        <h3 className="text-base font-bold text-[#172033] flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#1557D6]" />
          Daftar Mata Pelajaran & Dewan Guru Pengampu
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          {subjects.map((subj, idx) => (
            <div
              key={subj.id}
              className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F9FAFB] hover:bg-white hover:border-blue-300 transition-all space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#172033]">{subj.name}</span>
                <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
                  {subj.grade}
                </span>
              </div>
              <p className="text-xs text-[#667085]">
                Pengampu: {idx === 0 ? "Budi Santoso, S.Pd." : idx === 1 ? "Dr. Hendra Wijaya" : idx === 2 ? "Siti Rahmawati, M.Pd." : "Dewi Lestari, S.Pd."}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
