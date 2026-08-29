import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { QuickQuizItem, PracticeQuestion } from "../../types";
import {
  ArrowLeft,
  Zap,
  Clock,
  CheckCircle2,
  XCircle,
  Sparkles,
  RotateCcw,
  ChevronRight,
  Award,
} from "lucide-react";
import { GoldenTrophyIllustration } from "./StudentVisuals";

interface QuickQuizViewProps {
  quiz: QuickQuizItem;
  onBack: () => void;
  onFinishQuiz: () => void;
}

export const QuickQuizView: React.FC<QuickQuizViewProps> = ({
  quiz,
  onBack,
  onFinishQuiz,
}) => {
  const { addXP, showToast, studentProfile } = useApp();

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(
    quiz.durationMinutes * 60
  );
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [answers, setAnswers] = useState<
    { questionId: string; selected: number; isCorrect: boolean }[]
  >([]);

  useEffect(() => {
    if (isFinished) return;
    const timer = setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isFinished, currentIndex, selectedOption]);

  const currentQ: PracticeQuestion | undefined = quiz.questions[currentIndex];

  const handleFinish = () => {
    setIsFinished(true);
    addXP(quiz.xpReward);
    showToast(`⚡ Kuis Cepat Selesai! +${quiz.xpReward} XP`);
  };

  const handleNext = () => {
    if (selectedOption === null || !currentQ) return;
    const isCorrect = selectedOption === currentQ.correctAnswer;
    const updated = [
      ...answers,
      { questionId: currentQ.id, selected: selectedOption, isCorrect },
    ];
    setAnswers(updated);
    setSelectedOption(null);

    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      handleFinish();
    }
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const totalCorrect = answers.filter((a) => a.isCorrect).length;
  const score = Math.round((totalCorrect / quiz.questions.length) * 100);

  // ----------------------------------------------------
  // RESULT VIEW
  // ----------------------------------------------------
  if (isFinished) {
    return (
      <div className="space-y-6 pb-24 md:pb-12 max-w-xl mx-auto select-none">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E5E7EB] shadow-xs text-center space-y-4">
          <div className="w-16 h-16 mx-auto">
            <GoldenTrophyIllustration className="w-full h-full" />
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Kuis Kilat Selesai ⚡
            </span>
            <h1 className="text-xl sm:text-2xl font-black font-display text-[#111827]">
              Skor Kuis Kilat: {score} / 100
            </h1>
            <p className="text-xs text-[#6B7280]">
              Kamu menjawab benar {totalCorrect} dari {quiz.questions.length} soal dalam waktu singkat!
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 py-2">
            <span className="px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-600" /> +{quiz.xpReward} XP Kilat
            </span>
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            <button
              onClick={onFinishQuiz}
              className="w-full py-3.5 rounded-2xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer"
            >
              Kembali ke Menu Belajar
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // RUNNING QUIZ VIEW
  // ----------------------------------------------------
  if (!currentQ) return null;

  return (
    <div className="space-y-5 pb-24 md:pb-12 max-w-xl mx-auto select-none">
      {/* HEADER & COUNTDOWN TIMER */}
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-[#E5E7EB] shadow-2xs">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#6B7280] hover:text-[#111827] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Keluar</span>
        </button>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-black">
          <Clock className="w-4 h-4 text-rose-600 animate-pulse" />
          <span>{formatTimer(timeLeftSeconds)}</span>
        </div>

        <span className="text-xs font-bold text-[#1557D6]">
          Soal {currentIndex + 1} / {quiz.questions.length}
        </span>
      </div>

      {/* QUIZ CARD */}
      <div className="bg-white p-6 sm:p-7 rounded-3xl border border-[#E5E7EB] shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <span className="p-1 rounded-lg bg-amber-100 text-amber-800">
            <Zap className="w-4 h-4 text-amber-600" />
          </span>
          <span className="text-xs font-extrabold text-[#111827]">
            {quiz.title}
          </span>
        </div>

        <h2 className="text-sm sm:text-base font-bold text-[#111827] leading-relaxed">
          {currentQ.question}
        </h2>

        <div className="space-y-2.5 pt-2">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            return (
              <button
                key={idx}
                onClick={() => setSelectedOption(idx)}
                className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border text-left text-xs sm:text-sm transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#1557D6] bg-blue-50/90 text-[#1557D6] font-bold ring-2 ring-[#1557D6]/20"
                    : "border-[#E5E7EB] bg-[#F9FAFB] hover:bg-slate-100 text-[#1F2937]"
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-lg flex items-center justify-center font-black text-xs shrink-0 border ${
                    isSelected
                      ? "bg-[#1557D6] text-white border-[#1557D6]"
                      : "bg-white text-[#6B7280] border-[#E5E7EB]"
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1 font-medium">{opt}</span>
              </button>
            );
          })}
        </div>

        <button
          disabled={selectedOption === null}
          onClick={handleNext}
          className="w-full py-3.5 rounded-2xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs sm:text-sm font-bold disabled:opacity-50 transition-all shadow-xs cursor-pointer mt-2"
        >
          {currentIndex < quiz.questions.length - 1
            ? "Lanjut ke Soal Berikutnya ➔"
            : "Selesaikan Kuis Kilat ⚡"}
        </button>
      </div>
    </div>
  );
};
