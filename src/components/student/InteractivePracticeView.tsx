import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { PracticeSet, PracticeQuestion } from "../../types";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Sparkles,
  Award,
  Clock,
  RotateCcw,
  BookOpen,
  ChevronRight,
  HelpCircle,
  Bot,
} from "lucide-react";
import { GoldenTrophyIllustration, MentorAIRobot3DIllustration } from "./StudentVisuals";

interface InteractivePracticeViewProps {
  practiceSet: PracticeSet;
  onBack: () => void;
  onContinueNextTopic: () => void;
  onAskMentorAI: (context: { subject: string; topic: string; query?: string }) => void;
}

export const InteractivePracticeView: React.FC<InteractivePracticeViewProps> = ({
  practiceSet,
  onBack,
  onContinueNextTopic,
  onAskMentorAI,
}) => {
  const { addXP, showToast, studentProfile } = useApp();

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [userAnswers, setUserAnswers] = useState<
    { questionId: string; selected: number; isCorrect: boolean }[]
  >([]);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [secondsElapsed, setSecondsElapsed] = useState<number>(0);
  const [showAllExplanations, setShowAllExplanations] = useState<boolean>(false);

  useEffect(() => {
    let timer: any;
    if (!isFinished) {
      timer = setInterval(() => {
        setSecondsElapsed((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isFinished]);

  const currentQ: PracticeQuestion | undefined = practiceSet.questions[currentIndex];

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null || !currentQ) return;
    setIsSubmitted(true);

    const isCorrect = selectedOption === currentQ.correctAnswer;
    const answerRecord = {
      questionId: currentQ.id,
      selected: selectedOption,
      isCorrect,
    };

    setUserAnswers((prev) => [...prev, answerRecord]);

    if (isCorrect) {
      addXP(currentQ.xpReward);
      showToast(`✓ Jawaban Benar! +${currentQ.xpReward} XP`);
    } else {
      showToast(`✕ Belum tepat. Pelajari pembahasan di bawah ya!`);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < practiceSet.questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      // Finished all questions
      setIsFinished(true);
      const totalCorrect = userAnswers.filter((a) => a.isCorrect).length + (selectedOption === currentQ?.correctAnswer ? 1 : 0);
      const finalScore = Math.round((totalCorrect / practiceSet.questions.length) * 100);
      addXP(50); // Completion bonus
      showToast(`🎉 Latihan Selesai! Skor: ${finalScore}`);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setUserAnswers([]);
    setIsFinished(false);
    setSecondsElapsed(0);
    setShowAllExplanations(false);
  };

  const totalCorrect = userAnswers.filter((a) => a.isCorrect).length;
  const score = Math.round((totalCorrect / practiceSet.questions.length) * 100);

  // ----------------------------------------------------
  // RESULT SCREEN (Latihan Selesai)
  // ----------------------------------------------------
  if (isFinished) {
    return (
      <div className="space-y-6 pb-24 md:pb-12 max-w-2xl mx-auto select-none">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E5E7EB] shadow-xs text-center space-y-5">
          <div className="w-20 h-20 mx-auto flex items-center justify-center">
            <GoldenTrophyIllustration className="w-full h-full" />
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Latihan Selesai!
            </span>
            <h1 className="text-2xl sm:text-3xl font-black font-display text-[#111827]">
              Kerja Bagus, {studentProfile.grade}! 🎉
            </h1>
            <p className="text-xs sm:text-sm text-[#6B7280]">
              Kamu telah menyelesaikan 10 soal latihan <strong>{practiceSet.title}</strong>
            </p>
          </div>

          {/* 3 STATS PILLS */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <div>
              <div className="text-[11px] font-semibold text-[#64748B]">Nilai Latihan</div>
              <div className="text-xl sm:text-2xl font-black text-[#1557D6] mt-0.5">
                {score}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-semibold text-[#64748B]">Benar / Total</div>
              <div className="text-xl sm:text-2xl font-black text-emerald-600 mt-0.5">
                {totalCorrect} / {practiceSet.questions.length}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-semibold text-[#64748B]">Total Waktu</div>
              <div className="text-xl sm:text-2xl font-black text-purple-600 mt-0.5">
                {formatTime(secondsElapsed)}
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              onClick={() => setShowAllExplanations(!showAllExplanations)}
              className="w-full sm:w-1/2 py-3 rounded-2xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-[#1557D6] text-xs sm:text-sm font-bold transition-all cursor-pointer"
            >
              {showAllExplanations ? "Tutup Pembahasan" : "🔍 Lihat Pembahasan Lengkap"}
            </button>

            <button
              onClick={handleRestart}
              className="w-full sm:w-1/2 py-3 rounded-2xl border border-[#E5E7EB] bg-slate-50 hover:bg-white text-[#111827] text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#6B7280]" />
              <span>Ulangi Latihan</span>
            </button>
          </div>

          <button
            onClick={onContinueNextTopic}
            className="w-full py-3.5 rounded-2xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs sm:text-sm font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Lanjut ke Materi / Bab Berikutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* ALL EXPLANATIONS ACCORDION */}
        {showAllExplanations && (
          <div className="space-y-4 pt-2">
            <h2 className="text-sm font-black text-[#111827]">
              Review & Pembahasan Seluruh Soal:
            </h2>
            {practiceSet.questions.map((q, idx) => {
              const ans = userAnswers.find((u) => u.questionId === q.id);
              const isAnsCorrect = ans?.isCorrect;
              return (
                <div
                  key={q.id}
                  className={`p-5 rounded-3xl border bg-white space-y-2.5 shadow-2xs ${
                    isAnsCorrect ? "border-emerald-200" : "border-rose-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                      Soal #{idx + 1} • {q.conceptTag}
                    </span>
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                        isAnsCorrect
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      {isAnsCorrect ? "✓ Benar" : "✕ Salah"}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-bold text-[#111827]">
                    {q.question}
                  </p>

                  <div className="p-3.5 rounded-2xl bg-blue-50/60 border border-blue-200 text-xs text-[#111827]">
                    <div className="font-bold text-[#1557D6] mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Pembahasan Tuntas:
                    </div>
                    {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // ----------------------------------------------------
  // ACTIVE QUESTION SCREEN
  // ----------------------------------------------------
  if (!currentQ) return null;

  return (
    <div className="space-y-5 pb-24 md:pb-12 max-w-2xl mx-auto select-none">
      {/* TOP STATUS BAR */}
      <div className="flex items-center justify-between bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E5E7EB] shadow-2xs">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B7280] hover:text-[#111827] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-xs font-bold text-[#6B7280]">
            <Clock className="w-3.5 h-3.5 text-[#1557D6]" />
            <span>{formatTime(secondsElapsed)}</span>
          </div>

          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-50 text-[#1557D6] border border-blue-200">
            Soal {currentIndex + 1} / {practiceSet.questions.length}
          </span>
        </div>
      </div>

      {/* QUESTION CARD */}
      <div className="bg-white p-6 sm:p-7 rounded-3xl border border-[#E5E7EB] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1557D6] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
            {currentQ.conceptTag} • Tingkat {currentQ.difficulty}
          </span>
          <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-amber-500" /> +{currentQ.xpReward} XP
          </span>
        </div>

        {/* QUESTION TEXT */}
        <h2 className="text-sm sm:text-base font-bold text-[#111827] leading-relaxed">
          {currentQ.question}
        </h2>

        {/* OPTIONS A, B, C, D */}
        <div className="space-y-2.5 pt-2">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQ.correctAnswer;
            let btnStyle = "border-[#E5E7EB] bg-[#F9FAFB] hover:bg-slate-100 text-[#1F2937]";

            if (isSubmitted) {
              if (isCorrect) {
                btnStyle = "border-emerald-500 bg-emerald-50/80 text-emerald-950 font-bold ring-2 ring-emerald-300";
              } else if (isSelected && !isCorrect) {
                btnStyle = "border-rose-500 bg-rose-50/80 text-rose-950 font-bold ring-2 ring-rose-300";
              } else {
                btnStyle = "border-[#E5E7EB] bg-slate-50 text-[#9CA3AF] opacity-60";
              }
            } else if (isSelected) {
              btnStyle = "border-[#1557D6] bg-blue-50 text-[#1557D6] font-bold ring-2 ring-[#1557D6]/20";
            }

            return (
              <button
                key={idx}
                disabled={isSubmitted}
                onClick={() => setSelectedOption(idx)}
                className={`w-full flex items-center gap-3.5 p-4 rounded-2xl border text-left text-xs sm:text-sm transition-all cursor-pointer ${btnStyle}`}
              >
                <span
                  className={`w-7 h-7 rounded-xl flex items-center justify-center font-black text-xs shrink-0 border ${
                    isSelected
                      ? "bg-[#1557D6] text-white border-[#1557D6]"
                      : "bg-white text-[#6B7280] border-[#E5E7EB]"
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1 font-medium leading-normal">{opt}</span>
                {isSubmitted && isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                )}
                {isSubmitted && isSelected && !isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* FEEDBACK & PEMBAHASAN AFTER SUBMIT */}
        {isSubmitted && (
          <div className="space-y-3 pt-2">
            <div
              className={`p-4 rounded-2xl border text-xs sm:text-sm ${
                selectedOption === currentQ.correctAnswer
                  ? "bg-emerald-50/80 border-emerald-300 text-emerald-950"
                  : "bg-rose-50/80 border-rose-300 text-rose-950"
              }`}
            >
              <div className="font-extrabold flex items-center gap-1.5 mb-1">
                {selectedOption === currentQ.correctAnswer ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Jawaban Benar! Hebat!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-600" />
                    <span>Jawaban Belum Tepat.</span>
                  </>
                )}
              </div>
              <p className="text-xs font-normal leading-relaxed">
                Kunci Jawaban yang tepat adalah Pilihan{" "}
                <strong>{String.fromCharCode(65 + currentQ.correctAnswer)}</strong>.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 text-xs sm:text-sm text-[#111827]">
              <div className="font-bold text-[#1557D6] mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#1557D6]" /> Pembahasan Langkah demi Langkah:
                </span>
                <button
                  onClick={() =>
                    onAskMentorAI({
                      subject: "Matematika",
                      topic: currentQ.question,
                      query: `Tolong jelaskan langkah pengerjaan soal: ${currentQ.question}`,
                    })
                  }
                  className="text-[11px] text-purple-700 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Bot className="w-3.5 h-3.5" /> Tanya AI
                </button>
              </div>
              <p className="text-xs text-[#374151] leading-relaxed whitespace-pre-line">
                {currentQ.explanation}
              </p>
            </div>
          </div>
        )}

        {/* BOTTOM ACTION BUTTON */}
        <div className="pt-2">
          {!isSubmitted ? (
            <button
              disabled={selectedOption === null}
              onClick={handleCheckAnswer}
              className="w-full py-3.5 rounded-2xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs sm:text-sm font-bold disabled:opacity-50 transition-all shadow-xs cursor-pointer"
            >
              Periksa Jawaban
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="w-full py-3.5 rounded-2xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs sm:text-sm font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>
                {currentIndex < practiceSet.questions.length - 1
                  ? "Soal Berikutnya ➔"
                  : "Lihat Hasil Latihan 🎉"}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
