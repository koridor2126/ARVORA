import React, { useState } from "react";
import {
  Users,
  Search,
  Filter,
  Eye,
  BookOpen,
  Award,
  BarChart3,
  TrendingUp,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Clock,
  ChevronRight,
  X,
  FileCheck,
} from "lucide-react";
import { ClassStudent, EcosystemClass, StudentSubmission } from "../../types";

interface TeacherStudentsViewProps {
  students: ClassStudent[];
  assignedClasses: EcosystemClass[];
  submissions: StudentSubmission[];
  onUpdateStudentNotes?: (studentId: string, notes: string) => void;
  showToast: (msg: string) => void;
}

export const TeacherStudentsView: React.FC<TeacherStudentsViewProps> = ({
  students,
  assignedClasses,
  submissions,
  onUpdateStudentNotes,
  showToast,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClassFilter, setSelectedClassFilter] = useState("all");
  const [selectedStudent, setSelectedStudent] = useState<ClassStudent | null>(null);
  const [teacherNoteInput, setTeacherNoteInput] = useState("");

  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.nisn && s.nisn.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesClass = selectedClassFilter === "all" || s.class_id === selectedClassFilter;

    return matchesSearch && matchesClass;
  });

  const handleOpenStudentDetail = (student: ClassStudent) => {
    setSelectedStudent(student);
    setTeacherNoteInput(student.teacher_notes || "Siswa menunjukkan antusiasme belajar yang baik dan aktif dalam pengerjaan materi.");
  };

  const handleSaveNotes = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;

    if (onUpdateStudentNotes) {
      onUpdateStudentNotes(selectedStudent.id, teacherNoteInput);
    }
    showToast(`Catatan pembinaan untuk ${selectedStudent.full_name} berhasil disimpan.`);
    setSelectedStudent((prev) => (prev ? { ...prev, teacher_notes: teacherNoteInput } : null));
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>Manajemen Peserta Didik</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Daftar Siswa Binaan
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Pantau profil belajar, riwayat penyelesaian tugas, capaian kuis, dan catatan bimbingan guru.
          </p>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#98A2B3] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari siswa berdasarkan nama atau NISN..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E7EAF0] rounded-2xl text-xs text-[#172033] focus:outline-none focus:border-[#1557D6]"
          />
        </div>

        <select
          value={selectedClassFilter}
          onChange={(e) => setSelectedClassFilter(e.target.value)}
          className="px-3 py-2.5 bg-white border border-[#E7EAF0] rounded-2xl text-xs text-[#172033] font-medium focus:outline-none focus:border-[#1557D6]"
        >
          <option value="all">Semua Kelas yang Diampu</option>
          {assignedClasses.map((cls) => (
            <option key={cls.id} value={cls.id}>
              {cls.name}
            </option>
          ))}
        </select>
      </div>

      {/* Student List / Empty State */}
      {filteredStudents.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-[#E7EAF0] text-center max-w-md mx-auto space-y-3">
          <div className="w-14 h-14 rounded-3xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
            <Users className="w-7 h-7" />
          </div>
          <h3 className="text-sm font-bold text-[#172033]">
            {searchQuery ? "Siswa tidak ditemukan" : "Belum ada siswa di kelas Anda."}
          </h3>
          <p className="text-xs text-[#667085]">
            Daftarkan siswa melalui Class Workspace pada rombel kelas yang Anda ampu.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStudents.map((student) => {
            const studentSubs = submissions.filter((s) => s.student_id === student.id);
            const avg = student.average_score || 0;

            return (
              <div
                key={student.id}
                className="bg-white rounded-3xl p-5 border border-[#E7EAF0] shadow-xs hover:shadow-md hover:border-indigo-300 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Top Profile info */}
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-sm font-bold shrink-0">
                      {student.full_name.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-bold text-indigo-600 uppercase bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
                        {student.class_name}
                      </span>
                      <h3 className="text-sm font-bold text-[#172033] group-hover:text-indigo-600 transition-colors truncate mt-1">
                        {student.full_name}
                      </h3>
                      <p className="text-[11px] text-[#667085]">
                        NISN: {student.nisn || "-"}
                      </p>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-2 p-3 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0] text-center text-xs">
                    <div>
                      <span className="text-[10px] text-[#667085]">Progress</span>
                      <p className="font-bold text-[#172033] mt-0.5">{student.overall_progress || 0}%</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#667085]">Rata-rata</span>
                      <p className="font-bold text-blue-600 mt-0.5">{avg}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#667085]">Status</span>
                      <p className="font-bold text-emerald-600 mt-0.5">
                        {student.study_status || "Aktif"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-3 mt-4 border-t border-[#E7EAF0] flex items-center justify-between">
                  <span className="text-[11px] text-[#667085]">
                    Pairing: <strong className="text-[#172033] font-mono">{student.pairing_code || "-"}</strong>
                  </span>

                  <button
                    onClick={() => handleOpenStudentDetail(student)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Lihat Profil</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-2xl max-h-[85vh] rounded-3xl border border-[#E7EAF0] shadow-2xl flex flex-col overflow-hidden">
            <div className="p-6 border-b border-[#E7EAF0] flex items-center justify-between bg-[#F7F9FC]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-base font-bold">
                  {selectedStudent.full_name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-indigo-600 uppercase bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
                      {selectedStudent.class_name}
                    </span>
                    <span className="text-[11px] text-[#667085]">NISN: {selectedStudent.nisn || "-"}</span>
                  </div>
                  <h2 className="text-base font-bold text-[#172033] mt-0.5">
                    {selectedStudent.full_name}
                  </h2>
                </div>
              </div>

              <button
                onClick={() => setSelectedStudent(null)}
                className="w-8 h-8 rounded-full bg-white border border-[#E7EAF0] flex items-center justify-center text-[#667085] hover:text-[#172033]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-xs text-[#172033]">
              {/* Stats overview */}
              <div className="grid grid-cols-3 gap-3 p-4 bg-[#F7F9FC] rounded-2xl border border-[#E7EAF0] text-center">
                <div>
                  <p className="text-[10px] text-[#667085] font-bold uppercase">Progress Belajar</p>
                  <p className="text-lg font-bold text-[#172033] mt-0.5">{selectedStudent.overall_progress || 0}%</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#667085] font-bold uppercase">Rata-rata Nilai</p>
                  <p className="text-lg font-bold text-blue-600 mt-0.5">{selectedStudent.average_score || 0}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#667085] font-bold uppercase">Tugas Selesai</p>
                  <p className="text-lg font-bold text-emerald-600 mt-0.5">{selectedStudent.tasks_completed_count || 0}</p>
                </div>
              </div>

              {/* Teacher Notes Form */}
              <form onSubmit={handleSaveNotes} className="space-y-3">
                <label className="font-bold text-[#172033] flex items-center justify-between">
                  <span>Catatan Pembinaan & Karakter Siswa</span>
                  <span className="text-[10px] text-[#667085]">Tersimpan untuk guru & laporan</span>
                </label>
                <textarea
                  rows={4}
                  value={teacherNoteInput}
                  onChange={(e) => setTeacherNoteInput(e.target.value)}
                  placeholder="Tuliskan catatan perkembangan karakter atau kendala belajar siswa..."
                  className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-2xl text-xs text-[#172033] focus:outline-none focus:border-[#1557D6] resize-none"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                  >
                    Simpan Catatan Guru
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
