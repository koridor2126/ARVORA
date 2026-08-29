import React from "react";
import { useApp } from "../../context/AppContext";
import {
  Award,
  Users,
  BookOpen,
  TrendingUp,
  BarChart3,
  CheckCircle2,
  Calendar,
  Building,
  ShieldCheck,
} from "lucide-react";

export const PrincipalDashboard: React.FC = () => {
  const { currentUser, showToast } = useApp();

  const stats = [
    { label: "Total Siswa Terdaftar", value: "740", change: "+12 Siswa baru", icon: Users, color: "text-[#1557D6] bg-blue-50" },
    { label: "Dewan Guru & Pendidik", value: "48", change: "100% Sertifikasi", icon: BookOpen, color: "text-purple-600 bg-purple-50" },
    { label: "Rombongan Belajar (Rombel)", value: "24", change: "Kelas 7, 8, 9", icon: Building, color: "text-emerald-600 bg-emerald-50" },
    { label: "Tingkat Kehadiran Sekolah", value: "97.4%", change: "+0.8% bulan ini", icon: CheckCircle2, color: "text-amber-600 bg-amber-50" },
  ];

  const academicLevels = [
    { level: "Kelas 7 (Fase D)", students: 248, averageScore: 84.8, curriculumProgress: 72 },
    { level: "Kelas 8 (Fase D)", students: 246, averageScore: 85.2, curriculumProgress: 68 },
    { level: "Kelas 9 (Fase D)", students: 246, averageScore: 83.9, curriculumProgress: 80 },
  ];

  return (
    <div className="space-y-5 pb-20 md:pb-6">
      {/* HEADER */}
      <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              Dashboard Eksekutif Kepala Sekolah
            </span>
            <h1 className="text-xl font-bold font-display text-[#172033] mt-1">
              Laporan Kinerja Akademik Institusi
            </h1>
            <p className="text-xs text-[#667085]">
              SMP Negeri 1 Nusantara • Tahun Ajaran 2026/2027 Semester Ganjil
            </p>
          </div>

          <button
            onClick={() => showToast("Mengekspor Laporan Rapor Mutu Sekolah (Tahap 1)")}
            className="px-3.5 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-2xs transition-all"
          >
            Ekspor Laporan Mutu
          </button>
        </div>

        {/* 4 STATS CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          {stats.map((st, i) => {
            const Icon = st.icon;
            return (
              <div key={i} className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
                <div className="flex items-center justify-between text-[#667085] mb-1">
                  <span className="text-[11px] font-semibold">{st.label}</span>
                  <div className={`p-1 rounded-lg ${st.color}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="text-xl font-bold font-display text-[#172033]">
                  {st.value}
                </div>
                <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">
                  {st.change}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* TINGKAT KELAS PROGRESS */}
      <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
        <h2 className="text-sm font-bold text-[#172033] mb-3 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-[#1557D6]" />
          Capaian Kurikulum Merdeka per Jenjang Rombel
        </h2>

        <div className="space-y-3">
          {academicLevels.map((lvl) => (
            <div key={lvl.level} className="p-4 rounded-xl border border-[#E7EAF0] bg-[#F7F9FC]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div>
                  <div className="text-xs font-bold text-[#172033]">{lvl.level}</div>
                  <div className="text-[11px] text-[#667085]">
                    {lvl.students} Siswa • Rata-rata Nilai: <span className="font-bold text-[#172033]">{lvl.averageScore}</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#1557D6] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  Target: {lvl.curriculumProgress}% Selesai
                </span>
              </div>
              <div className="w-full bg-[#E7EAF0] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#1557D6] h-full rounded-full"
                  style={{ width: `${lvl.curriculumProgress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
