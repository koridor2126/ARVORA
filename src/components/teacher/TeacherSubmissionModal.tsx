import React, { useState } from "react";
import {
  X,
  FileCheck,
  CheckCircle2,
  Clock,
  User,
  Star,
  MessageSquare,
  FileText,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { Assignment, StudentSubmission, ClassStudent } from "../../types";

interface TeacherSubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  assignment: Assignment | null;
  submissions: StudentSubmission[];
  students: ClassStudent[];
  onGradeSubmission: (submissionId: string, score: number, feedback?: string) => void;
}

export const TeacherSubmissionModal: React.FC<TeacherSubmissionModalProps> = ({
  isOpen,
  onClose,
  assignment,
  submissions,
  students,
  onGradeSubmission,
}) => {
  if (!isOpen || !assignment) return null;

  // Filter submissions for this assignment
  const taskSubmissions = submissions.filter((s) => s.assignment_id === assignment.id);
  const classStudents = students.filter((s) => s.class_id === assignment.class_id);

  const [selectedSubmissionId, setSelectedSubmissionId] = useState<string>(
    taskSubmissions.length > 0 ? taskSubmissions[0].id : ""
  );

  const activeSubmission = taskSubmissions.find((s) => s.id === selectedSubmissionId) || (taskSubmissions[0] || null);

  const [scoreInput, setScoreInput] = useState<number>(
    activeSubmission && activeSubmission.score !== undefined ? activeSubmission.score : 85
  );
  const [feedbackInput, setFeedbackInput] = useState<string>(
    activeSubmission && activeSubmission.feedback ? activeSubmission.feedback : "Pengerjaan sangat rapi dan sistematis. Terus tingkatkan!"
  );

  // When active submission changes, update state
  const handleSelectSubmission = (sub: StudentSubmission) => {
    setSelectedSubmissionId(sub.id);
    setScoreInput(sub.score !== undefined ? sub.score : 85);
    setFeedbackInput(sub.feedback || "Pengerjaan sangat rapi dan sistematis. Terus tingkatkan!");
  };

  const handleSaveGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSubmission) return;

    onGradeSubmission(activeSubmission.id, Number(scoreInput), feedbackInput);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in select-none">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-3xl border border-[#E7EAF0] shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-[#E7EAF0] flex items-center justify-between bg-[#F7F9FC]">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                {assignment.class_name} • {assignment.subject}
              </span>
              <span className="text-[10px] text-[#667085]">
                {taskSubmissions.length} dari {classStudents.length} siswa mengumpulkan
              </span>
            </div>
            <h2 className="text-base font-bold text-[#172033] mt-1">
              Pemeriksaan & Penilaian Tugas: {assignment.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-[#E7EAF0] flex items-center justify-center text-[#667085] hover:text-[#172033] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Layout: 2 Columns (Student List on Left, Grading form on Right) */}
        {taskSubmissions.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-14 h-14 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
              <FileText className="w-7 h-7" />
            </div>
            <h3 className="text-sm font-bold text-[#172033]">
              Belum ada tugas yang dikumpulkan siswa.
            </h3>
            <p className="text-xs text-[#667085] max-w-sm mx-auto">
              Pengumpulan tugas oleh siswa kelas {assignment.class_name} akan otomatis tampil di sini untuk Anda periksa dan beri nilai.
            </p>
          </div>
        ) : (
          <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
            {/* Left Column: Submissions List */}
            <div className="md:col-span-5 border-r border-[#E7EAF0] p-4 overflow-y-auto space-y-2 bg-[#F7F9FC]/50">
              <p className="text-[11px] font-bold text-[#667085] uppercase tracking-wider px-1">
                Daftar Pengumpulan ({taskSubmissions.length})
              </p>

              {taskSubmissions.map((sub) => {
                const isSelected = activeSubmission && activeSubmission.id === sub.id;
                const isGraded = sub.status === "Sudah Dinilai";

                return (
                  <button
                    key={sub.id}
                    onClick={() => handleSelectSubmission(sub)}
                    className={`w-full p-3 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                      isSelected
                        ? "bg-white border-[#1557D6] shadow-xs ring-1 ring-[#1557D6]"
                        : "bg-white border-[#E7EAF0] hover:border-slate-300"
                    }`}
                  >
                    <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0">
                      {sub.student_name.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="text-xs font-bold text-[#172033] truncate">
                          {sub.student_name}
                        </h4>
                        {isGraded ? (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                            {sub.score}
                          </span>
                        ) : (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200">
                            Belum Dinilai
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-[#667085] mt-0.5">
                        Dikumpulkan: {sub.submitted_at || "Tepat Waktu"}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Grading Workspace */}
            {activeSubmission ? (
              <div className="md:col-span-7 p-5 overflow-y-auto space-y-5">
                {/* Student Info Card */}
                <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-[#172033]">
                        {activeSubmission.student_name}
                      </h3>
                      <p className="text-[11px] text-[#667085]">
                        NISN: {activeSubmission.student_nisn || "-"} • Kelas: {activeSubmission.class_name}
                      </p>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                        activeSubmission.status === "Sudah Dinilai"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-rose-50 text-rose-700 border border-rose-200"
                      }`}
                    >
                      {activeSubmission.status}
                    </span>
                  </div>

                  {/* Submission Body / File */}
                  <div className="pt-2 border-t border-[#E7EAF0] text-xs">
                    <p className="font-semibold text-[#667085] mb-1">Catatan Jawaban Siswa:</p>
                    <div className="p-3 bg-white rounded-xl border border-[#E7EAF0] text-[#172033] leading-relaxed">
                      {activeSubmission.notes || "Jawaban tugas dan langkah-langkah pengerjaan telah dilampirkan sesuai instruksi guru."}
                    </div>
                  </div>
                </div>

                {/* Grading Form */}
                <form onSubmit={handleSaveGrade} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#172033] flex items-center justify-between">
                      <span>Beri Nilai (Skala 0 - 100)</span>
                      <span className="text-blue-600 font-bold text-sm">{scoreInput} / 100</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={scoreInput}
                      onChange={(e) => setScoreInput(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#E7EAF0] rounded-xl text-sm font-bold text-[#172033] focus:outline-none focus:border-[#1557D6]"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#172033]">
                      Catatan & Feedback Pendidik
                    </label>
                    <textarea
                      rows={3}
                      value={feedbackInput}
                      onChange={(e) => setFeedbackInput(e.target.value)}
                      placeholder="Tuliskan umpan balik konstruktif untuk memotivasi siswa..."
                      className="w-full px-3.5 py-2 bg-white border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-[#1557D6] resize-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
                    >
                      <FileCheck className="w-4 h-4" />
                      <span>Simpan & Rilis Nilai</span>
                    </button>
                  </div>
                </form>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};
