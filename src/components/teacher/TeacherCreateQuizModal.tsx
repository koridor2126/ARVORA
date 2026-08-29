import React, { useState, useEffect } from "react";
import { X, Brain, Plus } from "lucide-react";
import { EcosystemClass, QuizExamItem } from "../../types";

interface TeacherCreateQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  assignedClasses: EcosystemClass[];
  teacherSubject: string;
  defaultClassId?: string;
  onCreateQuiz: (quiz: Partial<QuizExamItem>) => void;
  showToast: (msg: string) => void;
}

export const TeacherCreateQuizModal: React.FC<TeacherCreateQuizModalProps> = ({
  isOpen,
  onClose,
  assignedClasses,
  teacherSubject,
  defaultClassId,
  onCreateQuiz,
  showToast,
}) => {
  const [selectedClassId, setSelectedClassId] = useState(
    defaultClassId || (assignedClasses.length > 0 ? assignedClasses[0].id : "")
  );
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState(teacherSubject || "Matematika");
  const [quizType, setQuizType] = useState<"kuis" | "ujian">("kuis");
  const [duration, setDuration] = useState(30);
  const [totalQuestions, setTotalQuestions] = useState(10);
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (defaultClassId) {
      setSelectedClassId(defaultClassId);
    } else if (assignedClasses.length > 0 && !selectedClassId) {
      setSelectedClassId(assignedClasses[0].id);
    }
  }, [defaultClassId, assignedClasses]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const targetClass = assignedClasses.find((c) => c.id === selectedClassId);

    onCreateQuiz({
      title: title.trim(),
      class_id: selectedClassId,
      class_name: targetClass ? targetClass.name : "Kelas",
      subject: subject || "Matematika",
      type: quizType,
      duration_minutes: Number(duration),
      total_questions: Number(totalQuestions),
      description: description.trim() || "Kuis evaluasi pemahaman materi.",
      average_score: 0,
      is_published: true,
      status: "Aktif",
    });

    setTitle("");
    setDescription("");
    onClose();
    showToast(`Kuis "${title}" berhasil dibuat dan diaktifkan.`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in select-none">
      <div className="bg-white w-full max-w-lg rounded-3xl border border-[#E7EAF0] shadow-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[#E7EAF0] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Brain className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-[#172033]">
              Buat Kuis & Evaluasi Baru
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F7F9FC] flex items-center justify-center text-[#667085] hover:text-[#172033]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-bold text-[#172033]">Judul Kuis / Ujian</label>
            <input
              type="text"
              required
              placeholder="Contoh: Kuis Formatif Bab 1 - Pola Bilangan"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-purple-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-bold text-[#172033]">Target Rombel Kelas</label>
              <select
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-purple-600"
              >
                {assignedClasses.map((cls) => (
                  <option key={cls.id} value={cls.id}>
                    Rombel {cls.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-[#172033]">Jenis Asesmen</label>
              <select
                value={quizType}
                onChange={(e) => setQuizType(e.target.value as any)}
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-purple-600"
              >
                <option value="kuis">Kuis Interaktif (Latihan)</option>
                <option value="ujian">Ujian Sumatif (Formal)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-bold text-[#172033]">Durasi Pengerjaan (Menit)</label>
              <input
                type="number"
                min="5"
                max="180"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-purple-600"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-[#172033]">Jumlah Butir Soal</label>
              <input
                type="number"
                min="1"
                max="50"
                value={totalQuestions}
                onChange={(e) => setTotalQuestions(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-purple-600"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#172033]">Deskripsi & Petunjuk</label>
            <textarea
              rows={3}
              placeholder="Tuliskan petunjuk pengerjaan kuis..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-purple-600 resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-[#E7EAF0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#F7F9FC] text-[#667085] font-bold text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-xs"
            >
              Terbitkan Kuis
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
