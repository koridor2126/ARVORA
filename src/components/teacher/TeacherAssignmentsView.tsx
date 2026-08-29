import React, { useState } from "react";
import {
  FileText,
  Plus,
  Search,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileCheck,
  Trash2,
  Edit3,
  Calendar,
} from "lucide-react";
import { Assignment, EcosystemClass, StudentSubmission, ClassStudent } from "../../types";
import { TeacherSubmissionModal } from "./TeacherSubmissionModal";

interface TeacherAssignmentsViewProps {
  assignments: Assignment[];
  assignedClasses: EcosystemClass[];
  submissions: StudentSubmission[];
  students: ClassStudent[];
  onOpenCreateTaskModal: () => void;
  onDeleteAssignment: (assignmentId: string) => void;
  onGradeSubmission: (submissionId: string, score: number, feedback?: string) => void;
}

export const TeacherAssignmentsView: React.FC<TeacherAssignmentsViewProps> = ({
  assignments,
  assignedClasses,
  submissions,
  students,
  onOpenCreateTaskModal,
  onDeleteAssignment,
  onGradeSubmission,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClassFilter, setSelectedClassFilter] = useState("all");
  const [selectedStatusFilter, setSelectedStatusFilter] = useState("all");

  // Selected assignment for grading modal
  const [selectedAssignmentForGrading, setSelectedAssignmentForGrading] = useState<Assignment | null>(null);

  const filteredAssignments = assignments.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (task.class_name && task.class_name.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesClass = selectedClassFilter === "all" || task.class_id === selectedClassFilter;
    const matchesStatus =
      selectedStatusFilter === "all" ||
      (selectedStatusFilter === "aktif" && task.status === "Aktif") ||
      (selectedStatusFilter === "selesai" && task.status !== "Aktif");

    return matchesSearch && matchesClass && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#1557D6] text-xs font-bold mb-2">
            <FileText className="w-3.5 h-3.5" />
            <span>Manajemen Penugasan & Asesmen</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Tugas Pembelajaran
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Berikan tugas latihan, pantau batas waktu pengumpulan, dan periksa pekerjaan siswa.
          </p>
        </div>

        <button
          onClick={onOpenCreateTaskModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Tugas Baru</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#98A2B3] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari tugas berdasarkan judul atau mata pelajaran..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E7EAF0] rounded-2xl text-xs text-[#172033] focus:outline-none focus:border-[#1557D6]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <select
            value={selectedClassFilter}
            onChange={(e) => setSelectedClassFilter(e.target.value)}
            className="px-3 py-2.5 bg-white border border-[#E7EAF0] rounded-2xl text-xs text-[#172033] font-medium focus:outline-none focus:border-[#1557D6]"
          >
            <option value="all">Semua Kelas</option>
            {assignedClasses.map((cls) => (
              <option key={cls.id} value={cls.id}>
                {cls.name}
              </option>
            ))}
          </select>

          <select
            value={selectedStatusFilter}
            onChange={(e) => setSelectedStatusFilter(e.target.value)}
            className="px-3 py-2.5 bg-white border border-[#E7EAF0] rounded-2xl text-xs text-[#172033] font-medium focus:outline-none focus:border-[#1557D6]"
          >
            <option value="all">Semua Status</option>
            <option value="aktif">Aktif</option>
            <option value="selesai">Selesai</option>
          </select>
        </div>
      </div>

      {/* Task List / Empty State */}
      {filteredAssignments.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-[#E7EAF0] text-center max-w-md mx-auto space-y-4">
          <div className="w-14 h-14 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <FileText className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#172033]">
              {searchQuery ? "Tugas tidak ditemukan" : "Belum ada tugas."}
            </h3>
            <p className="text-xs text-[#667085]">
              {searchQuery
                ? "Coba kata kunci pencarian tugas yang lain."
                : "Buat tugas pembelajaran pertama untuk menguji pemahaman siswa."}
            </p>
          </div>
          <button
            onClick={onOpenCreateTaskModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Tugas Pertama</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredAssignments.map((task) => {
            const taskSubs = submissions.filter((s) => s.assignment_id === task.id);
            const classStudents = students.filter((s) => s.class_id === task.class_id);
            const pendingSubs = taskSubs.filter((s) => s.status === "Belum Dinilai");

            return (
              <div
                key={task.id}
                className="bg-white rounded-3xl p-5 border border-[#E7EAF0] shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold text-blue-600 uppercase bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
                      {task.class_name} • {task.subject}
                    </span>
                    <span className="text-[11px] text-[#667085] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>Batas Waktu: {task.deadline || "Belum ditentukan"}</span>
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        task.status === "Aktif"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-[#F7F9FC] text-[#667085]"
                      }`}
                    >
                      {task.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#172033]">{task.title}</h3>
                    <p className="text-xs text-[#667085] line-clamp-2 mt-0.5">
                      {task.description || "Instruksi pengerjaan tugas Kurikulum Merdeka."}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-[#667085] pt-1">
                    <span>
                      Terkumpul: <strong>{taskSubs.length}</strong> / {classStudents.length} Siswa
                    </span>
                    <span>•</span>
                    <span className={pendingSubs.length > 0 ? "text-rose-600 font-bold" : "text-emerald-600 font-medium"}>
                      {pendingSubs.length > 0 ? `${pendingSubs.length} Menunggu Dinilai` : "Semua Dinilai"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 self-end md:self-center">
                  <button
                    onClick={() => setSelectedAssignmentForGrading(task)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                  >
                    <FileCheck className="w-4 h-4" />
                    <span>Periksa Pengumpulan ({taskSubs.length})</span>
                  </button>

                  <button
                    onClick={() => onDeleteAssignment(task.id)}
                    className="p-2 rounded-xl bg-[#F7F9FC] hover:bg-rose-50 border border-[#E7EAF0] text-rose-600 transition-colors cursor-pointer"
                    title="Hapus Tugas"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Grading Modal */}
      {selectedAssignmentForGrading && (
        <TeacherSubmissionModal
          isOpen={!!selectedAssignmentForGrading}
          onClose={() => setSelectedAssignmentForGrading(null)}
          assignment={selectedAssignmentForGrading}
          submissions={submissions}
          students={students}
          onGradeSubmission={onGradeSubmission}
        />
      )}
    </div>
  );
};
