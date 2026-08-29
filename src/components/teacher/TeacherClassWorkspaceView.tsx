import React, { useState } from "react";
import {
  Layers,
  Users,
  BookOpen,
  FileText,
  Brain,
  BarChart3,
  TrendingUp,
  ArrowLeft,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  ChevronRight,
  Sparkles,
  Download,
  Award,
  AlertCircle,
  FileCheck,
  Eye,
  Trash2,
  Edit3,
} from "lucide-react";
import {
  EcosystemClass,
  ClassStudent,
  Assignment,
  QuizExamItem,
  TeacherLessonModule,
  StudentSubmission,
} from "../../types";

interface TeacherClassWorkspaceViewProps {
  currentClass: EcosystemClass;
  students: ClassStudent[];
  assignments: Assignment[];
  quizzes: QuizExamItem[];
  modules: TeacherLessonModule[];
  submissions: StudentSubmission[];
  onBack: () => void;
  onOpenCreateTaskModal: (classId: string) => void;
  onOpenCreateMaterialModal: (classId: string) => void;
  onOpenCreateQuizModal: (classId: string) => void;
  onOpenAddStudentModal: (classId: string) => void;
  onOpenGradingModal: (assignment: Assignment) => void;
  onSelectStudentDetail: (student: ClassStudent) => void;
  onDeleteStudent: (studentId: string) => void;
  onDeleteAssignment: (assignmentId: string) => void;
  onDeleteQuiz: (quizId: string) => void;
  onDeleteModule: (moduleId: string) => void;
}

type WorkspaceSubTab = "overview" | "siswa" | "materi" | "tugas" | "kuis" | "nilai" | "progress";

