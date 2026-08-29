import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import {
  Users,
  GraduationCap,
  School,
  Activity,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  ChevronRight,
  RefreshCw,
  Megaphone,
  BarChart3,
  BookOpen,
  ArrowUpRight,
  TrendingUp,
  FileSpreadsheet,
  Calendar,
  Building,
} from "lucide-react";

interface PrincipalHomeViewProps {
  onNavigateTab: (tabId: string) => void;
  onOpenNewAnnouncement: () => void;
}

export const PrincipalHomeView: React.FC<PrincipalHomeViewProps> = ({
  onNavigateTab,
  onOpenNewAnnouncement,
}) => {
  const {
    currentUser,
    school,
    students,
    classes,
    staffMembers,
    assignments,
    quizzesExams,
    announcements,
  } = useApp();

  const [aiInsight, setAiInsight] = useState<{
    summary: string;
    concerns: string[];
    recommendations: string[];
    healthStatus: "Baik" | "Perlu Perhatian" | "Perlu Tindakan";
    source?: string;
  } | null>(null);

  const [isLoadingInsight, setIsLoadingInsight] = useState(false);

  // Filter school-specific entities
  const schoolStudents = students.filter((s) => !s.school_id || s.school_id === school.id);
  const schoolClasses = classes.filter((c) => !c.school_id || c.school_id === school.id);
  const schoolTeachers = staffMembers.filter(
    (st) =>
      (!st.school_id || st.school_id === school.id) &&
      (st.role === "guru" || st.role_title?.toLowerCase().includes("guru"))
  );
  const schoolAssignments = assignments.filter((a) => !a.school_id || a.school_id === school.id);
  const schoolQuizzes = quizzesExams.filter((q) => !q.school_id || q.school_id === school.id);
  const schoolAnnouncements = announcements.filter((a) => !a.school_id || a.school_id === school.id);

  // Calculated Metrics
  const totalStudentsCount = schoolStudents.length;
  const totalTeachersCount = schoolTeachers.length;
  const totalClassesCount = schoolClasses.length;

  const totalScoresSum = schoolStudents.reduce((acc, s) => acc + (s.average_score || 0), 0);
  const averageScore = totalStudentsCount > 0 ? (totalScoresSum / totalStudentsCount) : 0;

  const taskCompletionRate =
    totalStudentsCount > 0
      ? Math.round(
          schoolStudents.reduce((acc, s) => acc + (s.overall_progress || 0), 0) /
            totalStudentsCount
        )
      : 0;

  // Active students (study_status === 'Aktif Belajar' or active recently)
  const activeStudentsCount = schoolStudents.filter(
    (s) => s.study_status === "Aktif Belajar"
  ).length;

  // School Health Diagnosis
  const getHealthStatus = () => {
    if (totalStudentsCount === 0 && totalClassesCount === 0) {
      return {
        label: "Belum Ada Data",
        color: "bg-slate-100 text-slate-700 border-slate-200",
        dot: "bg-slate-400",
      };
    }
    if (averageScore >= 80 && taskCompletionRate >= 75) {
      return {
        label: "Kondisi Sangat Baik",
        color: "bg-emerald-50 text-emerald-800 border-emerald-200",
        dot: "bg-emerald-500",
      };
    }
    if (averageScore >= 70 || taskCompletionRate >= 60) {
      return {
        label: "Kondisi Terjaga (Stabil)",
        color: "bg-blue-50 text-[#1557D6] border-blue-200",
        dot: "bg-[#1557D6]",
      };
    }
    return {
      label: "Perlu Perhatian Khusus",
      color: "bg-amber-50 text-amber-800 border-amber-200",
      dot: "bg-amber-500",
    };
  };

  const health = getHealthStatus();

  // Fetch AI Insight
  const fetchSchoolInsight = async () => {
    if (totalStudentsCount === 0 && totalClassesCount === 0) {
      setAiInsight({
        summary: "Belum cukup data untuk memberikan insight.",
        concerns: [],
        recommendations: [],
        healthStatus: "Baik",
      });
      return;
    }

    setIsLoadingInsight(true);
    try {
      const payload = {
        schoolStats: {
          schoolName: school.name,
          academicYear: `${school.academic_year || "2024/2025"} - ${school.semester || "Semester 1"}`,
          totalStudents: totalStudentsCount,
          totalTeachers: totalTeachersCount,
          totalClasses: totalClassesCount,
          averageScore: averageScore > 0 ? Number(averageScore.toFixed(1)) : 0,
          taskCompletionRate,
          totalAssignments: schoolAssignments.length,
          totalQuizzes: schoolQuizzes.length,
          classBreakdown: schoolClasses.map((c) => ({
            name: c.name,
            grade: c.grade,
            studentCount: schoolStudents.filter((s) => s.class_id === c.id || s.class_name === c.name).length,
            avgScore: c.average_score || 0,
          })),
        },
      };

      const res = await fetch("/api/gemini/principal-insight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        setAiInsight(data);
      } else {
        throw new Error("Failed to fetch AI insight");
      }
    } catch (err) {
      // Fallback calculation grounded in actual numbers
      setAiInsight({
        summary: `Sekolah membina ${totalStudentsCount} siswa dalam ${totalClassesCount} rombel dengan rata-rata nilai ${averageScore > 0 ? averageScore.toFixed(1) : "0"}/100 dan penyelesaian tugas ${taskCompletionRate}%.`,
        concerns: [
          taskCompletionRate < 70
            ? "Tingkat pengumpulan tugas masih berada di bawah ambang target 70%."
            : "Pertahankan ketertiban administrasi dan evaluasi kelas.",
        ],
        recommendations: [
          "Lakukan supervisi akademik berkala dengan para wali kelas.",
          "Pantau siswa yang membutuhkan bimbingan intensif pada materi esensial.",
        ],
        healthStatus: averageScore < 70 ? "Perlu Perhatian" : "Baik",
      });
    } finally {
      setIsLoadingInsight(false);
    }
  };

  useEffect(() => {
    fetchSchoolInsight();
  }, [totalStudentsCount, totalClassesCount, totalTeachersCount]);

  return (
    <div className="space-y-6">
      {/* 1. Welcome & Institutional Header */}
      <div className="p-5 sm:p-7 bg-gradient-to-r from-[#1557D6] via-[#1E40AF] to-[#3B82F6] rounded-3xl text-white shadow-lg relative overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 right-32 w-48 h-48 bg-blue-300/10 rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold border border-white/20">
              <Building className="w-3.5 h-3.5" />
              <span>{school.name || "Sekolah Digital ARVORA"}</span>
              <span className="opacity-60">•</span>
              <span>NPSN: {school.npsn || "Belum Ada"}</span>
              <span className="px-1.5 py-0.2 rounded-md bg-white/25 text-[10px] font-bold">
                Akreditasi {school.accreditation || "A"}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">
              Selamat Datang, {currentUser.full_name || "Kepala Sekolah"}
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
              Dashboard Eksekutif Pimpinan Sekolah • Tahun Ajaran {school.academic_year || "2024/2025"} ({school.semester || "Semester 1"})
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenNewAnnouncement}
              className="px-4 py-2.5 rounded-2xl bg-white text-[#1557D6] font-bold text-xs hover:bg-blue-50 transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Megaphone className="w-4 h-4" />
              <span>Buat Pengumuman</span>
            </button>
            <button
              onClick={() => onNavigateTab("laporan")}
              className="px-4 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs border border-white/20 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Laporan</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. School Overview Cards (4 Key Metrics) */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm sm:text-base font-bold text-[#172033] flex items-center gap-2">
            <School className="w-4 h-4 text-[#1557D6]" />
            <span>Overview Ekosistem Sekolah</span>
          </h2>
          <span className="text-xs text-[#667085]">Data Terverifikasi Real-Time</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {/* Siswa Card */}
          <div
            onClick={() => onNavigateTab("siswa")}
            className="p-4 sm:p-5 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs hover:border-[#1557D6]/50 hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#1557D6] flex items-center justify-center border border-blue-100 group-hover:scale-105 transition-transform">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-[#1557D6] flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                Detail <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="mt-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#172033]">
                {totalStudentsCount}
              </div>
              <div className="text-xs font-bold text-[#172033] mt-0.5">Total Siswa Terdaftar</div>
              <div className="text-[11px] text-[#667085] mt-1">
                {activeStudentsCount} siswa aktif belajar
              </div>
            </div>
          </div>

          {/* Guru Card */}
          <div
            onClick={() => onNavigateTab("guru")}
            className="p-4 sm:p-5 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs hover:border-purple-400 hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center border border-purple-100 group-hover:scale-105 transition-transform">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-purple-700 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                Detail <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="mt-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#172033]">
                {totalTeachersCount}
              </div>
              <div className="text-xs font-bold text-[#172033] mt-0.5">Pendidik & Guru</div>
              <div className="text-[11px] text-[#667085] mt-1">
                {schoolTeachers.length > 0 ? "Seluruh staf terdaftar aktif" : "Belum ada data guru"}
              </div>
            </div>
          </div>

          {/* Kelas Card */}
          <div
            onClick={() => onNavigateTab("kelas")}
            className="p-4 sm:p-5 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs hover:border-emerald-400 hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100 group-hover:scale-105 transition-transform">
                <School className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-emerald-700 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                Detail <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="mt-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#172033]">
                {totalClassesCount}
              </div>
              <div className="text-xs font-bold text-[#172033] mt-0.5">Rombongan Belajar</div>
              <div className="text-[11px] text-[#667085] mt-1">
                {totalClassesCount > 0 ? "Terdistribusi per jenjang" : "Belum ada rombel"}
              </div>
            </div>
          </div>

          {/* Aktivitas Belajar Card */}
          <div
            onClick={() => onNavigateTab("monitoring_pembelajaran")}
            className="p-4 sm:p-5 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs hover:border-amber-400 hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-100 group-hover:scale-105 transition-transform">
                <Activity className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-amber-700 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                Detail <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="mt-3">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#172033]">
                {taskCompletionRate}%
              </div>
              <div className="text-xs font-bold text-[#172033] mt-0.5">Penyelesaian Tugas</div>
              <div className="text-[11px] text-[#667085] mt-1">
                {schoolAssignments.length} penugasan sekolah aktif
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Ringkasan Kondisi Sekolah (School Health) & AI School Insight */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left: Ringkasan Kondisi Sekolah */}
        <div className="p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E7EAF0] pb-3">
            <div>
              <h3 className="text-sm font-bold text-[#172033]">Ringkasan Kondisi Sekolah</h3>
              <p className="text-[11px] text-[#667085]">Indikator mutu operasional</p>
            </div>
            <div className={`px-2.5 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${health.color}`}>
              <span className={`w-2 h-2 rounded-full ${health.dot}`} />
              <span>{health.label}</span>
            </div>
          </div>

          <div className="space-y-3">
            {/* Indikator 1: Performa Akademik */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span className="text-[#172033]">Performa Rata-rata Akademik</span>
                <span className={averageScore >= 75 ? "text-emerald-700" : "text-amber-700"}>
                  {averageScore > 0 ? averageScore.toFixed(1) : "0"} / 100
                </span>
              </div>
              <div className="w-full bg-[#E7EAF0] h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    averageScore >= 75 ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                  style={{ width: `${Math.min(100, averageScore)}%` }}
                />
              </div>
            </div>

            {/* Indikator 2: Tingkat Pengumpulan Tugas */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span className="text-[#172033]">Tingkat Ketuntasan Tugas</span>
                <span className={taskCompletionRate >= 75 ? "text-[#1557D6]" : "text-amber-700"}>
                  {taskCompletionRate}%
                </span>
              </div>
              <div className="w-full bg-[#E7EAF0] h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    taskCompletionRate >= 75 ? "bg-[#1557D6]" : "bg-amber-500"
                  }`}
                  style={{ width: `${Math.min(100, taskCompletionRate)}%` }}
                />
              </div>
            </div>

            {/* Indikator 3: Keaktifan Rombel */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span className="text-[#172033]">Rombel Belajar Terisi</span>
                <span className="text-purple-700">
                  {totalClassesCount > 0 ? `${totalClassesCount} Kelas` : "0"}
                </span>
              </div>
              <div className="w-full bg-[#E7EAF0] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-purple-600 h-full rounded-full transition-all"
                  style={{ width: totalClassesCount > 0 ? "100%" : "0%" }}
                />
              </div>
            </div>

            {/* Indikator 4: Distribusi Tenaga Pendidik */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span className="text-[#172033]">Kesiapan Tenaga Pendidik</span>
                <span className="text-slate-700">{totalTeachersCount} Guru Terdaftar</span>
              </div>
              <div className="w-full bg-[#E7EAF0] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-slate-700 h-full rounded-full transition-all"
                  style={{ width: totalTeachersCount > 0 ? "100%" : "0%" }}
                />
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-[#E7EAF0]">
            <button
              onClick={() => onNavigateTab("analitik")}
              className="w-full py-2 px-3 rounded-xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-xs font-bold text-[#1557D6] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Buka Analisis Lengkap</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right: AI School Insight Card */}
        <div className="lg:col-span-2 p-5 sm:p-6 bg-gradient-to-br from-purple-50/50 via-white to-blue-50/40 rounded-3xl border border-purple-200/80 shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#172033]">
                    ARVORA School Insight
                  </h3>
                  <p className="text-[11px] text-purple-700 font-medium">
                    Analisis Berbasis Data Faktual Sekolah
                  </p>
                </div>
              </div>

              <button
                onClick={fetchSchoolInsight}
                disabled={isLoadingInsight}
                className="p-2 rounded-xl bg-white border border-[#E7EAF0] text-[#667085] hover:text-[#1557D6] hover:border-[#1557D6] transition-all cursor-pointer disabled:opacity-50"
                title="Muat ulang analisis"
              >
                <RefreshCw className={`w-4 h-4 ${isLoadingInsight ? "animate-spin text-[#1557D6]" : ""}`} />
              </button>
            </div>

            {isLoadingInsight ? (
              <div className="p-8 text-center space-y-2">
                <div className="w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-xs text-[#667085]">
                  Menghubungkan ke ARVORA AI Insight Engine...
                </p>
              </div>
            ) : totalStudentsCount === 0 && totalClassesCount === 0 ? (
              <div className="p-6 text-center bg-white/80 rounded-2xl border border-[#E7EAF0]">
                <p className="text-xs text-[#667085] font-medium">
                  Belum cukup data untuk memberikan insight.
                </p>
                <p className="text-[11px] text-[#667085] mt-1">
                  Tambahkan siswa, rombel, atau modul pembelajaran untuk mengaktifkan analisis cerdas.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Summary */}
                <div className="p-3.5 bg-white/90 rounded-2xl border border-purple-100 text-xs text-[#172033] leading-relaxed">
                  {aiInsight?.summary}
                </div>

                {/* Concerns & Recommendations */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="p-3.5 bg-amber-50/60 rounded-2xl border border-amber-100">
                    <div className="text-[11px] font-bold text-amber-900 flex items-center gap-1.5 mb-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>Hal Perlu Perhatian:</span>
                    </div>
                    {aiInsight?.concerns && aiInsight.concerns.length > 0 ? (
                      <ul className="text-xs text-amber-950 space-y-1 pl-4 list-disc">
                        {aiInsight.concerns.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-[#667085]">Semua metrik dalam ambang normal.</p>
                    )}
                  </div>

                  <div className="p-3.5 bg-emerald-50/60 rounded-2xl border border-emerald-100">
                    <div className="text-[11px] font-bold text-emerald-900 flex items-center gap-1.5 mb-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Saran Tindak Lanjut:</span>
                    </div>
                    {aiInsight?.recommendations && aiInsight.recommendations.length > 0 ? (
                      <ul className="text-xs text-emerald-950 space-y-1 pl-4 list-disc">
                        {aiInsight.recommendations.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-[#667085]">Pertahankan capaian yang sudah berjalan.</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="pt-3 mt-3 border-t border-purple-100 flex items-center justify-between text-[11px] text-[#667085]">
            <span>Model: Gemini AI Grounded Analysis</span>
            <button
              onClick={() => onNavigateTab("ai_insight")}
              className="font-bold text-purple-700 hover:text-purple-900 flex items-center gap-1 cursor-pointer"
            >
              <span>Halaman AI Khusus</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. Quick Access Shortcuts Grid */}
      <div>
        <h3 className="text-sm font-bold text-[#172033] mb-3">Menu Cepat Monitoring</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
          {[
            { id: "siswa", label: "Monitoring Siswa", icon: GraduationCap, color: "text-blue-600 bg-blue-50" },
            { id: "guru", label: "Monitoring Guru", icon: Users, color: "text-purple-600 bg-purple-50" },
            { id: "kelas", label: "Monitoring Kelas", icon: School, color: "text-emerald-600 bg-emerald-50" },
            { id: "monitoring_pembelajaran", label: "Aktivitas Belajar", icon: Activity, color: "text-amber-600 bg-amber-50" },
            { id: "pengumuman", label: "Pengumuman", icon: Megaphone, color: "text-indigo-600 bg-indigo-50" },
            { id: "laporan", label: "Laporan & Ekspor", icon: FileSpreadsheet, color: "text-teal-600 bg-teal-50" },
          ].map((sc) => {
            const Icon = sc.icon;
            return (
              <button
                key={sc.id}
                onClick={() => onNavigateTab(sc.id)}
                className="p-3.5 bg-white rounded-2xl border border-[#E7EAF0] hover:border-[#1557D6]/50 hover:shadow-xs transition-all flex flex-col items-center justify-center text-center gap-2 cursor-pointer group"
              >
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${sc.color} group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-[#172033] group-hover:text-[#1557D6] transition-colors line-clamp-1">
                  {sc.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Recent Announcements Preview */}
      <div className="p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-[#172033]">Pengumuman Sekolah Terkini</h3>
          </div>
          <button
            onClick={() => onNavigateTab("pengumuman")}
            className="text-xs font-bold text-[#1557D6] hover:underline cursor-pointer"
          >
            Lihat Semua ({schoolAnnouncements.length})
          </button>
        </div>

        {schoolAnnouncements.length > 0 ? (
          <div className="space-y-2.5">
            {schoolAnnouncements.slice(0, 3).map((ann) => (
              <div
                key={ann.id}
                className="p-3.5 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC]/60 hover:bg-[#F7F9FC] transition-colors flex items-start justify-between gap-3"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-[#172033]">{ann.title}</span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                      Target: {ann.target_audience}
                    </span>
                    {ann.is_pinned && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                        Disematkan
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#667085] line-clamp-2">{ann.content}</p>
                </div>
                <span className="text-[11px] text-[#667085] shrink-0">
                  {ann.published_at ? new Date(ann.published_at).toLocaleDateString("id-ID") : "Aktif"}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-6 text-center bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0]">
            <p className="text-xs text-[#667085]">Belum ada pengumuman yang diterbitkan.</p>
            <button
              onClick={onOpenNewAnnouncement}
              className="mt-2 text-xs font-bold text-[#1557D6] hover:underline"
            >
              + Terbitkan Pengumuman Pertama
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
