import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  BarChart3,
  GraduationCap,
  Users,
  School,
  Activity,
  TrendingUp,
  FileText,
  HelpCircle,
  BookOpen,
  PieChart,
  Layers,
} from "lucide-react";

export const PrincipalAnalyticsView: React.FC = () => {
  const { school, students, classes, staffMembers, assignments, quizzesExams, teacherModules } = useApp();

  const [activeCategory, setActiveCategory] = useState<"siswa" | "akademik" | "guru" | "kelas">("siswa");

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
  const schoolModules = teacherModules.filter((m) => !m.school_id || m.school_id === school.id);

  // Student analytics calculations
  const totalStudents = schoolStudents.length;
  const activeStudents = schoolStudents.filter((s) => s.study_status === "Aktif Belajar").length;
  const avgProgress =
    totalStudents > 0
      ? Math.round(schoolStudents.reduce((acc, s) => acc + (s.overall_progress || 0), 0) / totalStudents)
      : 0;
  const avgScore =
    totalStudents > 0
      ? Number((schoolStudents.reduce((acc, s) => acc + (s.average_score || 0), 0) / totalStudents).toFixed(1))
      : 0;

  // Grade Distribution (<60, 60-74, 75-84, 85-100)
  const distUnder60 = schoolStudents.filter((s) => (s.average_score || 0) < 60).length;
  const dist60To74 = schoolStudents.filter((s) => (s.average_score || 0) >= 60 && (s.average_score || 0) < 75).length;
  const dist75To84 = schoolStudents.filter((s) => (s.average_score || 0) >= 75 && (s.average_score || 0) < 85).length;
  const dist85To100 = schoolStudents.filter((s) => (s.average_score || 0) >= 85).length;

  // Subject Averages from class students
  const subjectMap: Record<string, { totalScore: number; count: number }> = {};
  schoolStudents.forEach((s) => {
    if (s.subject_performance) {
      s.subject_performance.forEach((sp) => {
        if (!subjectMap[sp.subject_name]) {
          subjectMap[sp.subject_name] = { totalScore: 0, count: 0 };
        }
        subjectMap[sp.subject_name].totalScore += sp.score;
        subjectMap[sp.subject_name].count += 1;
      });
    }
  });

  const subjectAverages = Object.entries(subjectMap).map(([name, data]) => ({
    name,
    avg: Math.round(data.totalScore / data.count),
    count: data.count,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0]">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-[#172033] flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#1557D6]" />
            <span>Analitik & Evaluasi Mutu Sekolah</span>
          </h1>
          <p className="text-xs text-[#667085] mt-1">
            Data analitik terverifikasi untuk pengambilan keputusan manajerial dan supervisi pedagogis
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 p-1 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0] overflow-x-auto">
          {[
            { id: "siswa", label: "Analitik Siswa", icon: GraduationCap },
            { id: "akademik", label: "Analitik Akademik", icon: BarChart3 },
            { id: "guru", label: "Analitik Guru", icon: Users },
            { id: "kelas", label: "Analitik Kelas", icon: School },
          ].map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? "bg-white text-[#1557D6] shadow-xs border border-[#E7EAF0]"
                    : "text-[#667085] hover:text-[#172033]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. ANALITIK SISWA */}
      {activeCategory === "siswa" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
              <div className="text-xs font-bold text-[#667085] uppercase">Total Siswa</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#172033] mt-1">
                {totalStudents}
              </div>
              <div className="text-[11px] text-[#667085] mt-1">Semua rombel sekolah</div>
            </div>

            <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
              <div className="text-xs font-bold text-[#667085] uppercase">Siswa Aktif Belajar</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 mt-1">
                {activeStudents}
              </div>
              <div className="text-[11px] text-[#667085] mt-1">
                {totalStudents > 0 ? `${Math.round((activeStudents / totalStudents) * 100)}% dari total` : "0%"}
              </div>
            </div>

            <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
              <div className="text-xs font-bold text-[#667085] uppercase">Rata-rata Progres</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#1557D6] mt-1">
                {avgProgress}%
              </div>
              <div className="text-[11px] text-[#667085] mt-1">Ketuntasan kurikulum</div>
            </div>

            <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
              <div className="text-xs font-bold text-[#667085] uppercase">Penyelesaian Tugas</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 mt-1">
                {avgProgress}%
              </div>
              <div className="text-[11px] text-[#667085] mt-1">Rata-rata pengumpulan tugas</div>
            </div>
          </div>

          {/* Status Breakdown Table */}
          <div className="p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0]">
            <h3 className="text-sm font-bold text-[#172033] mb-3">Distribusi Status Belajar Siswa</h3>
            {totalStudents > 0 ? (
              <div className="space-y-3">
                {[
                  { label: "Aktif Belajar", count: activeStudents, color: "bg-emerald-500", text: "text-emerald-700" },
                  {
                    label: "Perlu Bimbingan",
                    count: schoolStudents.filter((s) => s.study_status === "Perlu Bimbingan").length,
                    color: "bg-amber-500",
                    text: "text-amber-700",
                  },
                  {
                    label: "Selesai Tugas",
                    count: schoolStudents.filter((s) => s.study_status === "Selesai Tugas").length,
                    color: "bg-blue-500",
                    text: "text-blue-700",
                  },
                  {
                    label: "Offline / Belum Aktif",
                    count: schoolStudents.filter((s) => s.study_status === "Offline").length,
                    color: "bg-slate-400",
                    text: "text-slate-700",
                  },
                ].map((item) => {
                  const pct = totalStudents > 0 ? Math.round((item.count / totalStudents) * 100) : 0;
                  return (
                    <div key={item.label} className="p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0]">
                      <div className="flex items-center justify-between text-xs font-bold mb-1">
                        <span className="text-[#172033]">{item.label}</span>
                        <span className={item.text}>{item.count} Siswa ({pct}%)</span>
                      </div>
                      <div className="w-full bg-[#E7EAF0] h-2 rounded-full overflow-hidden">
                        <div className={`h-full ${item.color} rounded-full`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-6 text-center text-xs text-[#667085]">Belum ada data siswa terdaftar.</div>
            )}
          </div>
        </div>
      )}

      {/* 2. ANALITIK AKADEMIK */}
      {activeCategory === "akademik" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Rentang Nilai Distribusi */}
            <div className="p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0] space-y-4">
              <div>
                <h3 className="text-sm font-bold text-[#172033]">Distribusi Rentang Capaian Nilai</h3>
                <p className="text-xs text-[#667085]">Rata-rata sekolah: <strong className="text-emerald-700">{avgScore}/100</strong></p>
              </div>

              {totalStudents > 0 ? (
                <div className="space-y-3">
                  {[
                    { range: "85 - 100 (Sangat Baik / A)", count: dist85To100, color: "bg-emerald-600", text: "text-emerald-800" },
                    { range: "75 - 84 (Baik / B)", count: dist75To84, color: "bg-blue-600", text: "text-blue-800" },
                    { range: "60 - 74 (Cukup / C)", count: dist60To74, color: "bg-amber-500", text: "text-amber-800" },
                    { range: "< 60 (Perlu Remedial / D)", count: distUnder60, color: "bg-rose-500", text: "text-rose-800" },
                  ].map((lvl) => {
                    const pct = totalStudents > 0 ? Math.round((lvl.count / totalStudents) * 100) : 0;
                    return (
                      <div key={lvl.range} className="p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0]">
                        <div className="flex items-center justify-between text-xs font-bold mb-1">
                          <span className="text-[#172033]">{lvl.range}</span>
                          <span className={lvl.text}>{lvl.count} Siswa ({pct}%)</span>
                        </div>
                        <div className="w-full bg-[#E7EAF0] h-2 rounded-full overflow-hidden">
                          <div className={`h-full ${lvl.color} rounded-full`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-6 text-center text-xs text-[#667085]">Belum ada data nilai akademik.</div>
              )}
            </div>

            {/* Nilai Berdasarkan Mata Pelajaran */}
            <div className="p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0] space-y-4">
              <div>
                <h3 className="text-sm font-bold text-[#172033]">Rata-rata per Mata Pelajaran</h3>
                <p className="text-xs text-[#667085]">Hasil evaluasi agregat per mapel</p>
              </div>

              {subjectAverages.length > 0 ? (
                <div className="space-y-2.5">
                  {subjectAverages.map((subj) => (
                    <div
                      key={subj.name}
                      className="p-3 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between text-xs font-bold mb-1">
                          <span className="text-[#172033]">{subj.name}</span>
                          <span className="text-emerald-700">{subj.avg}/100</span>
                        </div>
                        <div className="w-full bg-[#E7EAF0] h-1.5 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#1557D6] rounded-full"
                            style={{ width: `${subj.avg}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-xs text-[#667085]">
                  Belum ada rekaman nilai mata pelajaran teragregasi.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. ANALITIK GURU */}
      {activeCategory === "guru" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
              <div className="text-xs font-bold text-[#667085] uppercase">Total Pendidik</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#172033] mt-1">
                {schoolTeachers.length}
              </div>
              <div className="text-[11px] text-[#667085] mt-1">Staf pengajar aktif</div>
            </div>

            <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
              <div className="text-xs font-bold text-[#667085] uppercase">Modul Dibuat</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#1557D6] mt-1">
                {schoolModules.length}
              </div>
              <div className="text-[11px] text-[#667085] mt-1">Materi ajar digital</div>
            </div>

            <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
              <div className="text-xs font-bold text-[#667085] uppercase">Tugas Diterbitkan</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 mt-1">
                {schoolAssignments.length}
              </div>
              <div className="text-[11px] text-[#667085] mt-1">Penugasan aktif</div>
            </div>

            <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
              <div className="text-xs font-bold text-[#667085] uppercase">Kuis & Ujian</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 mt-1">
                {schoolQuizzes.length}
              </div>
              <div className="text-[11px] text-[#667085] mt-1">Evaluasi terjadwal</div>
            </div>
          </div>

          {/* Teacher Activity Table */}
          <div className="p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0]">
            <h3 className="text-sm font-bold text-[#172033] mb-3">Produktivitas Pendidik</h3>
            {schoolTeachers.length > 0 ? (
              <div className="space-y-2">
                {schoolTeachers.map((t) => {
                  const tName = t.full_name || t.name || "";
                  const tId = t.id || t.user_id || "";
                  const tModCount = schoolModules.filter(
                    (m) => m.teacher_id === tId || (m.teacher_name && m.teacher_name.includes(tName))
                  ).length;
                  const tAsgCount = schoolAssignments.filter(
                    (a) => a.teacher_id === tId || (a.teacher_name && a.teacher_name.includes(tName))
                  ).length;

                  return (
                    <div
                      key={t.id}
                      className="p-3.5 rounded-2xl border border-[#E7EAF0] bg-white hover:bg-[#F7F9FC] transition-colors flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-800 font-bold flex items-center justify-center shrink-0">
                          {tName.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-[#172033] truncate">{tName}</div>
                          <div className="text-[11px] text-[#667085]">{t.role_title} • NIP: {t.nip || "-"}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 shrink-0 text-right">
                        <div>
                          <span className="font-bold text-[#1557D6]">{tModCount}</span>
                          <span className="text-[10px] text-[#667085] block">Modul</span>
                        </div>
                        <div>
                          <span className="font-bold text-emerald-700">{tAsgCount}</span>
                          <span className="text-[10px] text-[#667085] block">Tugas</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-6 text-center text-xs text-[#667085]">Belum ada data guru terdaftar.</div>
            )}
          </div>
        </div>
      )}

      {/* 4. ANALITIK KELAS */}
      {activeCategory === "kelas" && (
        <div className="space-y-4">
          <div className="p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0]">
            <h3 className="text-sm font-bold text-[#172033] mb-3">Komparasi Capaian Rombel Belajar</h3>
            {schoolClasses.length > 0 ? (
              <div className="space-y-3">
                {schoolClasses.map((cls) => {
                  const clsStudents = schoolStudents.filter(
                    (s) => s.class_id === cls.id || s.class_name === cls.name
                  );
                  const clsAvg =
                    clsStudents.length > 0
                      ? clsStudents.reduce((acc, s) => acc + (s.average_score || 0), 0) / clsStudents.length
                      : cls.average_score || 0;
                  const clsProg =
                    clsStudents.length > 0
                      ? Math.round(
                          clsStudents.reduce((acc, s) => acc + (s.overall_progress || 0), 0) /
                            clsStudents.length
                        )
                      : cls.task_completion_rate || 0;

                  return (
                    <div
                      key={cls.id}
                      className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC]/60 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-[#172033]">{cls.name}</span>
                          <span className="text-[11px] text-[#667085] ml-2">
                            ({clsStudents.length} Siswa • Wali: {cls.homeroom_teacher || "-"})
                          </span>
                        </div>
                        <span className="text-xs font-bold text-emerald-700">
                          Rata-rata: {clsAvg > 0 ? clsAvg.toFixed(1) : "0"}/100
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] text-[#667085]">
                          <span>Progres Penyelesaian Tugas</span>
                          <span className="font-bold text-[#1557D6]">{clsProg}%</span>
                        </div>
                        <div className="w-full bg-[#E7EAF0] h-2 rounded-full overflow-hidden">
                          <div className="bg-[#1557D6] h-full rounded-full" style={{ width: `${clsProg}%` }} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-6 text-center text-xs text-[#667085]">Belum ada rombel belajar terdaftar.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
