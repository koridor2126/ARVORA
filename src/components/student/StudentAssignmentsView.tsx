import React, { useState, useMemo } from "react";
import { useApp } from "../../context/AppContext";
import { Assignment, StudentSubmission } from "../../types";
import {
  FileText,
  Search,
  Clock,
  CheckCircle2,
  AlertCircle,
  Award,
  ChevronRight,
  Upload,
  Send,
  X,
  FileCheck,
  Calendar,
  User,
  Sparkles,
  BookOpen,
  Filter,
} from "lucide-react";

type FilterStatus = "semua" | "belum_dikerjakan" | "sudah_dikumpulkan" | "sudah_dinilai";

export const StudentAssignmentsView: React.FC = () => {
  const {
    assignments,
    submissions,
    currentUser,
    studentProfile,
    submitAssignment,
    setActiveTab,
    showToast,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<FilterStatus>("semua");
  const [activeAssignment, setActiveAssignment] = useState<Assignment | null>(null);
  const [answerText, setAnswerText] = useState("");
  const [attachedFileName, setAttachedFileName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Student's class assignments or general assignments matching level
  const studentAssignments = useMemo(() => {
    return assignments.filter((asg) => {
      // If assignment has class_id or grade, match or show for student
      return true;
    });
  }, [assignments]);

  // Map submissions by assignment id for the logged-in student
  const submissionMap = useMemo(() => {
    const map = new Map<string, StudentSubmission>();
    submissions.forEach((sub) => {
      if (sub.student_id === currentUser.id || sub.student_name === currentUser.full_name) {
        map.set(sub.assignment_id, sub);
      }
    });
    return map;
  }, [submissions, currentUser]);

  // Filter and search
  const filteredAssignments = useMemo(() => {
    const q = (searchQuery || "").toLowerCase();
    return studentAssignments.filter((asg) => {
      const titleMatch = (asg.title || "").toLowerCase().includes(q);
      const subjMatch = (asg.subject || "").toLowerCase().includes(q);
      const teacherMatch = (asg.teacher_name || "").toLowerCase().includes(q);
      const matchesSearch = titleMatch || subjMatch || teacherMatch;

      if (!matchesSearch) return false;

      const sub = submissionMap.get(asg.id);
      if (selectedFilter === "belum_dikerjakan") return !sub;
      if (selectedFilter === "sudah_dikumpulkan") return sub && sub.status === "Belum Dinilai";
      if (selectedFilter === "sudah_dinilai") return sub && sub.status === "Sudah Dinilai";
      return true;
    });
  }, [studentAssignments, searchQuery, selectedFilter, submissionMap]);

  const handleOpenAssignment = (asg: Assignment) => {
    setActiveAssignment(asg);
    const existingSub = submissionMap.get(asg.id);
    if (existingSub) {
      setAnswerText(existingSub.notes || "");
      setAttachedFileName(existingSub.file_url ? "lampiran_tugas_saya.pdf" : "");
    } else {
      setAnswerText("");
      setAttachedFileName("");
    }
  };

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setAttachedFileName(files[0].name);
      showToast(`File "${files[0].name}" berhasil dilampirkan.`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAssignment) return;
    if (!answerText.trim() && !attachedFileName) {
      showToast("Harap isi teks jawaban atau lampirkan file tugas.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      submitAssignment(
        activeAssignment.id,
        answerText.trim(),
        attachedFileName ? `https://storage.arvora.id/uploads/${attachedFileName}` : undefined
      );
      setIsSubmitting(false);
      setActiveAssignment(null);
    }, 600);
  };

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 sm:p-8 text-white shadow-md">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-xs mb-3">
              <FileText className="w-3.5 h-3.5" />
              <span>Tugas & Asesmen Mandiri</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Tugas & Pekerjaan Rumah
            </h1>
            <p className="text-sm text-blue-100 mt-1 max-w-xl">
              Kerjakan tugas dari gurumu tepat waktu, kumpulkan lembar jawaban, dan pantau nilai beserta catatan evaluasi secara langsung.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 p-3.5 rounded-xl backdrop-blur-xs border border-white/10 shrink-0">
            <div className="text-center px-2">
              <div className="text-2xl font-black">{studentAssignments.length}</div>
              <div className="text-[11px] text-blue-100">Total Tugas</div>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center px-2">
              <div className="text-2xl font-black text-amber-200">
                {studentAssignments.filter((a) => !submissionMap.has(a.id)).length}
              </div>
              <div className="text-[11px] text-blue-100">Belum Selesai</div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls: Search & Tabs */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {[
            { id: "semua", label: "Semua" },
            { id: "belum_dikerjakan", label: "Belum Dikerjakan" },
            { id: "sudah_dikumpulkan", label: "Sudah Dikirim" },
            { id: "sudah_dinilai", label: "Sudah Dinilai" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id as FilterStatus)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedFilter === tab.id
                  ? "bg-[#1557D6] text-white shadow-xs"
                  : "bg-white text-[#4B5563] hover:bg-slate-100 border border-[#E7EAF0]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari tugas atau mapel..."
            className="w-full pl-9 pr-3.5 py-2 bg-white border border-[#E7EAF0] rounded-xl text-xs text-[#172033] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#1557D6]/20 focus:border-[#1557D6]"
          />
        </div>
      </div>

      {/* Assignments List */}
      {filteredAssignments.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#E7EAF0] p-8">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#1557D6] flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-[#172033]">
            {searchQuery ? "Tugas tidak ditemukan" : "Tidak ada tugas dalam kategori ini"}
          </h3>
          <p className="text-xs text-[#667085] mt-1 max-w-sm mx-auto">
            {searchQuery
              ? "Coba kata kunci pencarian lain atau ubah filter status tugas."
              : "Semua tugas pada kategori ini telah selesai atau belum ada tugas baru dari guru."}
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredAssignments.map((asg) => {
            const sub = submissionMap.get(asg.id);
            const isGraded = sub && sub.status === "Sudah Dinilai";
            const isSubmitted = sub && sub.status === "Belum Dinilai";

            return (
              <div
                key={asg.id}
                onClick={() => handleOpenAssignment(asg)}
                className="bg-white rounded-2xl border border-[#E7EAF0] p-5 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                      {asg.subject}
                    </span>
                    <span className="text-xs text-[#667085] flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      {asg.teacher_name}
                    </span>
                    <span className="text-xs text-[#667085]">• {asg.class_name}</span>
                  </div>

                  <h3 className="text-base font-bold text-[#172033] hover:text-[#1557D6] transition-colors">
                    {asg.title}
                  </h3>

                  <p className="text-xs text-[#667085] line-clamp-2 leading-relaxed">
                    {asg.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-[#667085] pt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-600" />
                      Tenggat: <strong className="text-[#172033]">{asg.due_date || asg.deadline || "Besok, 23:59"}</strong>
                    </span>
                    {asg.max_score && (
                      <span>Max Nilai: <strong className="text-[#172033]">{asg.max_score}</strong></span>
                    )}
                  </div>
                </div>

                {/* Status Badge & Action */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-[#F2F4F7]">
                  {isGraded ? (
                    <div className="flex sm:flex-col items-center sm:items-end gap-1.5">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <Award className="w-3.5 h-3.5" />
                        Nilai: {sub.score}/{asg.max_score || 100}
                      </span>
                      <span className="text-[10px] text-emerald-600 font-bold">Sudah Dinilai</span>
                    </div>
                  ) : isSubmitted ? (
                    <div className="flex sm:flex-col items-center sm:items-end gap-1.5">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                        <FileCheck className="w-3.5 h-3.5" />
                        Terkirim
                      </span>
                      <span className="text-[10px] text-[#667085]">Menunggu Penilaian</span>
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
                      <Clock className="w-3.5 h-3.5" />
                      Belum Dikerjakan
                    </span>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenAssignment(asg);
                    }}
                    className={`inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isGraded
                        ? "bg-slate-100 text-[#172033] hover:bg-slate-200"
                        : isSubmitted
                        ? "bg-blue-50 text-[#1557D6] hover:bg-blue-100 border border-blue-200"
                        : "bg-[#1557D6] text-white hover:bg-[#1146B0] shadow-xs"
                    }`}
                  >
                    {isGraded ? "Lihat Evaluasi" : isSubmitted ? "Ubah Jawaban" : "Kerjakan Tugas"}
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Assignment Modal / Submission Drawer */}
      {activeAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-2xl rounded-2xl border border-[#E7EAF0] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-5 border-b border-[#E7EAF0] flex items-center justify-between bg-[#F7F9FC]">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-blue-100 text-blue-700">
                    {activeAssignment.subject}
                  </span>
                  <span className="text-xs text-[#667085]">
                    Pengampu: {activeAssignment.teacher_name}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#172033]">
                  {activeAssignment.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveAssignment(null)}
                className="p-1.5 rounded-lg text-[#667085] hover:bg-[#E7EAF0] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              {/* Instructions Box */}
              <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1557D6]">
                  <Sparkles className="w-4 h-4" />
                  Instruksi & Petunjuk Pengerjaan
                </div>
                <p className="text-xs text-[#344054] leading-relaxed whitespace-pre-line">
                  {activeAssignment.description}
                </p>
                <div className="flex items-center gap-4 text-[11px] text-[#475467] pt-2 border-t border-blue-200/60">
                  <span>📅 Tenggat: <strong>{activeAssignment.due_date || activeAssignment.deadline || "Besok, 23:59"}</strong></span>
                  <span>🏆 Bobot Nilai Maksimal: <strong>{activeAssignment.max_score || 100} poin</strong></span>
                </div>
              </div>

              {/* Evaluation Feedback if Graded */}
              {submissionMap.get(activeAssignment.id)?.status === "Sudah Dinilai" && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-emerald-600" />
                      Hasil Evaluasi Guru
                    </span>
                    <span className="text-sm font-black text-emerald-700 px-3 py-1 rounded-full bg-emerald-100">
                      Nilai: {submissionMap.get(activeAssignment.id)?.score} / {activeAssignment.max_score || 100}
                    </span>
                  </div>
                  <p className="text-xs text-emerald-900 leading-relaxed bg-white/80 p-3 rounded-lg border border-emerald-200/60">
                    "{submissionMap.get(activeAssignment.id)?.feedback || "Pekerjaan rapi dan penyelesaian soal sesuai dengan konsep."}"
                  </p>
                </div>
              )}

              {/* Submission Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1.5">
                    Teks Jawaban / Penjelasan Kamu
                  </label>
                  <textarea
                    rows={6}
                    value={answerText}
                    onChange={(e) => setAnswerText(e.target.value)}
                    placeholder="Tuliskan rangkuman langkah pengerjaan, uraian rumus, atau analisis jawabanmu di sini..."
                    className="w-full p-3.5 bg-white border border-[#D0D5DD] rounded-xl text-xs text-[#172033] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#1557D6]/20 focus:border-[#1557D6] leading-relaxed resize-y"
                  />
                </div>

                {/* File Upload Simulation */}
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1.5">
                    Lampiran Berkas / Lembar Foto Soal (Opsional)
                  </label>
                  <div className="border-2 border-dashed border-[#D0D5DD] hover:border-[#1557D6] rounded-xl p-4 text-center bg-[#F9FAFB] hover:bg-blue-50/30 transition-all cursor-pointer relative">
                    <input
                      type="file"
                      id="assignment-file"
                      onChange={handleFileAttach}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    />
                    <Upload className="w-6 h-6 text-[#1557D6] mx-auto mb-1.5" />
                    <div className="text-xs font-semibold text-[#172033]">
                      {attachedFileName ? (
                        <span className="text-[#1557D6] font-bold">📄 {attachedFileName}</span>
                      ) : (
                        "Klik untuk unggah file jawaban atau seret ke sini"
                      )}
                    </div>
                    <p className="text-[11px] text-[#667085] mt-0.5">
                      Mendukung PDF, DOCX, JPG, PNG (Maks 15MB)
                    </p>
                  </div>
                </div>

                {/* Modal Footer Actions */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E7EAF0]">
                  <button
                    type="button"
                    onClick={() => setActiveAssignment(null)}
                    className="px-4 py-2.5 rounded-xl border border-[#D0D5DD] text-xs font-bold text-[#344054] hover:bg-slate-100 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1146B0] text-white text-xs font-bold transition-all shadow-xs cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {isSubmitting
                      ? "Mengirim..."
                      : submissionMap.has(activeAssignment.id)
                      ? "Perbarui Pengumpulan"
                      : "Kirim Tugas Sekarang"}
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
