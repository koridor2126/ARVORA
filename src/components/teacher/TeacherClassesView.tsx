import React, { useState } from "react";
import {
  Layers,
  Users,
  BookOpen,
  TrendingUp,
  Plus,
  Search,
  ChevronRight,
  Sparkles,
  ArrowRight,
  GraduationCap,
  FileText,
  Brain,
  Award,
} from "lucide-react";
import { EcosystemClass, ClassStudent, Assignment, QuizExamItem } from "../../types";

interface TeacherClassesViewProps {
  assignedClasses: EcosystemClass[];
  students: ClassStudent[];
  assignments: Assignment[];
  quizzes: QuizExamItem[];
  onOpenClassWorkspace: (classId: string) => void;
  onOpenCreateClassModal: () => void;
}

export const TeacherClassesView: React.FC<TeacherClassesViewProps> = ({
  assignedClasses,
  students,
  assignments,
  quizzes,
  onOpenClassWorkspace,
  onOpenCreateClassModal,
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredClasses = assignedClasses.filter((cls) => {
    const q = searchQuery.toLowerCase();
    return (
      cls.name.toLowerCase().includes(q) ||
      (cls.grade && cls.grade.toLowerCase().includes(q)) ||
      (cls.subject && cls.subject.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#1557D6] text-xs font-bold mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Manajemen Rombel Kelas</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Kelas yang Diampu
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Daftar rombongan belajar dan ruang kelas digital yang ditugaskan kepada Anda.
          </p>
        </div>

        <button
          onClick={onOpenCreateClassModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah / Buka Rombel Baru</span>
        </button>
      </div>

      {/* Search Bar */}
      {assignedClasses.length > 0 && (
        <div className="relative">
          <Search className="w-4 h-4 text-[#98A2B3] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari rombel kelas atau mata pelajaran..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E7EAF0] rounded-2xl text-xs text-[#172033] focus:outline-none focus:border-[#1557D6] focus:ring-1 focus:ring-[#1557D6]"
          />
        </div>
      )}

      {/* Class List / Empty State */}
      {filteredClasses.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-[#E7EAF0] text-center max-w-md mx-auto space-y-4">
          <div className="w-14 h-14 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <Layers className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#172033]">
              {searchQuery ? "Kelas tidak ditemukan" : "Belum ada kelas yang ditugaskan."}
            </h3>
            <p className="text-xs text-[#667085]">
              {searchQuery
                ? "Coba kata kunci pencarian kelas lainnya."
                : "Daftarkan rombongan belajar baru untuk mulai mengajar dan membagikan materi."}
            </p>
          </div>
          <button
            onClick={onOpenCreateClassModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Daftarkan Kelas Baru</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredClasses.map((cls) => {
            const classStudents = students.filter((s) => s.class_id === cls.id);
            const classTasks = assignments.filter((a) => a.class_id === cls.id);
            const classQuizzes = quizzes.filter((q) => q.class_id === cls.id);

            return (
              <div
                key={cls.id}
                className="bg-white rounded-3xl p-5 border border-[#E7EAF0] shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                        {cls.grade || "Kelas"} • {cls.subject || "Matematika"}
                      </span>
                      <h2 className="text-base font-bold text-[#172033] mt-2 group-hover:text-[#1557D6] transition-colors">
                        {cls.name}
                      </h2>
                      <p className="text-[11px] text-[#667085]">
                        Tahun Ajaran: {cls.academic_year || "2026/2027 Ganjil"}
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex items-center justify-center text-blue-600 shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-3 gap-2 p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0] text-center">
                    <div>
                      <p className="text-[10px] text-[#667085]">Siswa</p>
                      <p className="text-xs font-bold text-[#172033] mt-0.5">
                        {classStudents.length}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#667085]">Tugas</p>
                      <p className="text-xs font-bold text-[#172033] mt-0.5">
                        {classTasks.length}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#667085]">Kuis</p>
                      <p className="text-xs font-bold text-[#172033] mt-0.5">
                        {classQuizzes.length}
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#667085]">Progress Pembelajaran</span>
                      <span className="font-bold text-[#172033]">
                        {cls.class_progress || 0}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-[#E7EAF0] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(100, Math.max(0, cls.class_progress || 0))}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-4 mt-4 border-t border-[#E7EAF0] flex items-center justify-between">
                  <span className="text-[11px] text-[#667085]">
                    {cls.homeroom_teacher_name ? `Wali: ${cls.homeroom_teacher_name}` : "Ruang Kelas Digital"}
                  </span>

                  <button
                    onClick={() => onOpenClassWorkspace(cls.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-600 text-[#1557D6] hover:text-white text-xs font-bold border border-blue-200 hover:border-transparent transition-all cursor-pointer"
                  >
                    <span>Class Workspace</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
