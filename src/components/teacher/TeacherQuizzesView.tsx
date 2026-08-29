import React, { useState } from "react";
import {
  Brain,
  Plus,
  Search,
  Clock,
  Award,
  Trash2,
  Edit3,
  CheckCircle2,
  HelpCircle,
  BarChart3,
  Eye,
} from "lucide-react";
import { QuizExamItem, EcosystemClass } from "../../types";

interface TeacherQuizzesViewProps {
  quizzes: QuizExamItem[];
  assignedClasses: EcosystemClass[];
  onOpenCreateQuizModal: () => void;
  onDeleteQuiz: (quizId: string) => void;
}

export const TeacherQuizzesView: React.FC<TeacherQuizzesViewProps> = ({
  quizzes,
  assignedClasses,
  onOpenCreateQuizModal,
  onDeleteQuiz,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClassFilter, setSelectedClassFilter] = useState("all");
  const [previewQuiz, setPreviewQuiz] = useState<QuizExamItem | null>(null);

  const filteredQuizzes = quizzes.filter((q) => {
    const matchesSearch =
      q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (q.class_name && q.class_name.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesClass = selectedClassFilter === "all" || q.class_id === selectedClassFilter;

    return matchesSearch && matchesClass;
  });

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold mb-2">
            <Brain className="w-3.5 h-3.5" />
            <span>Bank Kuis & Ujian Digital</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Kuis & Evaluasi Belajar
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Buat latihan soal pilihan ganda, kuis interaktif berwaktu, dan ujian sumatif terstandar.
          </p>
        </div>

        <button
          onClick={onOpenCreateQuizModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Kuis Baru</span>
        </button>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#98A2B3] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari kuis berdasarkan judul atau mata pelajaran..."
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
          <option value="all">Semua Kelas</option>
          {assignedClasses.map((cls) => (
            <option key={cls.id} value={cls.id}>
              {cls.name}
            </option>
          ))}
        </select>
      </div>

      {/* Quizzes List / Empty State */}
      {filteredQuizzes.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-[#E7EAF0] text-center max-w-md mx-auto space-y-4">
          <div className="w-14 h-14 rounded-3xl bg-purple-50 text-purple-600 flex items-center justify-center mx-auto">
            <Brain className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#172033]">
              {searchQuery ? "Kuis tidak ditemukan" : "Belum ada kuis atau ujian."}
            </h3>
            <p className="text-xs text-[#667085]">
              {searchQuery
                ? "Coba gunakan kata kunci kuis lainnya."
                : "Buat kuis latihan soal interaktif pertama untuk menguji pemahaman siswa."}
            </p>
          </div>
          <button
            onClick={onOpenCreateQuizModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Kuis Pertama</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredQuizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="bg-white rounded-3xl p-5 border border-[#E7EAF0] shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold text-purple-700 uppercase bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
                    {quiz.class_name || "Kelas"} • {quiz.subject}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#F7F9FC] text-[#667085] border border-[#E7EAF0]">
                    {quiz.type === "kuis" ? "Kuis Interaktif" : "Ujian Sumatif"}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#172033] group-hover:text-purple-700 transition-colors line-clamp-1">
                    {quiz.title}
                  </h3>
                  <p className="text-[11px] text-[#667085] line-clamp-2 mt-1">
                    {quiz.description || "Evaluasi pemahaman konsep capaian pembelajaran."}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 p-2.5 bg-[#F7F9FC] rounded-xl border border-[#E7EAF0] text-center text-xs">
                  <div>
                    <span className="text-[10px] text-[#667085]">Durasi</span>
                    <p className="font-bold text-[#172033] mt-0.5">{quiz.duration_minutes || 30} Mnt</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#667085]">Jumlah Soal</span>
                    <p className="font-bold text-[#172033] mt-0.5">{quiz.total_questions || 10} Butir</p>
                  </div>
                </div>
              </div>

              <div className="pt-3 mt-4 border-t border-[#E7EAF0] flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-600">
                  Rata-rata: {quiz.average_score || 0}
                </span>

                <button
                  onClick={() => onDeleteQuiz(quiz.id)}
                  className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
                  title="Hapus Kuis"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