export const TeacherClassWorkspaceView: React.FC<TeacherClassWorkspaceViewProps> = ({
  currentClass,
  students,
  assignments,
  quizzes,
  modules,
  submissions,
  onBack,
  onOpenCreateTaskModal,
  onOpenCreateMaterialModal,
  onOpenCreateQuizModal,
  onOpenAddStudentModal,
  onOpenGradingModal,
  onSelectStudentDetail,
  onDeleteStudent,
  onDeleteAssignment,
  onDeleteQuiz,
  onDeleteModule,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<WorkspaceSubTab>("overview");
  const [studentSearch, setStudentSearch] = useState("");

  // Filter items specifically for this class
  const classStudents = students.filter((s) => s.class_id === currentClass.id);
  const classAssignments = assignments.filter((a) => a.class_id === currentClass.id);
  const classQuizzes = quizzes.filter((q) => q.class_id === currentClass.id);
  const classModules = modules.filter((m) => m.class_id === currentClass.id || !m.class_id);
  const classSubmissions = submissions.filter((s) => s.class_id === currentClass.id);

  // Submissions needing grading
  const pendingSubmissions = classSubmissions.filter((s) => s.status === "Belum Dinilai");

  const filteredStudents = classStudents.filter((s) => {
    const q = studentSearch.toLowerCase();
    return (
      s.full_name.toLowerCase().includes(q) ||
      (s.nisn && s.nisn.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Class Banner & Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-10 h-10 rounded-2xl bg-[#F7F9FC] hover:bg-[#E7EAF0] border border-[#E7EAF0] flex items-center justify-center text-[#172033] transition-colors cursor-pointer shrink-0"
              title="Kembali ke Daftar Kelas"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                  {currentClass.grade || "Kelas"} • {currentClass.subject || "Matematika"}
                </span>
                <span className="text-[10px] text-[#667085]">
                  TA: {currentClass.academic_year || "2026/2027 Ganjil"}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#172033] mt-1">
                Workspace {currentClass.name}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onOpenCreateTaskModal(currentClass.id)}
              className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
            >
              + Tugas
            </button>
            <button
              onClick={() => onOpenCreateMaterialModal(currentClass.id)}
              className="px-3.5 py-2 rounded-xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#172033] font-bold text-xs border border-[#E7EAF0] transition-colors cursor-pointer"
            >
              + Materi
            </button>
            <button
              onClick={() => onOpenCreateQuizModal(currentClass.id)}
              className="px-3.5 py-2 rounded-xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#172033] font-bold text-xs border border-[#E7EAF0] transition-colors cursor-pointer"
            >
              + Kuis
            </button>
          </div>
        </div>

        {/* Sub-Tabs Nav */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-t border-[#E7EAF0] pt-3 scrollbar-none">
          {[
            { id: "overview", label: "Overview", icon: Layers },
            { id: "siswa", label: `Siswa (${classStudents.length})`, icon: Users },
            { id: "materi", label: `Materi (${classModules.length})`, icon: BookOpen },
            { id: "tugas", label: `Tugas (${classAssignments.length})`, icon: FileText },
            { id: "kuis", label: `Kuis (${classQuizzes.length})`, icon: Brain },
            { id: "nilai", label: "Buku Nilai", icon: BarChart3 },
            { id: "progress", label: "Progress", icon: TrendingUp },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as WorkspaceSubTab)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white shadow-xs"
                    : "bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#667085] hover:text-[#172033] border border-[#E7EAF0]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Sub-Tab Content */}

      {/* 1. OVERVIEW TAB */}
      {activeSubTab === "overview" && (
        <div className="space-y-6 animate-fade-in">
          {/* Metrics summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs">
              <p className="text-[11px] font-bold text-[#667085] uppercase">Total Siswa</p>
              <p className="text-2xl font-bold text-[#172033] mt-1">{classStudents.length}</p>
              <p className="text-[11px] text-[#667085] mt-0.5">Siswa terdaftar</p>
            </div>
            <div className="p-4 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs">
              <p className="text-[11px] font-bold text-[#667085] uppercase">Progress Kelas</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">{currentClass.class_progress || 0}%</p>
              <p className="text-[11px] text-[#667085] mt-0.5">Ketuntasan kurikulum</p>
            </div>
            <div className="p-4 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs">
              <p className="text-[11px] font-bold text-[#667085] uppercase">Tugas Aktif</p>
              <p className="text-2xl font-bold text-[#172033] mt-1">{classAssignments.length}</p>
              <p className="text-[11px] text-[#667085] mt-0.5">
                {pendingSubmissions.length} perlu dinilai
              </p>
            </div>
            <div className="p-4 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs">
              <p className="text-[11px] font-bold text-[#667085] uppercase">Kuis & Ujian</p>
              <p className="text-2xl font-bold text-purple-600 mt-1">{classQuizzes.length}</p>
              <p className="text-[11px] text-[#667085] mt-0.5">Tersedia untuk kelas</p>
            </div>
          </div>

          {/* Quick list of recent tasks & students */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Tugas Terdekat */}
            <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <span>Tugas Kelas {currentClass.name}</span>
                </h3>
                <button
                  onClick={() => setActiveSubTab("tugas")}
                  className="text-xs font-bold text-[#1557D6] hover:underline"
                >
                  Lihat Semua
                </button>
              </div>

              {classAssignments.length === 0 ? (
                <div className="py-8 text-center border border-dashed border-[#E7EAF0] rounded-2xl">
                  <p className="text-xs text-[#667085]">Belum ada tugas untuk kelas ini.</p>
                  <button
                    onClick={() => onOpenCreateTaskModal(currentClass.id)}
                    className="mt-2 text-xs font-bold text-[#1557D6] hover:underline"
                  >
                    + Buat Tugas Pertama
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  {classAssignments.slice(0, 3).map((task) => (
                    <div
                      key={task.id}
                      className="p-3 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex items-center justify-between"
                    >
                      <div className="min-w-0 flex-1 pr-2">
                        <h4 className="text-xs font-bold text-[#172033] truncate">{task.title}</h4>
                        <p className="text-[10px] text-[#667085]">Deadline: {task.deadline || "Besok"}</p>
                      </div>
                      <button
                        onClick={() => onOpenGradingModal(task)}
                        className="px-2.5 py-1 rounded-lg bg-white hover:bg-blue-50 border border-[#E7EAF0] text-[#1557D6] text-xs font-bold shrink-0"
                      >
                        Periksa
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Siswa Terdaftar */}
            <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
                  <Users className="w-4 h-4 text-indigo-600" />
                  <span>Siswa Kelas ({classStudents.length})</span>
                </h3>
                <button
                  onClick={() => setActiveSubTab("siswa")}
                  className="text-xs font-bold text-[#1557D6] hover:underline"
                >
                  Kelola Siswa
                </button>
              </div>

              {classStudents.length === 0 ? (
                <div className="py-8 text-center border border-dashed border-[#E7EAF0] rounded-2xl">
                  <p className="text-xs text-[#667085]">Belum ada siswa yang didaftarkan ke kelas ini.</p>
                  <button
                    onClick={() => onOpenAddStudentModal(currentClass.id)}
                    className="mt-2 text-xs font-bold text-[#1557D6] hover:underline"
                  >
                    + Tambah Siswa Baru
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  {classStudents.slice(0, 3).map((student) => (
                    <div
                      key={student.id}
                      onClick={() => onSelectStudentDetail(student)}
                      className="p-3 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex items-center justify-between hover:bg-blue-50/40 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0">
                          {student.full_name.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-[#172033] truncate">{student.full_name}</h4>
                          <p className="text-[10px] text-[#667085]">NISN: {student.nisn || "-"}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700">
                        {student.overall_progress}%
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. SISWA TAB */}
      {activeSubTab === "siswa" && (
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-[#98A2B3] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari siswa berdasarkan nama atau NISN..."
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-[#1557D6]"
              />
            </div>

            <button
              onClick={() => onOpenAddStudentModal(currentClass.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Siswa</span>
            </button>
          </div>

          {filteredStudents.length === 0 ? (
            <div className="py-12 text-center border border-dashed border-[#E7EAF0] rounded-2xl space-y-2">
              <Users className="w-8 h-8 text-[#98A2B3] mx-auto" />
              <p className="text-xs font-bold text-[#172033]">
                {studentSearch ? "Siswa tidak ditemukan" : "Belum ada siswa di kelas ini."}
              </p>
              <p className="text-[11px] text-[#667085]">
                {studentSearch ? "Gunakan kata kunci lain." : "Klik tombol di atas untuk mendaftarkan siswa baru."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E7EAF0] text-[#667085] bg-[#F7F9FC]">
                    <th className="py-3 px-4 rounded-l-xl">Nama Siswa</th>
                    <th className="py-3 px-4">NISN</th>
                    <th className="py-3 px-4">Status Belajar</th>
                    <th className="py-3 px-4 text-center">Progress</th>
                    <th className="py-3 px-4 text-center">Rata-rata Nilai</th>
                    <th className="py-3 px-4 text-right rounded-r-xl">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7EAF0]">
                  {filteredStudents.map((s) => (
                    <tr key={s.id} className="hover:bg-blue-50/30 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                            {s.full_name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-[#172033]">{s.full_name}</p>
                            <p className="text-[10px] text-[#667085]">Kode Pairing: {s.pairing_code || "-"}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-[#667085] font-mono">{s.nisn || "-"}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                          {s.study_status || "Aktif"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center font-bold text-[#172033]">
                        {s.overall_progress || 0}%
                      </td>
                      <td className="py-3.5 px-4 text-center font-bold text-blue-600">
                        {s.average_score || 0}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => onSelectStudentDetail(s)}
                            className="p-1.5 rounded-lg bg-[#F7F9FC] hover:bg-blue-100 text-[#1557D6] transition-colors cursor-pointer"
                            title="Detail Siswa"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onDeleteStudent(s.id)}
                            className="p-1.5 rounded-lg bg-[#F7F9FC] hover:bg-rose-100 text-rose-600 transition-colors cursor-pointer"
                            title="Hapus Siswa"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* 3. MATERI TAB */}
      {activeSubTab === "materi" && (
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#172033]">Materi Pembelajaran {currentClass.name}</h3>
            <button
              onClick={() => onOpenCreateMaterialModal(currentClass.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Buat Materi Baru</span>
            </button>
          </div>

          {classModules.length === 0 ? (
            <div className="py-12 text-center border border-dashed border-[#E7EAF0] rounded-2xl space-y-2">
              <BookOpen className="w-8 h-8 text-[#98A2B3] mx-auto" />
              <p className="text-xs font-bold text-[#172033]">Belum ada materi pembelajaran untuk kelas ini.</p>
              <p className="text-[11px] text-[#667085]">Buat bahan ajar, rangkuman konsep, atau lembar kerja siswa.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {classModules.map((mod) => (
                <div
                  key={mod.id}
                  className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex flex-col justify-between hover:bg-white hover:border-blue-200 transition-all"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-blue-600 uppercase">
                        {mod.subject || "Matematika"}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-white border border-[#E7EAF0] text-[#667085]">
                        {mod.status === "draft" ? "Draft" : "Published"}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-[#172033]">{mod.title}</h4>
                    <p className="text-[11px] text-[#667085] line-clamp-2">{mod.summary || "Materi pembelajaran Kurikulum Merdeka."}</p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#E7EAF0] flex items-center justify-between text-xs">
                    <span className="text-[10px] text-[#667085]">Estimasi: {mod.read_time_minutes || 15} Menit</span>
                    <button
                      onClick={() => onDeleteModule(mod.id)}
                      className="text-rose-600 hover:underline text-[11px] font-bold"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 4. TUGAS TAB */}
      {activeSubTab === "tugas" && (
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#172033]">Daftar Tugas {currentClass.name}</h3>
            <button
              onClick={() => onOpenCreateTaskModal(currentClass.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Buat Tugas Baru</span>
            </button>
          </div>

          {classAssignments.length === 0 ? (
            <div className="py-12 text-center border border-dashed border-[#E7EAF0] rounded-2xl space-y-2">
              <FileText className="w-8 h-8 text-[#98A2B3] mx-auto" />
              <p className="text-xs font-bold text-[#172033]">Belum ada tugas untuk kelas ini.</p>
              <p className="text-[11px] text-[#667085]">Berikan tugas latihan atau asesmen formatif kepada siswa.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {classAssignments.map((task) => {
                const taskSubs = classSubmissions.filter((s) => s.assignment_id === task.id);
                const pendingTaskSubs = taskSubs.filter((s) => s.status === "Belum Dinilai");

                return (
                  <div
                    key={task.id}
                    className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-blue-600 uppercase bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                          {task.subject}
                        </span>
                        <span className="text-[10px] text-[#667085]">
                          Deadline: {task.deadline || "Besok"}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-[#172033]">{task.title}</h4>
                      <p className="text-[11px] text-[#667085] line-clamp-1">{task.description}</p>
                      <div className="flex items-center gap-3 text-[11px] text-[#667085] pt-1">
                        <span>Pengumpulan: {taskSubs.length} / {classStudents.length}</span>
                        <span>•</span>
                        <span className={pendingTaskSubs.length > 0 ? "text-rose-600 font-bold" : ""}>
                          {pendingTaskSubs.length} Perlu Dinilai
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => onOpenGradingModal(task)}
                        className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                      >
                        Periksa Pengumpulan
                      </button>
                      <button
                        onClick={() => onDeleteAssignment(task.id)}
                        className="p-2 rounded-xl bg-white hover:bg-rose-50 border border-[#E7EAF0] text-rose-600 transition-colors cursor-pointer"
                        title="Hapus Tugas"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 5. KUIS TAB */}
      {activeSubTab === "kuis" && (
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#172033]">Kuis & Ujian {currentClass.name}</h3>
            <button
              onClick={() => onOpenCreateQuizModal(currentClass.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Buat Kuis Baru</span>
            </button>
          </div>

          {classQuizzes.length === 0 ? (
            <div className="py-12 text-center border border-dashed border-[#E7EAF0] rounded-2xl space-y-2">
              <Brain className="w-8 h-8 text-[#98A2B3] mx-auto" />
              <p className="text-xs font-bold text-[#172033]">Belum ada kuis atau ujian untuk kelas ini.</p>
              <p className="text-[11px] text-[#667085]">Buat kuis pilihan ganda dengan penilaian otomatis.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {classQuizzes.map((quiz) => (
                <div
                  key={quiz.id}
                  className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-purple-600 uppercase">
                        {quiz.type === "kuis" ? "Kuis Interaktif" : "Ujian Sumatif"}
                      </span>
                      <span className="text-[10px] font-bold text-[#667085]">
                        {quiz.duration_minutes || 30} Menit
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-[#172033]">{quiz.title}</h4>
                    <p className="text-[11px] text-[#667085]">
                      Mata Pelajaran: {quiz.subject} • {quiz.total_questions || 10} Soal
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#E7EAF0] flex items-center justify-between text-xs">
                    <span className="text-[10px] text-emerald-600 font-bold">
                      Rata-rata: {quiz.average_score || 0}
                    </span>
                    <button
                      onClick={() => onDeleteQuiz(quiz.id)}
                      className="text-rose-600 hover:underline text-[11px] font-bold"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 6. NILAI TAB */}
      {activeSubTab === "nilai" && (
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#172033]">Buku Nilai Kelas {currentClass.name}</h3>
              <p className="text-[11px] text-[#667085]">Rekapitulasi nilai tugas, kuis, dan rata-rata capaian belajar siswa.</p>
            </div>

            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#172033] font-bold text-xs border border-[#E7EAF0] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Cetak / Unduh Nilai</span>
            </button>
          </div>

          {classStudents.length === 0 ? (
            <div className="py-12 text-center border border-dashed border-[#E7EAF0] rounded-2xl">
              <p className="text-xs text-[#667085]">Belum ada data nilai karena belum ada siswa di kelas ini.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E7EAF0] text-[#667085] bg-[#F7F9FC]">
                    <th className="py-3 px-4 rounded-l-xl">Nama Siswa</th>
                    <th className="py-3 px-4">NISN</th>
                    <th className="py-3 px-4 text-center">Tugas Selesai</th>
                    <th className="py-3 px-4 text-center">Kuis Selesai</th>
                    <th className="py-3 px-4 text-center">Rata-rata Nilai</th>
                    <th className="py-3 px-4 text-center rounded-r-xl">Predikat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7EAF0]">
                  {classStudents.map((s) => {
                    const avg = s.average_score || 0;
                    const predikat = avg >= 85 ? "A (Sangat Baik)" : avg >= 75 ? "B (Baik)" : avg >= 60 ? "C (Cukup)" : "D (Perlu Bimbingan)";
                    return (
                      <tr key={s.id} className="hover:bg-blue-50/20">
                        <td className="py-3.5 px-4 font-bold text-[#172033]">{s.full_name}</td>
                        <td className="py-3.5 px-4 font-mono text-[#667085]">{s.nisn || "-"}</td>
                        <td className="py-3.5 px-4 text-center font-bold text-[#172033]">{s.tasks_completed_count || 0}</td>
                        <td className="py-3.5 px-4 text-center font-bold text-[#172033]">{s.quizzes_completed_count || 0}</td>
                        <td className="py-3.5 px-4 text-center font-bold text-blue-600">{avg}</td>
                        <td className="py-3.5 px-4 text-center">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            avg >= 75 ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-amber-50 text-amber-700 border border-amber-200"
                          }`}>
                            {predikat}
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
      )}

      {/* 7. PROGRESS TAB */}
      {activeSubTab === "progress" && (
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-6 animate-fade-in">
          <div>
            <h3 className="text-sm font-bold text-[#172033]">Progress Capaian Kurikulum {currentClass.name}</h3>
            <p className="text-[11px] text-[#667085]">Evaluasi ketercapaian tujuan pembelajaran berbasis Kurikulum Merdeka.</p>
          </div>

          <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-blue-700 uppercase">Capaian Kelas Keseluruhan</span>
              <p className="text-xl font-bold text-blue-900">{currentClass.class_progress || 0}% Tuntas</p>
            </div>
            <div className="w-36 h-3 bg-blue-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 rounded-full"
                style={{ width: `${currentClass.class_progress || 0}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] space-y-2">
              <h4 className="text-xs font-bold text-[#172033] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Materi yang Telah Dikuasai</span>
              </h4>
              <p className="text-[11px] text-[#667085]">
                {classModules.length > 0
                  ? `${classModules.length} Modul ajar aktif sedang dipelajari secara bertahap oleh siswa.`
                  : "Belum cukup data untuk menghitung progress materi."}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] space-y-2">
              <h4 className="text-xs font-bold text-[#172033] flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <span>Area Bimbingan Tambahan</span>
              </h4>
              <p className="text-[11px] text-[#667085]">
                {classStudents.filter((s) => (s.average_score || 0) < 70).length > 0
                  ? `${classStudents.filter((s) => (s.average_score || 0) < 70).length} siswa memerlukan penguatan materi asesmen formatif.`
                  : "Seluruh siswa memenuhi standar ketuntasan minimal pembelajaran."}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
