import React, { useState } from "react";
import {
  TrendingUp,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  Users,
  BookOpen,
  ArrowUpRight,
  Layers,
  Sparkles,
} from "lucide-react";
import { EcosystemClass, ClassStudent, TeacherLessonModule, Assignment, QuizExamItem } from "../../types";

interface TeacherProgressViewProps {
  assignedClasses: EcosystemClass[];
  students: ClassStudent[];
  modules: TeacherLessonModule[];
  assignments: Assignment[];
  quizzes: QuizExamItem[];
  onOpenClassWorkspace: (classId: string) => void;
}

export const TeacherProgressView: React.FC<TeacherProgressViewProps> = ({
  assignedClasses,
  students,
  modules,
  assignments,
  quizzes,
  onOpenClassWorkspace,
}) => {
  const [selectedClassId, setSelectedClassId] = useState<string>(
    assignedClasses.length > 0 ? assignedClasses[0].id : "all"
  );

  const activeClass = assignedClasses.find((c) => c.id === selectedClassId) || (assignedClasses[0] || null);

  const classStudents = activeClass
    ? students.filter((s) => s.class_id === activeClass.id)
    : students;

  const totalClassAvg = classStudents.length > 0
    ? Math.round(classStudents.reduce((acc, s) => acc + (s.average_score || 0), 0) / classStudents.length)
    : 0;

  const passedCount = classStudents.filter((s) => (s.average_score || 0) >= 75).length;
  const needHelpCount = classStudents.length - passedCount;

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold mb-2">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Analitik Capaian Pembelajaran</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Progress Ketuntasan Kelas
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Pantau ketercapaian tujuan pembelajaran, penguasaan materi ajar, dan distribusi capaian belajar siswa.
          </p>
        </div>

        {assignedClasses.length > 0 && (
          <select
            value={selectedClassId}
            onChange={(e) => setSelectedClassId(e.target.value)}
            className="px-4 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-2xl text-xs font-bold text-[#172033] focus:outline-none focus:border-[#1557D6] shrink-0 cursor-pointer"
          >
            {assignedClasses.map((cls) => (
              <option key={cls.id} value={cls.id}>
                Rombel {cls.name} ({cls.subject || "Matematika"})
              </option>
            ))}
          </select>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-[#667085] uppercase">Capaian Kurikulum</span>
          <p className="text-2xl font-bold text-blue-600">
            {activeClass ? activeClass.class_progress || 0 : 0}%
          </p>
          <div className="w-full h-2 bg-[#E7EAF0] rounded-full overflow-hidden mt-2">
            <div
              className="h-full bg-blue-600 rounded-full"
              style={{ width: `${activeClass ? activeClass.class_progress || 0 : 0}%` }}
            />
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-[#667085] uppercase">Tuntas Belajar</span>
          <p className="text-2xl font-bold text-emerald-600">{passedCount} Siswa</p>
          <p className="text-[11px] text-[#667085]">Memenuhi Kriteria Ketercapaian</p>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-[#667085] uppercase">Perlu Bimbingan</span>
          <p className="text-2xl font-bold text-amber-600">{needHelpCount} Siswa</p>
          <p className="text-[11px] text-[#667085]">Disarankan penguatan materi</p>
        </div>
      </div>

      {/* Performance distribution list */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#172033]">
              Daftar Capaian Belajar Peserta Didik
            </h3>
            <p className="text-[11px] text-[#667085]">
              Rincian ketuntasan tugas dan nilai rata-rata per individu.
            </p>
          </div>

          {activeClass && (
            <button
              onClick={() => onOpenClassWorkspace(activeClass.id)}
              className="text-xs font-bold text-[#1557D6] hover:underline"
            >
              Buka Class Workspace
            </button>
          )}
        </div>

        {classStudents.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-[#E7EAF0] rounded-2xl">
            <p className="text-xs text-[#667085]">Belum ada siswa di kelas ini.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {classStudents.map((s) => {
              const avg = s.average_score || 0;
              const isPassed = avg >= 75;

              return (
                <div
                  key={s.id}
                  className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                      {s.full_name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#172033]">{s.full_name}</h4>
                      <p className="text-[10px] text-[#667085]">NISN: {s.nisn || "-"}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                      <span className="text-[10px] text-[#667085]">Progress Belajar</span>
                      <p className="text-xs font-bold text-[#172033]">{s.overall_progress || 0}%</p>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-xl text-xs font-bold ${
                        isPassed
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      Nilai: {avg} ({isPassed ? "Tuntas" : "Remedial"})
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
