import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { X, CheckCircle2, AlertCircle, Sparkles, ArrowRight, Trophy, RotateCcw } from "lucide-react";

export const InteractiveQuizModal: React.FC = () => {
  const {
    isQuizModalOpen,
    setIsQuizModalOpen,
    quizLevel,
    completeLessonLevel,
    categories,
  } = useApp();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [earnedXP, setEarnedXP] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  if (!isQuizModalOpen || !quizLevel) return null;

  const category = categories.find((c) => c.id === quizLevel.categoryId);
  const questions = quizLevel.questions || [];
  const currentQuestion = questions[currentQuestionIndex];

  const handleSelectOption = (idx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isAnswerSubmitted) return;

    setIsAnswerSubmitted(true);
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    if (isCorrect) {
      setCorrectAnswersCount((prev) => prev + 1);
      setEarnedXP((prev) => prev + currentQuestion.xpReward);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setIsQuizFinished(true);
    }
  };

  const handleFinishAndClaim = () => {
    completeLessonLevel(quizLevel, earnedXP);
    handleClose();
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setCorrectAnswersCount(0);
    setEarnedXP(0);
    setIsQuizFinished(false);
  };

  const handleClose = () => {
    setIsQuizModalOpen(false);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setCorrectAnswersCount(0);
    setEarnedXP(0);
    setIsQuizFinished(false);
  };

  const progressPercentage = Math.round(
    ((currentQuestionIndex + (isAnswerSubmitted ? 1 : 0)) / questions.length) * 100
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-blue-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">{category?.icon || "📚"}</span>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
                {category?.name || "Kuis Belajar"}
              </span>
              <h3 className="text-sm font-bold truncate max-w-[240px]">
                {quizLevel.title}
              </h3>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        {!isQuizFinished ? (
          <div className="p-6 overflow-y-auto flex-1 flex flex-col justify-between space-y-6">
            {/* Progress & Counter */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
                <span>
                  Soal {currentQuestionIndex + 1} dari {questions.length}
                </span>
                <span className="flex items-center gap-1 text-amber-600 font-extrabold">
                  <Sparkles className="w-3.5 h-3.5" />
                  +{earnedXP} XP
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            {/* Question Card */}
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 text-center shadow-2xs">
              {currentQuestion.visualEmoji && (
                <div className="text-3xl mb-2">{currentQuestion.visualEmoji}</div>
              )}
              <h4 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {currentQuestion.question}
              </h4>
            </div>

            {/* Options Grid */}
            <div className="grid grid-cols-1 gap-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctAnswer;

                let btnStyles =
                  "bg-white border-slate-200 hover:border-blue-300 text-slate-800 hover:bg-blue-50/30";

                if (isSelected && !isAnswerSubmitted) {
                  btnStyles = "bg-blue-50 border-blue-500 text-blue-900 ring-2 ring-blue-400/30";
                }

                if (isAnswerSubmitted) {
                  if (isCorrect) {
                    btnStyles =
                      "bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-400/30 font-bold";
                  } else if (isSelected && !isCorrect) {
                    btnStyles =
                      "bg-rose-50 border-rose-400 text-rose-900 ring-2 ring-rose-300 font-bold";
                  } else {
                    btnStyles = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswerSubmitted}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full p-3.5 rounded-2xl border text-left text-sm font-semibold transition-all flex items-center justify-between cursor-pointer ${btnStyles}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-xl bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{option}</span>
                    </div>
                    {isAnswerSubmitted && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    {isAnswerSubmitted && isSelected && !isCorrect && (
                      <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation Box when Answered */}
            {isAnswerSubmitted && (
              <div
                className={`p-4 rounded-2xl border ${
                  selectedOption === currentQuestion.correctAnswer
                    ? "bg-emerald-50/90 border-emerald-200 text-emerald-900"
                    : "bg-amber-50/90 border-amber-200 text-amber-900"
                } animate-in fade-in slide-in-from-bottom-2 duration-300`}
              >
                <div className="flex items-center gap-2 font-bold text-xs mb-1">
                  {selectedOption === currentQuestion.correctAnswer ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>🎉 Hebat! Jawabanmu Benar! (+{currentQuestion.xpReward} XP)</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4 text-amber-600" />
                      <span>Yuk ingat lagi penjelasannya:</span>
                    </>
                  )}
                </div>
                <p className="text-xs leading-relaxed font-medium">
                  {currentQuestion.explanation}
                </p>
              </div>
            )}

            {/* Footer Action Buttons */}
            <div className="pt-2">
              {!isAnswerSubmitted ? (
                <button
                  disabled={selectedOption === null}
                  onClick={handleSubmitAnswer}
                  className="w-full py-3 px-4 rounded-2xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
                >
                  Kirim Jawaban
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>
                    {currentQuestionIndex + 1 < questions.length
                      ? "Lanjut ke Soal Berikutnya"
                      : "Lihat Hasil Kuis"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Quiz Finished / Victory Screen */
          <div className="p-8 text-center space-y-6 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-100 border border-amber-200 flex items-center justify-center text-4xl shadow-inner">
              🏆
            </div>

            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                Selesai dengan Gemilang!
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-2">
                Hore! Level Berhasil Dituntaskan!
              </h3>
              <p className="text-xs text-slate-600 mt-1 max-w-xs mx-auto">
                Kamu menjawab dengan luar biasa dan membuka tantangan berikutnya.
              </p>
            </div>

            {/* Summary Stat Cards */}
            <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs text-slate-500 font-semibold">Skor Benar</div>
                <div className="text-xl font-black text-emerald-600 mt-0.5">
                  {correctAnswersCount} / {questions.length}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200">
                <div className="text-xs text-amber-700 font-semibold">Total XP Didapat</div>
                <div className="text-xl font-black text-amber-600 mt-0.5">
                  +{earnedXP + 25} XP
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <button
                onClick={handleFinishAndClaim}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
              >
                Klaim XP & Lanjut Belajar ➔
              </button>

              <button
                onClick={handleRetry}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ulangi Kuis Ini</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
