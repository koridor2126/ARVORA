import React from "react";
import {
  Users,
  BookOpen,
  FileCheck,
  Brain,
  Plus,
  Clock,
  ChevronRight,
  Sparkles,
  Calendar,
  Layers,
  ArrowRight,
  FileText,
  AlertCircle,
  CheckCircle2,
  GraduationCap,
  Bell,
  Bot,
  BarChart3,
} from "lucide-react";
import { User, School, EcosystemClass, ClassStudent, Assignment, QuizExamItem, StudentSubmission } from "../../types";

interface TeacherHomeViewProps {
  currentUser: User;
  school: School;
  teacherSubject: string;
  assignedClasses: EcosystemClass[];
  assignedStudents: ClassStudent[];
  teacherAssignments: Assignment[];
  teacherQuizzes: QuizExamItem[];
  teacherSubmissions: StudentSubmission[];
  onNavigateTab: (tabId: string) => void;
  onOpenClassWorkspace: (classId: string) => void;
  onOpenCreateTaskModal: () => void;
  onOpenCreateMaterialModal: () => void;
  onOpenCreateQuizModal: () => void;
  onOpenGradingModal: (assignment: Assignment) => void;
}

export const TeacherHomeView: React.FC<TeacherHomeViewProps> = ({
  currentUser,
  school,
  teacherSubject,
  assignedClasses,
  assignedStudents,
  teacherAssignments,
  teacherQuizzes,
  teacherSubmissions,
  onNavigateTab,
  onOpenClassWorkspace,
  onOpenCreateTaskModal,
  onOpenCreateMaterialModal,
  onOpenCreateQuizModal,
  onOpenGradingModal,
}) => {
  const teacherName = currentUser.full_name?.trim() ? currentUser.full_name : "Guru";
  const academicYear = school.academic_year || "2026/2027 Ganjil";
  const semester = school.semester || "Semester Ganjil";

  // Calculations from real database state
  const totalClassesCount = assignedClasses.length;
  const totalStudentsCount = assignedStudents.length;
  const activeAssignmentsCount = teacherAssignments.filter((a) => a.status === "Aktif" || a.status === "aktif").length;
  const activeQuizzesCount = teacherQuizzes.filter((q) => q.status === "Aktif" || q.is_published !== false).length;

  // Submissions needing grading
  const pendingSubmissions = teacherSubmissions.filter((s) => s.status === "Belum Dinilai");
  const needGradingCount = pendingSubmissions.length;

  // Tasks that have pending submissions
  const tasksNeedingGrading = teacherAssignments.filter((task) =>
    pendingSubmissions.some((sub) => sub.assignment_id === task.id)
  );

  // Today's schedule data based on teacher's assigned classes
  // If classes exist, we resolve scheduled slots, otherwise empty state
  const todaySchedules = assignedClasses.map((cls, idx) => ({
    id: `sch_${cls.id}`,
    time: idx === 0 ? "08:00 - 09:30" : idx === 1 ? "10:00 - 11:30" : "13:00 - 14:30",
    classId: cls.id,
    className: cls.name,
    subject: teacherSubject || cls.subject || "Matematika",
    room: `Ruang ${cls.name}`,
  }));

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* 1. Top Welcome Banner */}
      <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg border border-blue-600/30">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 -mb-10 w-48 h-48 bg-blue-400/10 rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold text-blue-100 border border-white/20">
              <GraduationCap className="w-3.5 h-3.5 text-blue-200" />
              <span>Ruang Kerja Pendidik • Kurikulum Merdeka</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Selamat Datang, {teacherName}
            </h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-blue-100/90 pt-1">
              <span className="font-medium">{school.name}</span>
              <span>•</span>
              <span className="font-semibold text-blue-200">{teacherSubject || "Semua Mata Pelajaran"}</span>
              <span>•</span>
              <span>{academicYear}</span>
              <span>•</span>
              <span>{semester}</span>
            </div>
          </div>

          {/* Quick Action Button: Mentor AI */}
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              onClick={() => onNavigateTab("mentor_ai_guru")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white text-[#1557D6] font-bold text-xs shadow-md hover:bg-blue-50 transition-all cursor-pointer active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>Mentor AI Guru</span>
            </button>
            <button
              onClick={() => onNavigateTab("kelas_saya")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-600/60 hover:bg-blue-600/90 border border-white/25 text-white font-bold text-xs transition-all cursor-pointer"
            >
              <Users className="w-4 h-4" />
              <span>Kelola Kelas</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Ringkasan Aktivitas Guru (Summary Cards) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {/* Kelas Saya */}
        <button
          onClick={() => onNavigateTab("kelas_saya")}
          className="p-4 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs hover:shadow-md hover:border-blue-300 transition-all text-left group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
            <Layers className="w-5 h-5" />
          </div>
          <p className="text-[11px] font-bold text-[#667085] uppercase tracking-wider">
            Kelas Saya
          </p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl sm:text-2xl font-bold text-[#172033]">
              {totalClassesCount}
            </span>
            <span className="text-[11px] text-[#667085]">Rombel</span>
          </div>
        </button>

        {/* Siswa */}
        <button
          onClick={() => onNavigateTab("siswa_guru")}
          className="p-4 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs hover:shadow-md hover:border-indigo-300 transition-all text-left group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
            <Users className="w-5 h-5" />
          </div>
          <p className="text-[11px] font-bold text-[#667085] uppercase tracking-wider">
            Siswa Binaan
          </p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl sm:text-2xl font-bold text-[#172033]">
              {totalStudentsCount}
            </span>
            <span className="text-[11px] text-[#667085]">Siswa</span>
          </div>
        </button>

        {/* Tugas Aktif */}
        <button
          onClick={() => onNavigateTab("tugas_guru")}
          className="p-4 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs hover:shadow-md hover:border-amber-300 transition-all text-left group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
            <FileText className="w-5 h-5" />
          </div>
          <p className="text-[11px] font-bold text-[#667085] uppercase tracking-wider">
            Tugas Aktif
          </p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl sm:text-2xl font-bold text-[#172033]">
              {activeAssignmentsCount}
            </span>
            <span className="text-[11px] text-[#667085]">Tugas</span>
          </div>
        </button>

        {/* Perlu Dinilai */}
        <button
          onClick={() => onNavigateTab("tugas_guru")}
          className={`p-4 rounded-3xl border shadow-xs hover:shadow-md transition-all text-left group cursor-pointer ${
            needGradingCount > 0
              ? "bg-rose-50/40 border-rose-200 ring-1 ring-rose-500/20"
              : "bg-white border-[#E7EAF0]"
          }`}
        >
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform ${
              needGradingCount > 0
                ? "bg-rose-100 text-rose-700"
                : "bg-emerald-50 text-emerald-600"
            }`}
          >
            <FileCheck className="w-5 h-5" />
          </div>
          <p className="text-[11px] font-bold text-[#667085] uppercase tracking-wider">
            Perlu Dinilai
          </p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span
              className={`text-xl sm:text-2xl font-bold ${
                needGradingCount > 0 ? "text-rose-700" : "text-[#172033]"
              }`}
            >
              {needGradingCount}
            </span>
            <span className="text-[11px] text-[#667085]">Pengumpulan</span>
          </div>
        </button>

        {/* Kuis Aktif */}
        <button
          onClick={() => onNavigateTab("kuis_guru")}
          className="col-span-2 sm:col-span-1 p-4 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs hover:shadow-md hover:border-purple-300 transition-all text-left group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
            <Brain className="w-5 h-5" />
          </div>
          <p className="text-[11px] font-bold text-[#667085] uppercase tracking-wider">
            Kuis & Ujian
          </p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl sm:text-2xl font-bold text-[#172033]">
              {activeQuizzesCount}
            </span>
            <span className="text-[11px] text-[#667085]">Tersedia</span>
          </div>
        </button>
      </div>

      {/* 3. Action Shortcuts */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          onClick={onOpenCreateTaskModal}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#1557D6] font-bold text-xs border border-blue-200 transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Buat Tugas Baru</span>
        </button>

        <button
          onClick={onOpenCreateMaterialModal}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#172033] font-bold text-xs border border-[#E7EAF0] transition-colors cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5 text-blue-600" />
          <span>Buat Modul Materi</span>
        </button>

        <button
          onClick={onOpenCreateQuizModal}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#172033] font-bold text-xs border border-[#E7EAF0] transition-colors cursor-pointer"
        >
          <Brain className="w-3.5 h-3.5 text-purple-600" />
          <span>Buat Kuis Interaktif</span>
        </button>

        <button
          onClick={() => onNavigateTab("jadwal_guru")}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#667085] font-bold text-xs border border-[#E7EAF0] transition-colors cursor-pointer ml-auto"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Lihat Jadwal Lengkap</span>
        </button>
      </div>

      {/* 4. Two Column Layout: Jadwal Hari Ini & Tugas Perlu Diperiksa */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Section: Jadwal Mengajar Hari Ini */}
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Calendar className="w-4 h-4" />
                </div>
                <h2 className="text-sm sm:text-base font-bold text-[#172033]">
                  📅 Jadwal Mengajar Hari Ini
                </h2>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F7F9FC] text-[#667085] border border-[#E7EAF0]">
                Hari Ini
              </span>
            </div>

            {todaySchedules.length === 0 ? (
              <div className="py-10 text-center space-y-2 border border-dashed border-[#E7EAF0] rounded-2xl bg-[#F7F9FC]/60">
                <Clock className="w-8 h-8 text-[#98A2B3] mx-auto" />
                <p className="text-xs font-semibold text-[#667085]">
                  Hari ini tidak ada jadwal mengajar.
                </p>
                <p className="text-[11px] text-[#98A2B3]">
                  Jadwal akan muncul otomatis saat kelas telah ditugaskan.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {todaySchedules.map((sch) => (
                  <div
                    key={sch.id}
                    className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex items-center justify-between hover:bg-blue-50/40 hover:border-blue-200 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="px-2.5 py-1 rounded-xl bg-white border border-[#E7EAF0] text-[11px] font-bold text-[#1557D6]">
                        {sch.time}
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-[#172033]">
                          {sch.className} • {sch.subject}
                        </h3>
                        <p className="text-[11px] text-[#667085]">{sch.room}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => onOpenClassWorkspace(sch.classId)}
                      className="px-3 py-1.5 rounded-xl bg-white hover:bg-blue-50 border border-[#E7EAF0] hover:border-blue-200 text-[#1557D6] text-xs font-bold transition-colors cursor-pointer shrink-0"
                    >
                      Buka Kelas
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-[#E7EAF0] flex items-center justify-between text-xs text-[#667085]">
            <span>Total sesi hari ini: {todaySchedules.length} Sesi</span>
            <button
              onClick={() => onNavigateTab("jadwal_guru")}
              className="text-[#1557D6] font-bold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Atur Jadwal</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Section: Tugas Perlu Diperiksa */}
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <FileCheck className="w-4 h-4" />
                </div>
                <h2 className="text-sm sm:text-base font-bold text-[#172033]">
                  📝 Perlu Diperiksa
                </h2>
              </div>
              {needGradingCount > 0 && (
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-rose-100 text-rose-700">
                  {needGradingCount} Menunggu
                </span>
              )}
            </div>

            {tasksNeedingGrading.length === 0 ? (
              <div className="py-10 text-center space-y-2 border border-dashed border-[#E7EAF0] rounded-2xl bg-[#F7F9FC]/60">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                <p className="text-xs font-semibold text-[#172033]">
                  Semua Tugas Selesai Dinilai
                </p>
                <p className="text-[11px] text-[#667085]">
                  Belum ada pengumpulan tugas baru yang menunggu penilaian.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {tasksNeedingGrading.slice(0, 3).map((task) => {
                  const unrankedSubmissions = pendingSubmissions.filter(
                    (s) => s.assignment_id === task.id
                  );
                  return (
                    <div
                      key={task.id}
                      className="p-3.5 rounded-2xl bg-white border border-[#E7EAF0] flex items-center justify-between hover:border-blue-300 transition-all"
                    >
                      <div className="min-w-0 flex-1 pr-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                          {task.class_name} • {task.subject}
                        </span>
                        <h3 className="text-xs font-bold text-[#172033] truncate mt-0.5">
                          {task.title}
                        </h3>
                        <p className="text-[11px] text-[#667085]">
                          {unrankedSubmissions.length} pengumpulan menunggu dinilai
                        </p>
                      </div>

                      <button
                        onClick={() => onOpenGradingModal(task)}
                        className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer shrink-0 shadow-xs"
                      >
                        Periksa Sekarang
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-[#E7EAF0] flex items-center justify-between text-xs text-[#667085]">
            <span>Total tugas aktif: {activeAssignmentsCount}</span>
            <button
              onClick={() => onNavigateTab("tugas_guru")}
              className="text-[#1557D6] font-bold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Lihat Semua Tugas</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 5. Section: Aktivitas Siswa Terbaru */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-[#172033]">
                👨‍🎓 Aktivitas Siswa Terbaru
              </h2>
              <p className="text-[11px] text-[#667085]">
                Log pengerjaan tugas, modul materi, dan capaian latihan siswa di kelas yang Anda ampu.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab("siswa_guru")}
            className="text-xs font-bold text-[#1557D6] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Daftar Siswa</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {assignedStudents.length === 0 ? (
          <div className="py-12 text-center space-y-2 border border-dashed border-[#E7EAF0] rounded-2xl bg-[#F7F9FC]/60">
            <Users className="w-8 h-8 text-[#98A2B3] mx-auto" />
            <p className="text-xs font-semibold text-[#667085]">
              Belum ada aktivitas siswa.
            </p>
            <p className="text-[11px] text-[#98A2B3]">
              Aktivitas akan tercatat saat siswa mulai mengerjakan materi dan tugas.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {assignedStudents.slice(0, 6).map((student) => (
              <div
                key={student.id}
                className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex items-center gap-3 hover:bg-white hover:border-blue-200 transition-all"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0">
                  {student.full_name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-bold text-[#172033] truncate">
                    {student.full_name}
                  </h3>
                  <p className="text-[10px] text-[#667085] truncate">
                    {student.class_name} • Status: {student.study_status}
                  </p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                  {student.overall_progress}%
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
