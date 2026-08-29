import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Activity,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  FileText,
  HelpCircle,
  BookOpen,
  School,
  Flame,
  Clock,
  BarChart3,
} from "lucide-react";

export const PrincipalLearningMonitoringView: React.FC = () => {
  const { school, classes, students, assignments, quizzesExams, teacherModules } = useApp();

  const [sortBy, setSortBy] = useState<"activity" | "score" | "completion">("activity");

  // School isolation
  const schoolClasses = classes.filter((c) => !c.school_id || c.school_id === school.id);
  const schoolStudents = students.filter((s) => !s.school_id || s.school_id === school.id);
  const schoolAssignments = assignments.filter((a) => !a.school_id || a.school_id === school.id);
  const schoolQuizzes = quizzesExams.filter((q) => !q.school_id || q.school_id === school.id);
  const schoolModules = teacherModules.filter((m) => !m.school_id || m.school_id === school.id);

  // Compute metrics per class
  const classAnalytics = schoolClasses.map((cls) => {
    const classStudents = schoolStudents.filter(
      (s) => s.class_id === cls.id || s.class_name === cls.name
    );
    const avgScore =
      classStudents.length > 0
        ? classStudents.reduce((acc, s) => acc + (s.average_score || 0), 0) / classStudents.length
        : cls.average_score || 0;

    const completionRate =
      classStudents.length > 0
        ? Math.round(
            classStudents.reduce((acc, s) => acc + (s.overall_progress || 0), 0) /
              classStudents.length
          )
        : cls.task_completion_rate || 0;

    const activeCount = classStudents.filter((s) => s.study_status === "Aktif Belajar").length;
    const activeRate =
      classStudents.length > 0 ? Math.round((activeCount / classStudents.length) * 100) : 0;

    const classAsg = schoolAssignments.filter(
      (a) => a.class_id === cls.id || a.class_name === cls.name
    );
    const classQz = schoolQuizzes.filter(
      (q) => q.class_id === cls.id || q.class_name === cls.name
    );

    return {
      class: cls,
      studentCount: classStudents.length,
      avgScore,
      completionRate,
      activeRate,
      activeCount,
      assignmentsCount: classAsg.length,
      quizzesCount: classQz.length,
    };
  });

  // Sort classes
  const sortedClasses = [...classAnalytics].sort((a, b) => {
    if (sortBy === "score") return b.avgScore - a.avgScore;
    if (sortBy === "completion") return b.completionRate - a.completionRate;
    return b.activeRate - a.activeRate;
  });

  const topActiveClass = sortedClasses.length > 0 ? sortedClasses[0] : null;
  const lowestActiveClass = sortedClasses.length > 1 ? sortedClasses[sortedClasses.length - 1] : null;

  // Reading metrics
  const totalModuleReads = schoolModules.reduce(
    (acc, m) => acc + (m.student_read_count || 0),
    0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0]">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-[#172033] flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-600" />
            <span>Monitoring Aktivitas & Dinamika Pembelajaran</span>
          </h1>
          <p className="text-xs text-[#667085] mt-1">
            Pantau partisipasi riil siswa, keaktifan per rombel, serta penyelesaian materi dan tugas
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3.5 py-2 rounded-2xl border border-[#E7EAF0] text-xs font-bold text-[#172033] bg-[#F7F9FC]"
          >
            <option value="activity">Urutkan: Keaktifan Tertinggi</option>
            <option value="score">Urutkan: Rata-rata Nilai</option>
            <option value="completion">Urutkan: Penyelesaian Tugas</option>
          </select>
        </div>
      </div>

      {/* Top Active vs Need Attention Banner */}
      {sortedClasses.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Most Active Class */}
          {topActiveClass && (
            <div className="p-5 bg-gradient-to-br from-emerald-50 to-white rounded-3xl border border-emerald-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Rombel Paling Aktif Belajar</span>
                </span>
                <span className="text-xs font-bold text-emerald-700">
                  {topActiveClass.activeRate}% Siswa Aktif
                </span>
              </div>
              <h3 className="text-base font-extrabold text-[#172033]">
                {topActiveClass.class.name}
              </h3>
              <p className="text-xs text-[#667085]">
                Wali Kelas: {topActiveClass.class.homeroom_teacher || "-"} • Rata-rata Nilai:{" "}
                <strong className="text-emerald-700">
                  {topActiveClass.avgScore > 0 ? topActiveClass.avgScore.toFixed(1) : "0"}
                </strong>
              </p>
            </div>
          )}

          {/* Class Needing Encouragement */}
          {lowestActiveClass && (
            <div className="p-5 bg-gradient-to-br from-amber-50 to-white rounded-3xl border border-amber-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 flex items-center gap-1">
                  <TrendingDown className="w-3.5 h-3.5 text-amber-600" />
                  <span>Perlu Pendampingan Belajar</span>
                </span>
                <span className="text-xs font-bold text-amber-800">
                  {lowestActiveClass.activeRate}% Siswa Aktif
                </span>
              </div>
              <h3 className="text-base font-extrabold text-[#172033]">
                {lowestActiveClass.class.name}
              </h3>
              <p className="text-xs text-[#667085]">
                Wali Kelas: {lowestActiveClass.class.homeroom_teacher || "-"} • Penyelesaian Tugas:{" "}
                <strong className="text-amber-800">{lowestActiveClass.completionRate}%</strong>
              </p>
            </div>
          )}
        </div>
      )}

      {/* Aggregate KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
          <div className="text-xs font-bold text-[#667085] uppercase">Total Tugas Sekolah</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#1557D6] mt-1">
            {schoolAssignments.length}
          </div>
          <div className="text-[11px] text-[#667085] mt-1">Diberikan oleh pendidik</div>
        </div>

        <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
          <div className="text-xs font-bold text-[#667085] uppercase">Kuis & Ujian</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 mt-1">
            {schoolQuizzes.length}
          </div>
          <div className="text-[11px] text-[#667085] mt-1">Sesi asesmen terjadwal</div>
        </div>

        <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
          <div className="text-xs font-bold text-[#667085] uppercase">Materi Terbaca</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 mt-1">
            {totalModuleReads}
          </div>
          <div className="text-[11px] text-[#667085] mt-1">Akses modul siswa</div>
        </div>

        <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
          <div className="text-xs font-bold text-[#667085] uppercase">Rombel Terdaftar</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-purple-700 mt-1">
            {schoolClasses.length}
          </div>
          <div className="text-[11px] text-[#667085] mt-1">Kelas aktif termonitor</div>
        </div>
      </div>

      {/* Class Activity Comparison Matrix */}
      <div className="p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0] space-y-4">
        <h3 className="text-sm font-bold text-[#172033]">
          Matriks Aktivitas & Ketuntasan per Rombongan Belajar
        </h3>

        {sortedClasses.length > 0 ? (
          <div className="space-y-3">
            {sortedClasses.map((item, idx) => (
              <div
                key={item.class.id}
                className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC]/60 hover:bg-[#F7F9FC] transition-colors space-y-3"
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-slate-200 text-[#172033] font-bold text-xs flex items-center justify-center">
                      #{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-[#172033]">
                        {item.class.name} ({item.class.grade})
                      </h4>
                      <p className="text-[11px] text-[#667085]">
                        Wali: {item.class.homeroom_teacher || "-"} • {item.studentCount} Siswa
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-bold">
                    <div className="text-right">
                      <span className="text-[#1557D6]">{item.completionRate}%</span>
                      <span className="text-[10px] text-[#667085] block">Tugas Tuntas</span>
                    </div>
                    <div className="text-right">
                      <span className="text-emerald-700">
                        {item.avgScore > 0 ? item.avgScore.toFixed(1) : "0"}
                      </span>
                      <span className="text-[10px] text-[#667085] block">Rata-rata</span>
                    </div>
                  </div>
                </div>

                {/* Progress bars */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E7EAF0]/60">
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-semibold text-[#667085] mb-1">
                      <span>Keaktifan Siswa di Kelas</span>
                      <span>{item.activeRate}%</span>
                    </div>
                    <div className="w-full bg-[#E7EAF0] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${item.activeRate}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[10px] font-semibold text-[#667085] mb-1">
                      <span>Penyelesaian Penugasan</span>
                      <span>{item.completionRate}%</span>
                    </div>
                    <div className="w-full bg-[#E7EAF0] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#1557D6] h-full rounded-full" style={{ width: `${item.completionRate}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-xs text-[#667085]">
            Belum ada aktivitas pembelajaran yang terekam.
          </div>
        )}
      </div>
    </div>
  );
};
