import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { EcosystemClass, Assignment, QuizExamItem, TeacherLessonModule, StudentSubmission } from "../../types";
import {
  Users,
  BookOpen,
  FileCheck,
  Award,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  Clock,
  ChevronRight,
  TrendingUp,
  BarChart3,
  Sparkles,
  Send,
  Calendar,
  Layers,
  FileText,
  HelpCircle,
  Edit3,
  Trash2,
  Eye,
  Star,
  Check,
  X,
  Download,
} from "lucide-react";

export const TeacherDashboard: React.FC = () => {
  const {
    currentUser,
    classes,
    students,
    assignments,
    quizzesExams,
    teacherModules,
    submissions,
    activeTab,
    setActiveTab,
    setActiveStudentDetail,
    createAssignment,
    deleteAssignment,
    createQuizExam,
    deleteQuizExam,
    createTeacherModule,
    deleteTeacherModule,
    gradeSubmission,
    addStudentToClass,
    deleteStudent,
    showToast,
  } = useApp();

  const [selectedClassId, setSelectedClassId] = useState<string>("cls_8a");
  const [activeTeacherTab, setActiveTeacherTab] = useState<"siswa" | "tugas" | "kuis_ujian" | "modul">("siswa");
  const [studentSearch, setStudentSearch] = useState<string>("");
  const [studentFilter, setStudentFilter] = useState<"all" | "aktif" | "bimbingan" | "selesai">("all");

  // Creation Modals
  const [isNewTaskModalOpen, setIsNewTaskModalOpen] = useState<boolean>(false);
  const [isNewQuizModalOpen, setIsNewQuizModalOpen] = useState<boolean>(false);
  const [isNewModuleModalOpen, setIsNewModuleModalOpen] = useState<boolean>(false);
  const [isAddStudentModalOpen, setIsAddStudentModalOpen] = useState<boolean>(false);

  // Grading Modal State
  const [selectedTaskForGrading, setSelectedTaskForGrading] = useState<Assignment | null>(null);
  const [gradingScore, setGradingScore] = useState<number>(85);
  const [gradingFeedback, setGradingFeedback] = useState<string>("Pengerjaan sangat rapi dan runtut. Pertahankan prestasimu!");
  const [gradingStudentId, setGradingStudentId] = useState<string>("");

  // New Task Form State
  const [newTaskTitle, setNewTaskTitle] = useState<string>("");
  const [newTaskDesc, setNewTaskDesc] = useState<string>("");
  const [newTaskDeadline, setNewTaskDeadline] = useState<string>("Besok, 23:59 WIB");

  // New Quiz Form State
  const [newQuizTitle, setNewQuizTitle] = useState<string>("");
  const [newQuizType, setNewQuizType] = useState<"kuis" | "ujian">("kuis");
  const [newQuizDuration, setNewQuizDuration] = useState<number>(30);
  const [newQuizQuestions, setNewQuizQuestions] = useState<number>(10);

  // New Module Form State
  const [newModuleTitle, setNewModuleTitle] = useState<string>("");
  const [newModuleChapter, setNewModuleChapter] = useState<string>("");

  // Add Student Form State
  const [newStudentName, setNewStudentName] = useState<string>("");
  const [newStudentNisn, setNewStudentNisn] = useState<string>("");

  const defaultClass: EcosystemClass = {
    id: "cls_default",
    school_id: "sch_prod_1",
    name: "Kelas Utama",
    education_level: "smp",
    grade: "Kelas 8",
    academic_year: "2026/2027",
    homeroom_teacher_id: currentUser.id,
    homeroom_teacher_name: currentUser.full_name,
    student_count: 0,
    class_progress: 0,
    active_students_today: 0,
    active_tasks_count: 0,
    active_quizzes_count: 0,
    average_class_score: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const activeClass = (classes.find((c) => c.id === selectedClassId) || classes[0] || defaultClass) as EcosystemClass;

  // Students in selected class
  const classStudents = students.filter((s) => s.class_id === activeClass.id);

  const filteredStudents = classStudents.filter((s) => {
    const q = (studentSearch || "").toLowerCase();
    const fullName = (s.full_name || "").toLowerCase();
    const nisn = s.nisn || "";
    const matchesSearch = fullName.includes(q) || nisn.toLowerCase().includes(q);
    if (!matchesSearch) return false;
    if (studentFilter === "aktif") return s.study_status === "Aktif Belajar";
    if (studentFilter === "bimbingan") return s.study_status === "Perlu Bimbingan";
    if (studentFilter === "selesai") return s.study_status === "Selesai Tugas";
    return true;
  });

  // Assignments for this class
  const classAssignments = assignments.filter((a) => a.class_id === activeClass.id);
  const classQuizzes = quizzesExams.filter((q) => q.class_id === activeClass.id);
  const classModules = teacherModules.filter((m) => m.class_id === activeClass.id);

  // Submissions for active class assignments
  const classSubmissions = submissions.filter((s) => s.class_id === activeClass.id);

  // Handlers
  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    createAssignment({
      class_id: activeClass.id,
      class_name: activeClass.name,
      teacher_id: currentUser.id,
      teacher_name: currentUser.full_name,
      subject: activeClass.subject || "Matematika",
      title: newTaskTitle.trim(),
      description: newTaskDesc.trim() || "Kerjakan latihan soal di buku dan unggah jawaban tepat waktu.",
      deadline: newTaskDeadline,
      total_students: classStudents.length,
      submitted_count: 0,
      graded_count: 0,
      status: "aktif",
    });

    setIsNewTaskModalOpen(false);
    setNewTaskTitle("");
    setNewTaskDesc("");
  };

  const handleCreateQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuizTitle.trim()) return;

    createQuizExam({
      class_id: activeClass.id,
      class_name: activeClass.name,
      teacher_id: currentUser.id,
      subject: activeClass.subject || "Matematika",
      title: newQuizTitle.trim(),
      type: newQuizType,
      duration_minutes: newQuizDuration,
      total_questions: newQuizQuestions,
      schedule_date: "1 September 2026",
      is_published: true,
      completed_students_count: 0,
      average_score: 0,
    });

    setIsNewQuizModalOpen(false);
    setNewQuizTitle("");
  };

  const handleCreateModule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newModuleTitle.trim()) return;

    createTeacherModule({
      class_id: activeClass.id,
      teacher_id: currentUser.id,
      subject: activeClass.subject || "Matematika",
      title: newModuleTitle.trim(),
      chapter_name: newModuleChapter.trim() || "Bab Baru",
      duration_est: "35 Menit",
      student_read_count: 0,
      is_published: true,
    });

    setIsNewModuleModalOpen(false);
    setNewModuleTitle("");
    setNewModuleChapter("");
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim() || !newStudentNisn.trim()) return;

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const pairingCode = `ARV-8A-${randomSuffix}`;

    addStudentToClass({
      student_id: `user_std_${Date.now()}`,
      user_id: `usr_${Date.now()}`,
      full_name: newStudentName.trim(),
      nisn: newStudentNisn.trim(),
      class_id: activeClass.id,
      class_name: activeClass.name,
      pairing_code: pairingCode,
      overall_progress: 40,
      average_score: 78.0,
      study_minutes_today: 0,
      streak_days: 1,
      xp: 150,
      tasks_completed_count: 0,
      quizzes_completed_count: 0,
      exams_completed_count: 0,
      attendance_rate: 100,
      study_status: "Aktif Belajar",
      last_active: "Baru terdaftar",
      parent_linked: false,
      subject_performance: [
        { subject_id: "sbj_mat", subject_name: "Matematika", progress: 40, score: 78, status: "Baik" },
      ],
      strong_topics: ["Orientasi Belajar"],
      weak_topics: [],
    });

    setIsAddStudentModalOpen(false);
    setNewStudentName("");
    setNewStudentNisn("");
  };

  const handleSaveGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTaskForGrading || !gradingStudentId) return;

    const targetStudent = classStudents.find((s) => s.id === gradingStudentId);
    if (!targetStudent) return;

    gradeSubmission(
      `sub_${selectedTaskForGrading.id}_${gradingStudentId}`,
      gradingScore,
      gradingFeedback
    );

    setSelectedTaskForGrading(null);
    setGradingStudentId("");
  };

  // Determine current display mode based on activeTab
  const currentView = activeTab === "kelas_saya" 
    ? "kelas_saya" 
    : activeTab === "materi_guru" 
    ? "materi_guru" 
    : activeTab === "analitik_guru" 
    ? "analitik_guru" 
    : "beranda";

  return (
    <div className="space-y-5 pb-20 md:pb-8 select-none">
      {/* 1. TEACHER HEADER & CLASS SELECTOR */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1557D6] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                Portal Guru Pengampu & Wali Kelas
              </span>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                Akun Terverifikasi
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-display text-[#172033] mt-1.5">
              Selamat Mengajar, {currentUser.full_name}
            </h1>
            <p className="text-xs text-[#667085] mt-0.5">
              Guru Pengampu • {activeClass.name} • Tahun Ajaran {activeClass.academic_year}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setIsNewTaskModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#1557D6] text-xs font-bold border border-blue-200 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Buat Tugas</span>
            </button>
            <button
              onClick={() => setIsNewQuizModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold border border-purple-200 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Buat Kuis/Ujian</span>
            </button>
            <button
              onClick={() => setIsNewModuleModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#172033] hover:bg-[#25324D] text-white text-xs font-bold shadow-2xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Modul Ajar</span>
            </button>
          </div>
        </div>

        {/* CLASS SELECTOR TABS */}
        <div className="mt-5 pt-4 border-t border-[#E7EAF0]">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[11px] font-bold text-[#667085] uppercase tracking-wider">
              Pilih Rombongan Belajar (Rombel):
            </div>
            <button
              onClick={() => setIsAddStudentModalOpen(true)}
              className="text-xs font-bold text-[#1557D6] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah Siswa Baru ke Rombel
            </button>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {classes.map((cls) => {
              const isSelected = cls.id === activeClass.id;
              const classCount = students.filter((s) => s.class_id === cls.id).length;
              return (
                <button
                  key={cls.id}
                  onClick={() => setSelectedClassId(cls.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#1557D6] text-white border-[#1557D6] shadow-xs"
                      : "bg-[#F7F9FC] text-[#667085] border-[#E7EAF0] hover:bg-white hover:text-[#172033]"
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>{cls.name}</span>
                  <span className={`text-[10px] font-normal px-1.5 py-0.5 rounded ${isSelected ? "bg-white/20 text-white" : "bg-[#E7EAF0] text-[#667085]"}`}>
                    {classCount} Siswa
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. SUMMARY METRICS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
            <span>Siswa di {activeClass.name}</span>
            <Users className="w-4 h-4 text-[#1557D6]" />
          </div>
          <div className="text-2xl font-bold font-display text-[#172033] mt-1">
            {classStudents.length} Siswa
          </div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Semua memiliki kode pairing ortu</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
            <span>Rata-rata Nilai Kelas</span>
            <Award className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold font-display text-[#172033] mt-1">
            {classStudents.length > 0
              ? (classStudents.reduce((acc, s) => acc + (s.average_score || 0), 0) / classStudents.length).toFixed(1)
              : "0.0"}{" "}
            <span className="text-xs text-[#667085] font-normal">/ 100</span>
          </div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Target KKM: 75.0</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
            <span>Tugas Aktif</span>
            <FileCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold font-display text-emerald-700 mt-1">
            {classAssignments.length} Tugas
          </div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Termasuk tugas terkini</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
            <span>Kuis & Modul Ajar</span>
            <BookOpen className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold font-display text-blue-900 mt-1">
            {classQuizzes.length + classModules.length} Materi
          </div>
          <div className="text-[10px] text-blue-600 font-semibold mt-0.5">Tersinkronisasi ke siswa</div>
        </div>
      </div>

      {/* 3. SUB-NAV TABS FOR TEACHER */}
      <div className="bg-white p-1.5 rounded-2xl border border-[#E7EAF0] flex overflow-x-auto no-scrollbar shadow-2xs">
        {[
          { id: "siswa", label: `Daftar Siswa & Profil (${classStudents.length})` },
          { id: "tugas", label: `Tugas & Penilaian (${classAssignments.length})` },
          { id: "kuis_ujian", label: `Kuis & Ujian (${classQuizzes.length})` },
          { id: "modul", label: `Modul Ajar (${classModules.length})` },
        ].map((tab) => {
          const isActive = 
            (currentView === "kelas_saya" && tab.id === "siswa") ||
            (currentView === "materi_guru" && (tab.id === "tugas" || tab.id === "kuis_ujian" || tab.id === "modul") && activeTeacherTab === tab.id) ||
            (currentView === "beranda" && activeTeacherTab === tab.id);

          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTeacherTab(tab.id as any);
                if (currentView === "analitik_guru") {
                  setActiveTab("beranda");
                }
              }}
              className={`px-4 py-2 text-xs font-bold rounded-xl shrink-0 transition-all cursor-pointer ${
                isActive
                  ? "bg-[#1557D6] text-white shadow-2xs"
                  : "text-[#667085] hover:text-[#172033]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 4. TAB CONTENTS */}

      {/* TAB 1: DAFTAR SISWA & PROFIL LENGKAP */}
      {(currentView === "kelas_saya" || (currentView === "beranda" && activeTeacherTab === "siswa")) && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari nama atau NISN siswa..."
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl border border-[#E7EAF0] bg-[#F7F9FC] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#1557D6]/20 transition-all"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto">
              {[
                { id: "all", label: "Semua" },
                { id: "aktif", label: "Aktif Belajar" },
                { id: "selesai", label: "Selesai Tugas" },
                { id: "bimbingan", label: "Perlu Bimbingan" },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setStudentFilter(f.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all cursor-pointer ${
                    studentFilter === f.id
                      ? "bg-[#1557D6] text-white"
                      : "bg-[#F7F9FC] text-[#667085] hover:bg-[#E7EAF0]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Student Table */}
          {filteredStudents.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#E7EAF0] text-[#667085] font-bold">
                    <th className="pb-3 pl-2">Siswa</th>
                    <th className="pb-3">NISN / Kode</th>
                    <th className="pb-3">Progress</th>
                    <th className="pb-3">Rata-rata</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 pr-2 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7EAF0]">
                  {filteredStudents.map((st) => (
                    <tr key={st.id} className="hover:bg-[#F7F9FC] transition-colors group">
                      <td className="py-3 pl-2">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={st.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                            alt={st.full_name}
                            className="w-8 h-8 rounded-xl object-cover border border-[#E7EAF0]"
                          />
                          <div>
                            <div className="font-bold text-[#172033]">{st.full_name}</div>
                            <div className="text-[10px] text-[#667085]">{st.class_name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 font-mono text-[11px] text-[#667085]">
                        <div>{st.nisn}</div>
                        <div className="text-[10px] text-[#1557D6] font-bold">{st.pairing_code}</div>
                      </td>
                      <td className="py-3">
                        <div className="w-24">
                          <div className="flex justify-between text-[10px] font-bold mb-1">
                            <span>{st.overall_progress}%</span>
                          </div>
                          <div className="w-full bg-[#E7EAF0] h-1.5 rounded-full overflow-hidden">
                            <div
                              className="bg-[#1557D6] h-full rounded-full"
                              style={{ width: `${st.overall_progress}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="py-3 font-bold text-[#172033]">
                        {st.average_score.toFixed(1)}
                      </td>
                      <td className="py-3">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                            st.study_status === "Aktif Belajar"
                              ? "bg-blue-50 text-[#1557D6] border-blue-200"
                              : st.study_status === "Selesai Tugas"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-amber-50 text-amber-700 border-amber-200"
                          }`}
                        >
                          {st.study_status}
                        </span>
                      </td>
                      <td className="py-3 pr-2 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setActiveStudentDetail(st)}
                            className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#1557D6] font-bold text-[11px] hover:bg-blue-100 transition-colors"
                          >
                            Rapor
                          </button>
                          <button
                            onClick={() => deleteStudent(st.id)}
                            className="p-1 text-[#667085] hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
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
          ) : (
            <div className="py-10 text-center text-xs text-[#667085] space-y-2">
              <Users className="w-8 h-8 text-[#667085]/40 mx-auto" />
              <p>Belum ada siswa di rombel ini atau hasil pencarian tidak ditemukan.</p>
              <button
                onClick={() => setIsAddStudentModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
              >
                <Plus className="w-3.5 h-3.5" />
                Tambah Siswa Baru
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: TUGAS & PENILAIAN */}
      {(currentView === "materi_guru" || (currentView === "beranda" && activeTeacherTab === "tugas")) && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#172033]">
              Daftar Tugas & Pengumpulan ({classAssignments.length})
            </h3>
            <button
              onClick={() => setIsNewTaskModalOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
            >
              <Plus className="w-3.5 h-3.5" />
              Buat Tugas Baru
            </button>
          </div>

          {classAssignments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {classAssignments.map((asg) => (
                <div key={asg.id} className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-[#1557D6] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        {asg.subject} • {asg.class_name}
                      </span>
                      <h4 className="text-sm font-bold text-[#172033] mt-1.5">{asg.title}</h4>
                      <p className="text-xs text-[#667085] line-clamp-2 mt-1">{asg.description}</p>
                    </div>
                    <button
                      onClick={() => deleteAssignment(asg.id)}
                      className="text-[#667085] hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50"
                      title="Hapus Tugas"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#667085] pt-2 border-t border-[#E7EAF0]">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Batas: {asg.deadline}</span>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedTaskForGrading(asg);
                        if (classStudents.length > 0) {
                          setGradingStudentId(classStudents[0].id);
                        }
                      }}
                      className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-bold border border-emerald-200 hover:bg-emerald-100 text-xs"
                    >
                      Beri Nilai Siswa
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-xs text-[#667085] space-y-2">
              <FileCheck className="w-8 h-8 text-[#667085]/40 mx-auto" />
              <p>Belum ada tugas yang dibuat untuk rombel ini.</p>
              <button
                onClick={() => setIsNewTaskModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
              >
                <Plus className="w-3.5 h-3.5" />
                Buat Tugas Pertama
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: KUIS & UJIAN */}
      {activeTeacherTab === "kuis_ujian" && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#172033]">
              Jadwal Kuis & Asesmen Ujian ({classQuizzes.length})
            </h3>
            <button
              onClick={() => setIsNewQuizModalOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-700"
            >
              <Plus className="w-3.5 h-3.5" />
              Jadwalkan Kuis/Ujian
            </button>
          </div>

          {classQuizzes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {classQuizzes.map((qz) => (
                <div key={qz.id} className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                        qz.type === "kuis" ? "bg-blue-50 text-[#1557D6] border-blue-200" : "bg-purple-50 text-purple-700 border-purple-200"
                      }`}>
                        {qz.type === "kuis" ? "Kuis Harian" : "Ujian Semester"} • {qz.duration_minutes} Menit
                      </span>
                      <h4 className="text-sm font-bold text-[#172033] mt-1.5">{qz.title}</h4>
                      <div className="text-[11px] text-[#667085] mt-1">
                        Jumlah Soal: {qz.total_questions} • Jadwal: {qz.schedule_date}
                      </div>
                    </div>
                    <button
                      onClick={() => deleteQuizExam(qz.id)}
                      className="text-[#667085] hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50"
                      title="Hapus Kuis"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="pt-2 border-t border-[#E7EAF0] flex items-center justify-between text-xs font-semibold">
                    <span className="text-emerald-700">✓ Siap Dikerjakan</span>
                    <button
                      onClick={() => showToast(`Kuis ${qz.title} telah dipublikasikan ke siswa.`)}
                      className="text-xs font-bold text-[#1557D6] hover:underline"
                    >
                      Pratinjau Soal
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-xs text-[#667085] space-y-2">
              <BookOpen className="w-8 h-8 text-[#667085]/40 mx-auto" />
              <p>Belum ada kuis atau ujian yang dijadwalkan.</p>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: MODUL AJAR */}
      {activeTeacherTab === "modul" && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#172033]">
              Modul & Bahan Ajar Guru ({classModules.length})
            </h3>
            <button
              onClick={() => setIsNewModuleModalOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#172033] text-white text-xs font-bold hover:bg-[#25324D]"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah Modul
            </button>
          </div>

          {classModules.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {classModules.map((mod) => (
                <div key={mod.id} className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-[#1557D6] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        {mod.chapter_name}
                      </span>
                      <h4 className="text-sm font-bold text-[#172033] mt-1.5">{mod.title}</h4>
                      <div className="text-[11px] text-[#667085] mt-1">
                        Estimasi: {mod.duration_est} • Dibaca {mod.student_read_count} kali
                      </div>
                    </div>
                    <button
                      onClick={() => deleteTeacherModule(mod.id)}
                      className="text-[#667085] hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50"
                      title="Hapus Modul"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="pt-2 border-t border-[#E7EAF0] flex items-center justify-between text-xs">
                    <span className="text-emerald-700 font-semibold">✓ Terpublikasi</span>
                    <button
                      onClick={() => showToast(`Pratinjau materi ${mod.title} dibuka.`)}
                      className="text-xs font-bold text-[#1557D6] hover:underline"
                    >
                      Buka Pratinjau
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-xs text-[#667085] space-y-2">
              <Layers className="w-8 h-8 text-[#667085]/40 mx-auto" />
              <p>Belum ada modul ajar yang disimpan.</p>
            </div>
          )}
        </div>
      )}

      {/* ACADEMIC ANALYTICS TAB */}
      {currentView === "analitik_guru" && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#172033]">
                Analitik Capaian Belajar & Ketuntasan ({activeClass.name})
              </h3>
              <p className="text-xs text-[#667085]">
                Evaluasi komprehensif nilai siswa, ketepatan pengumpulan tugas, dan rekomendasi intervensi.
              </p>
            </div>
            <button
              onClick={() => showToast("Laporan analitik kelas berhasil diekspor.")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#172033] text-white text-xs font-bold"
            >
              <Download className="w-3.5 h-3.5" />
              Ekspor Laporan PDF
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <div className="text-xs font-bold text-[#172033] mb-1">Ketuntasan Klasikal</div>
              <div className="text-2xl font-bold text-emerald-700">92.5%</div>
              <div className="text-[10px] text-emerald-600 mt-1">Target Kurikulum Merdeka Tercapai</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <div className="text-xs font-bold text-[#172033] mb-1">Nilai Tertinggi</div>
              <div className="text-2xl font-bold text-[#1557D6]">
                {classStudents.length > 0 ? Math.max(...classStudents.map((s) => s.average_score)).toFixed(1) : "0.0"}
              </div>
              <div className="text-[10px] text-[#667085] mt-1">Capaian luar biasa</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <div className="text-xs font-bold text-[#172033] mb-1">Siswa Butuh Bimbingan</div>
              <div className="text-2xl font-bold text-amber-700">
                {classStudents.filter((s) => s.study_status === "Perlu Bimbingan").length} Siswa
              </div>
              <div className="text-[10px] text-amber-700 mt-1">Direkomendasikan remedial</div>
            </div>
          </div>

          {/* Student Performance Ranking */}
          <div>
            <h4 className="text-xs font-bold text-[#172033] mb-3">Peringkat & Nilai Rata-rata Siswa</h4>
            <div className="space-y-2">
              {classStudents
                .sort((a, b) => b.average_score - a.average_score)
                .map((st, idx) => (
                  <div
                    key={st.id}
                    className="p-3 rounded-xl border border-[#E7EAF0] bg-white flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        idx === 0 ? "bg-amber-100 text-amber-800" : idx === 1 ? "bg-slate-200 text-slate-700" : idx === 2 ? "bg-amber-50 text-amber-700" : "bg-gray-100 text-gray-600"
                      }`}>
                        {idx + 1}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-[#172033]">{st.full_name}</div>
                        <div className="text-[10px] text-[#667085]">NISN: {st.nisn}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-xs font-bold text-[#1557D6]">{st.average_score.toFixed(1)}</div>
                        <div className="text-[10px] text-[#667085]">Progress {st.overall_progress}%</div>
                      </div>
                      <button
                        onClick={() => setActiveStudentDetail(st)}
                        className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#1557D6] text-xs font-bold hover:bg-blue-100"
                      >
                        Detail
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* CREATE NEW TASK MODAL */}
      {isNewTaskModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#1557D6]" />
              Buat Tugas Baru ({activeClass.name})
            </h3>
            <form onSubmit={handleCreateAssignment} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Judul Tugas</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Latihan 4 - Menghitung Gradien Garis Lurus"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Instruksi / Deskripsi</label>
                <textarea
                  rows={3}
                  placeholder="Tuliskan petunjuk pengerjaan tugas bagi siswa..."
                  value={newTaskDesc}
                  onChange={(e) => setNewTaskDesc(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Batas Waktu Pengumpulan</label>
                <input
                  type="text"
                  value={newTaskDeadline}
                  onChange={(e) => setNewTaskDeadline(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewTaskModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
                >
                  Terbitkan Tugas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE NEW QUIZ MODAL */}
      {isNewQuizModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Plus className="w-4 h-4 text-purple-600" />
              Buat Kuis / Simulasi Ujian ({activeClass.name})
            </h3>
            <form onSubmit={handleCreateQuiz} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Tipe Asesmen</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setNewQuizType("kuis")}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                      newQuizType === "kuis" ? "bg-blue-50 border-[#1557D6] text-[#1557D6]" : "border-[#E7EAF0] text-[#667085]"
                    }`}
                  >
                    Kuis Kilat
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewQuizType("ujian")}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                      newQuizType === "ujian" ? "bg-purple-50 border-purple-600 text-purple-700" : "border-[#E7EAF0] text-[#667085]"
                    }`}
                  >
                    Simulasi Ujian
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Judul Kuis / Ujian</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Kuis 3 - Persamaan Garis Singgung"
                  value={newQuizTitle}
                  onChange={(e) => setNewQuizTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Durasi (Menit)</label>
                  <input
                    type="number"
                    value={newQuizDuration}
                    onChange={(e) => setNewQuizDuration(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Jumlah Soal</label>
                  <input
                    type="number"
                    value={newQuizQuestions}
                    onChange={(e) => setNewQuizQuestions(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewQuizModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-700"
                >
                  Jadwalkan Kuis
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE NEW MODULE MODAL */}
      {isNewModuleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#1557D6]" />
              Tambah Modul Ajar ({activeClass.name})
            </h3>
            <form onSubmit={handleCreateModule} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Nama Bab / Topik</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Bab 4: Teorema Pythagoras"
                  value={newModuleChapter}
                  onChange={(e) => setNewModuleChapter(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Judul Sub-Materi</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Menemukan Rumus Pythagoras dengan Luas Persegi"
                  value={newModuleTitle}
                  onChange={(e) => setNewModuleTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewModuleModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#172033] text-white text-xs font-bold hover:bg-[#25324D]"
                >
                  Simpan Modul
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD STUDENT MODAL */}
      {isAddStudentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#1557D6]" />
              Tambah Siswa Baru ke {activeClass.name}
            </h3>
            <form onSubmit={handleAddStudent} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Nama Lengkap Siswa</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Muhammad Fajar Pratama"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">NISN</label>
                <input
                  type="text"
                  required
                  placeholder="10 digit NISN..."
                  value={newStudentNisn}
                  onChange={(e) => setNewStudentNisn(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddStudentModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
                >
                  Daftarkan Siswa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* GRADING MODAL */}
      {selectedTaskForGrading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-600" />
              Penilaian Tugas: {selectedTaskForGrading.title}
            </h3>
            <form onSubmit={handleSaveGrade} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Pilih Siswa</label>
                <select
                  value={gradingStudentId}
                  onChange={(e) => setGradingStudentId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                >
                  {classStudents.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.full_name} ({s.nisn})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Nilai (0 - 100)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={gradingScore}
                  onChange={(e) => setGradingScore(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Catatan & Umpan Balik Guru</label>
                <textarea
                  rows={2}
                  value={gradingFeedback}
                  onChange={(e) => setGradingFeedback(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedTaskForGrading(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
                >
                  Simpan Nilai
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
