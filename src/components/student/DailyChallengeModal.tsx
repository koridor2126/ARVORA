import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { X, CheckCircle2, AlertCircle, Sparkles, Trophy, ArrowRight, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface DailyChallengeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DailyChallengeModal: React.FC<DailyChallengeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { studentProfile, addXP, showToast, questions } = useApp();
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Filter 3-5 relevant questions for the active level
  const challengeQuestions = questions.slice(0, 3);
  const currentQuestion = challengeQuestions[currentQIndex] || {
    id: "q_dummy",
    question: "Berapa suku ke-5 dari pola bilangan 2, 5, 8, 11, ...?",
    options: ["13", "14", "15", "16"],
    answer: 1,
    explanation: "Pola bertambah 3 secara konsisten (+3). Maka 11 + 3 = 14.",
    xp_reward: 35,
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isAnswered) return;
    setIsAnswered(true);

    const isCorrect = selectedOption === currentQuestion.answer;
    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
      addXP(currentQuestion.xp_reward);
      showToast(`Jawaban Benar! +${currentQuestion.xp_reward} XP`);
    } else {
      showToast("Belum tepat. Cek pembahasannya ya!");
    }
  };

  const handleNextQuestion = () => {
    if (currentQIndex < challengeQuestions.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      addXP(50); // Bonus completion XP
    }
  };

  const handleRestart = () => {
    setCurrentQIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setCorrectCount(0);
    setIsFinished(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="bg-white rounded-3xl w-full max-w-lg overflow-hidden border border-[#E7EAF0] shadow-2xl flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-[#E7EAF0] flex items-center justify-between bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-transparent">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-xs">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[#172033]">
                🎯 Challenge Harian ARVORA
              </h3>
              <p className="text-[11px] text-[#667085]">
                {studentProfile.education_level.toUpperCase()} • {studentProfile.grade}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {!isFinished ? (
            <div className="space-y-4">
              {/* Question progress & rewards */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#1557D6]">
                  Soal {currentQIndex + 1} dari {challengeQuestions.length}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 font-bold border border-amber-200 text-[11px]">
                  +{currentQuestion.xp_reward} XP
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-amber-500 h-full transition-all duration-300"
                  style={{
                    width: `${((currentQIndex + 1) / challengeQuestions.length) * 100}%`,
                  }}
                />
              </div>

              {/* Question text */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <p className="text-sm sm:text-base font-bold text-[#172033] leading-relaxed">
                  {currentQuestion.question}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-2.5 pt-1">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.answer;

                  let btnStyle = "bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50/30 text-[#172033]";
                  if (isSelected && !isAnswered) {
                    btnStyle = "bg-blue-50 border-[#1557D6] text-[#1557D6] font-bold";
                  } else if (isAnswered) {
                    if (isCorrect) {
                      btnStyle = "bg-emerald-50 border-emerald-500 text-emerald-800 font-bold";
                    } else if (isSelected && !isCorrect) {
                      btnStyle = "bg-rose-50 border-rose-400 text-rose-800 font-semibold";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswered}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between text-xs sm:text-sm ${btnStyle}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-xs text-slate-700">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </div>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      )}
                      {isAnswered && isSelected && !isCorrect && (
                        <AlertCircle className="w-4 h-4 text-rose-500" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation note when answered */}
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 rounded-2xl bg-blue-50/80 border border-blue-200 text-xs text-blue-900"
                >
                  <span className="font-bold block mb-1">💡 Pembahasan:</span>
                  <p>{currentQuestion.explanation}</p>
                </motion.div>
              )}
            </div>
          ) : (
            /* Results Screen */
            <div className="py-6 text-center space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-amber-200">
                <Sparkles className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold font-display text-[#172033]">
                Tantangan Harian Selesai! 🎉
              </h4>
              <p className="text-xs text-[#667085] max-w-xs mx-auto">
                Luar biasa! Kamu berhasil menjawab{" "}
                <strong className="text-[#172033] font-bold">
                  {correctCount} dari {challengeQuestions.length}
                </strong>{" "}
                soal dengan benar.
              </p>

              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 border border-amber-200 max-w-xs mx-auto flex items-center justify-around">
                <div>
                  <div className="text-[10px] uppercase font-bold text-amber-700">Total XP Didapat</div>
                  <div className="text-lg font-black text-amber-900">+{correctCount * 35 + 50} XP</div>
                </div>
                <div className="h-8 w-px bg-amber-200" />
                <div>
                  <div className="text-[10px] uppercase font-bold text-amber-700">Streak Kamu</div>
                  <div className="text-lg font-black text-amber-900">{studentProfile.streak} Hari 🔥</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-[#E7EAF0] flex items-center justify-between gap-3">
          {!isFinished ? (
            !isAnswered ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedOption === null}
                className="w-full py-3 rounded-2xl bg-[#1557D6] hover:bg-[#1244A8] disabled:opacity-50 text-white font-bold text-xs sm:text-sm transition-all shadow-xs"
              >
                Kunci Jawaban
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition-all shadow-xs flex items-center justify-center gap-2"
              >
                <span>{currentQIndex < challengeQuestions.length - 1 ? "Soal Berikutnya" : "Lihat Hasil"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )
          ) : (
            <div className="w-full flex items-center gap-3">
              <button
                onClick={handleRestart}
                className="flex-1 py-3 rounded-2xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ulangi</span>
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-3 rounded-2xl bg-[#1557D6] hover:bg-[#1244A8] text-white font-bold text-xs shadow-xs"
              >
                Kembali ke Beranda
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
