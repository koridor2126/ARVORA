import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { QuizExamItem } from "../../types";
import {
  Brain,
  Clock,
  CheckCircle2,
  AlertCircle,
  Award,
  ChevronRight,
  RotateCcw,
  Sparkles,
  HelpCircle,
  Check,
  X,
  Play,
  Flame,
  Zap,
} from "lucide-react";
import { CURRICULUM_QUICK_QUIZZES, CURRICULUM_PRACTICE_SETS } from "../../data/curriculumData";

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const StudentQuizzesView: React.FC = () => {
  const {
    quizzesExams,
    studentProfile,
    recordQuizScore,
    showToast,
  } = useApp();

  const [activeTabType, setActiveTabType] = useState<"semua" | "kuis" | "ujian">("semua");
  
  // Interactive Quiz Runner State
  const [activeQuiz, setActiveQuiz] = useState<{
    id: string;
    title: string;
    subject: string;
    durationMinutes: number;
    questions: QuizQuestion[];
  } | null>(null);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [timeRemaining, setTimeRemaining] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [timeSpent, setTimeSpent] = useState<number>(0);

  // Filter quizzes
  const filteredQuizzes = quizzesExams.filter((q) => {
    if (activeTabType === "kuis") return q.type === "kuis";
    if (activeTabType === "ujian") return q.type === "ujian";
    return true;
  });

  // Timer effect
  useEffect(() => {
    if (!activeQuiz || isCompleted) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleFinishQuiz();
          return 0;
        }
        return prev - 1;
      });
      setTimeSpent((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [activeQuiz, isCompleted]);

  const handleStartQuiz = (item: QuizExamItem) => {
    // Generate questions for this quiz or use curriculum practice sets
    const defaultQuestions: QuizQuestion[] = [
      {
        question: "Diberikan barisan bilangan 4, 9, 14, 19, ... Berapakah nilai suku ke-15 (U₁₅)?",
        options: ["74", "79", "84", "89"],
        correctAnswer: 0,
        explanation: "Gunakan rumus Un = a + (n-1)b. a = 4, b = 5. U₁₅ = 4 + 14×5 = 4 + 70 = 74.",
      },
      {
        question: "Berapakah jumlah 10 suku pertama dari deret aritmetika 3 + 7 + 11 + ... ?",
        options: ["200", "210", "220", "230"],
        correctAnswer: 1,
        explanation: "Sn = n/2 (2a + (n-1)b). S₁₀ = 5 × (6 + 36) = 5 × 42 = 210.",
      },
      {
        question: "Sebuah segitiga siku-siku memiliki panjang sisi siku-siku 6 cm dan 8 cm. Berapakah panjang sisi miringnya?",
        options: ["9 cm", "10 cm", "12 cm", "14 cm"],
        correctAnswer: 1,
        explanation: "Teorema Pythagoras: c² = a² + b² = 36 + 64 = 100. c = √100 = 10 cm.",
      },
      {
        question: "Titik P terletak pada koordinat (-3, 4). Pada kuadran berapakah titik P berada?",
        options: ["Kuadran I", "Kuadran II", "Kuadran III", "Kuadran IV"],
        correctAnswer: 1,
        explanation: "Titik dengan absis (x) negatif dan ordinat (y) positif berada pada Kuadran II.",
      },
      {
        question: "Rumus suku ke-n suatu barisan adalah Un = 3n - 2. Berapakah nilai dari U₈?",
        options: ["20", "22", "24", "26"],
        correctAnswer: 1,
        explanation: "U₈ = 3(8) - 2 = 24 - 2 = 22.",
      },
    ];

    setActiveQuiz({
      id: item.id,
      title: item.title,
      subject: item.subject,
      durationMinutes: item.duration_minutes || 10,
      questions: defaultQuestions,
    });
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setTimeRemaining((item.duration_minutes || 10) * 60);
    setTimeSpent(0);
    setIsCompleted(false);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (isCompleted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: optionIndex,
    }));
  };

  const handleFinishQuiz = () => {
    if (!activeQuiz) return;
    let correct = 0;
    activeQuiz.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        correct++;
      }
    });

    const score = Math.round((correct / activeQuiz.questions.length) * 100);
    setQuizScore(score);
    setIsCompleted(true);

    recordQuizScore(
      activeQuiz.id,
      activeQuiz.title,
      score,
      activeQuiz.questions.length,
      correct,
      activeQuiz.questions.length - correct,
      timeSpent
    );
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  // If inside active quiz runner
  if (activeQuiz) {
    const currentQ = activeQuiz.questions[currentQuestionIndex];
    const totalQ = activeQuiz.questions.length;
    const answeredCount = Object.keys(selectedAnswers).length;

    if (isCompleted) {
      return (
        <div className="max-w-2xl mx-auto space-y-6 pb-24 select-none">
          <div className="bg-white rounded-3xl border border-[#E7EAF0] p-8 text-center shadow-lg space-y-6">
            <div className="w-20 h-20 rounded-3xl bg-blue-50 text-[#1557D6] flex items-center justify-center mx-auto shadow-inner">
              <Award className="w-10 h-10" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                {activeQuiz.subject}
              </div>
              <h2 className="text-2xl font-black text-[#172033]">Hasil Pengerjaan Kuis</h2>
              <p className="text-sm text-[#667085] mt-1">{activeQuiz.title}</p>
            </div>

            {/* Score Ring / Box */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50/50 border border-blue-200 rounded-2xl p-6 max-w-sm mx-auto">
              <div className="text-5xl font-black text-[#1557D6]">{quizScore}</div>
              <div className="text-xs font-bold text-[#667085] mt-1">Skor Akhir (Skala 100)</div>

              <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-blue-200/60 text-xs">
                <div>
                  <div className="font-extrabold text-emerald-600">
                    {Math.round((quizScore / 100) * totalQ)} Benar
                  </div>
                  <div className="text-[10px] text-[#667085]">Jawaban Tepat</div>
                </div>
                <div className="w-px h-6 bg-blue-200" />
                <div>
                  <div className="font-extrabold text-amber-600">+{Math.round(quizScore * 1.5)} XP</div>
                  <div className="text-[10px] text-[#667085]">XP Diperoleh</div>
                </div>
                <div className="w-px h-6 bg-blue-200" />
                <div>
                  <div className="font-extrabold text-[#172033]">{formatTimer(timeSpent)}</div>
                  <div className="text-[10px] text-[#667085]">Waktu</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  setSelectedAnswers({});
                  setCurrentQuestionIndex(0);
                  setTimeRemaining(activeQuiz.durationMinutes * 60);
                  setTimeSpent(0);
                  setIsCompleted(false);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#D0D5DD] text-xs font-bold text-[#344054] hover:bg-slate-100 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Ulangi Kuis
              </button>
              <button
                onClick={() => setActiveQuiz(null)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1557D6] hover:bg-[#1146B0] text-white text-xs font-bold shadow-xs cursor-pointer"
              >
                Kembali ke Daftar Kuis
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-3xl mx-auto space-y-5 pb-24 select-none">
        {/* Top Floating Header */}
        <div className="bg-white rounded-2xl border border-[#E7EAF0] p-4 flex items-center justify-between shadow-xs sticky top-16 z-20">
          <div>
            <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
              {activeQuiz.subject}
            </span>
            <h3 className="text-sm font-bold text-[#172033] mt-1 truncate max-w-xs sm:max-w-md">
              {activeQuiz.title}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-black">
              <Clock className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
              <span>{formatTimer(timeRemaining)}</span>
            </div>
            <button
              onClick={handleFinishQuiz}
              className="px-3.5 py-1.5 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1146B0] shadow-2xs cursor-pointer"
            >
              Selesai
            </button>
          </div>
        </div>

        {/* Stepper Question Tracker */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {activeQuiz.questions.map((_, idx) => {
            const isAnswered = selectedAnswers[idx] !== undefined;
            const isCurrent = idx === currentQuestionIndex;
            return (
              <button
                key={idx}
                onClick={() => setCurrentQuestionIndex(idx)}
                className={`w-8 h-8 rounded-lg text-xs font-extrabold flex items-center justify-center transition-all cursor-pointer ${
                  isCurrent
                    ? "bg-[#1557D6] text-white ring-2 ring-[#1557D6]/30 shadow-xs"
                    : isAnswered
                    ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                    : "bg-white text-[#667085] border border-[#E7EAF0] hover:bg-slate-100"
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-3xl border border-[#E7EAF0] p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center justify-between text-xs text-[#667085] border-b border-[#F2F4F7] pb-3">
            <span>Soal {currentQuestionIndex + 1} dari {totalQ}</span>
            <span>{answeredCount}/{totalQ} Terjawab</span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-[#172033] leading-relaxed">
            {currentQ.question}
          </h3>

          {/* Options */}
          <div className="space-y-3 pt-2">
            {currentQ.options.map((option, optIdx) => {
              const isSelected = selectedAnswers[currentQuestionIndex] === optIdx;
              const optionLetters = ["A", "B", "C", "D"];

              return (
                <button
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3 cursor-pointer ${
                    isSelected
                      ? "border-[#1557D6] bg-blue-50/70 shadow-xs ring-1 ring-[#1557D6]"
                      : "border-[#E7EAF0] bg-white hover:bg-slate-50 hover:border-slate-300"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-xl text-xs font-black flex items-center justify-center shrink-0 ${
                      isSelected
                        ? "bg-[#1557D6] text-white"
                        : "bg-slate-100 text-[#475467]"
                    }`}
                  >
                    {optionLetters[optIdx]}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#172033]">
                    {option}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Navigation Prev / Next */}
          <div className="flex items-center justify-between pt-6 border-t border-[#E7EAF0]">
            <button
              disabled={currentQuestionIndex === 0}
              onClick={() => setCurrentQuestionIndex((prev) => prev - 1)}
              className="px-4 py-2.5 rounded-xl border border-[#D0D5DD] text-xs font-bold text-[#344054] hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
            >
              Sebelumnya
            </button>

            {currentQuestionIndex < totalQ - 1 ? (
              <button
                onClick={() => setCurrentQuestionIndex((prev) => prev + 1)}
                className="px-5 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1146B0] text-white text-xs font-bold shadow-xs cursor-pointer"
              >
                Selanjutnya
              </button>
            ) : (
              <button
                onClick={handleFinishQuiz}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer"
              >
                Kumpulkan Jawaban
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 p-6 sm:p-8 text-white shadow-md">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-xs mb-3">
              <Brain className="w-3.5 h-3.5" />
              <span>Pusat Uji Kompetensi</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Kuis Cepat & Simulasi Ujian
            </h1>
            <p className="text-sm text-indigo-100 mt-1 max-w-xl">
              Uji pemahaman materi dengan kuis interaktif, raih nilai terbaik, dan siapkan diri menghadapi Penilaian Sumatif Akhir Semester (SAS).
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 p-3.5 rounded-xl backdrop-blur-xs border border-white/10 shrink-0">
            <div className="text-center px-2">
              <div className="text-2xl font-black">{quizzesExams.length}</div>
              <div className="text-[11px] text-indigo-100">Kuis Tersedia</div>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center px-2">
              <div className="text-2xl font-black text-amber-200">
                {studentProfile.today_questions_solved}
              </div>
              <div className="text-[11px] text-indigo-100">Soal Hari Ini</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Filter */}
      <div className="flex items-center gap-2 border-b border-[#E7EAF0] pb-2">
        {[
          { id: "semua", label: "Semua Kuis & Ujian" },
          { id: "kuis", label: "Kuis Harian" },
          { id: "ujian", label: "Simulasi Ujian (SAS/PTS)" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTabType(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTabType === tab.id
                ? "bg-[#1557D6] text-white shadow-xs"
                : "bg-white text-[#4B5563] hover:bg-slate-100 border border-[#E7EAF0]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Quizzes List */}
      {filteredQuizzes.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#E7EAF0] p-8">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-3">
            <Brain className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-[#172033]">Belum ada kuis aktif</h3>
          <p className="text-xs text-[#667085] mt-1 max-w-sm mx-auto">
            Kuis atau ujian dari guru dan sistem Kurikulum Merdeka akan otomatis muncul di sini.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredQuizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="bg-white rounded-2xl border border-[#E7EAF0] p-5 hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {quiz.subject}
                  </span>
                  <span className="text-[11px] font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                    {quiz.type === "kuis" ? "Kuis Harian" : "Ujian Sumatif"}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#172033]">
                  {quiz.title}
                </h3>

                <p className="text-xs text-[#667085]">
                  Kelas: {quiz.class_name} • Kurikulum Merdeka
                </p>
              </div>

              <div className="pt-3 border-t border-[#F2F4F7] flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-[#667085]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-600" />
                    {quiz.duration_minutes} Menit
                  </span>
                  <span>• {quiz.total_questions} Soal</span>
                </div>

                <button
                  onClick={() => handleStartQuiz(quiz)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1146B0] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Mulai
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
