import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import {
  ExamSimulationConfig,
  PracticeQuestion,
  ExamResult,
} from "../../types";
import {
  ArrowLeft,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BarChart3,
  Award,
  BookOpen,
  RotateCcw,
} from "lucide-react";
import { EXAM_QUESTION_BANK } from "../../data/curriculumData";
import { GoldenTrophyIllustration } from "./StudentVisuals";

interface ExamSimulationViewProps {
  examConfig: ExamSimulationConfig;
  onBack: () => void;
  onOpenRemedialLesson: (chapterId: string) => void;
}

export const ExamSimulationView: React.FC<ExamSimulationViewProps> = ({
  examConfig,
  onBack,
  onOpenRemedialLesson,
}) => {
  const { addXP, showToast, studentProfile } = useApp();

  const [examState, setExamState] = useState<"intro" | "running" | "result">("intro");
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsRemaining, setSecondsRemaining] = useState<number>(
    examConfig.durationMinutes * 60
  );
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [examResult, setExamResult] = useState<ExamResult | null>(null);

  // Initialize questions
  useEffect(() => {
    const bank = EXAM_QUESTION_BANK[examConfig.id] || EXAM_QUESTION_BANK["exam_smp_mat_sas"];
    setQuestions(bank);
  }, [examConfig.id]);

  // Exam Countdown Timer
  useEffect(() => {
    if (examState !== "running") return;
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          finishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [examState]);

  const handleStartExam = () => {
    setSecondsRemaining(examConfig.durationMinutes * 60);
    setAnswers({});
    setFlagged({});
    setCurrentIndex(0);
    setExamState("running");
  };

  const handleSelectOption = (optIndex: number) => {
    if (!questions[currentIndex]) return;
    setAnswers((prev) => ({
      ...prev,
      [questions[currentIndex].id]: optIndex,
    }));
  };

  const handleToggleFlag = () => {
    if (!questions[currentIndex]) return;
    const qId = questions[currentIndex].id;
    setFlagged((prev) => ({
      ...prev,
      [qId]: !prev[qId],
    }));
  };

  const finishExam = () => {
    setShowConfirmModal(false);
    let correct = 0;
    const topicStats: Record<string, { total: number; correct: number; chapterId: string }> = {};

    questions.forEach((q) => {
      const isCorrect = answers[q.id] === q.correctAnswer;
      if (isCorrect) correct += 1;

      if (!topicStats[q.conceptTag]) {
        topicStats[q.conceptTag] = {
          total: 0,
          correct: 0,
          chapterId: q.id.includes("mat") ? "ch_smp_mat_1" : "ch_smp_ipa_1",
        };
      }
      topicStats[q.conceptTag].total += 1;
      if (isCorrect) topicStats[q.conceptTag].correct += 1;
    });

    const score = Math.round((correct / questions.length) * 100);
    const timeSpent = examConfig.durationMinutes * 60 - secondsRemaining;

    const mastered: { name: string; scorePercent: number; chapterId: string }[] = [];
    const weak: { name: string; scorePercent: number; chapterId: string; recommendationText: string }[] = [];

    Object.entries(topicStats).forEach(([tag, stat]) => {
      const pct = Math.round((stat.correct / stat.total) * 100);
      if (pct >= 70) {
        mastered.push({ name: tag, scorePercent: pct, chapterId: stat.chapterId });
      } else {
        weak.push({
          name: tag,
          scorePercent: pct,
          chapterId: stat.chapterId,
          recommendationText: `Perlu latihan lebih lanjut pada topik ${tag} (${pct}%)`,
        });
      }
    });

    const resultObj: ExamResult = {
      id: `res_${Date.now()}`,
      examTitle: examConfig.title,
      subjectName: examConfig.subject_name,
      subjectId: examConfig.subject_id,
      score,
      correctCount: correct,
      wrongCount: questions.length - correct,
      totalQuestions: questions.length,
      timeSpentSeconds: timeSpent,
      dateTaken: "Hari ini",
      masteredTopics: mastered,
      weakTopics: weak,
      xpEarned: score >= 70 ? 120 : 60,
    };

    setExamResult(resultObj);
    addXP(resultObj.xpEarned);
    setExamState("result");
    showToast(`📝 Simulasi Ujian Selesai! Skor: ${score}/100 (+${resultObj.xpEarned} XP)`);
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // ----------------------------------------------------
  // 1. INTRO / SETUP VIEW
  // ----------------------------------------------------
  if (examState === "intro") {
    return (
      <div className="space-y-6 pb-24 md:pb-12 max-w-2xl mx-auto select-none">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-xl border border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#111827] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-lg sm:text-xl font-bold font-display text-[#111827]">
              Simulasi Ujian Digital
            </h1>
            <p className="text-xs text-[#6B7280]">
              Standar Kurikulum Merdeka • {studentProfile.education_level.toUpperCase()} {studentProfile.grade}
            </p>
          </div>
        </div>

        <div className="bg-white p-6 sm:p-7 rounded-3xl border border-[#E5E7EB] shadow-xs space-y-5">
          <div className="space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1557D6] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
              {examConfig.difficulty}
            </span>
            <h2 className="text-xl font-black font-display text-[#111827] pt-1">
              {examConfig.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#4B5563]">
              Mata Pelajaran: <strong>{examConfig.subject_name}</strong>
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs">
            <div>
              <span className="text-[#64748B] block font-medium">Jumlah Soal</span>
              <span className="text-sm font-bold text-[#111827] mt-0.5 block">
                {questions.length || examConfig.totalQuestions} Soal Pilihan Ganda
              </span>
            </div>
            <div>
              <span className="text-[#64748B] block font-medium">Durasi Waktu</span>
              <span className="text-sm font-bold text-[#111827] mt-0.5 block">
                {examConfig.durationMinutes} Menit
              </span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-[#64748B] block font-medium">Bonus Prestasi</span>
              <span className="text-sm font-bold text-amber-600 mt-0.5 block">
                Hingga +120 XP
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-bold text-[#111827] uppercase tracking-wider">
              Petunjuk Pengerjaan:
            </h3>
            <ul className="space-y-1.5 text-xs text-[#4B5563]">
              {examConfig.instructions.map((ins, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1557D6] mt-1.5 shrink-0" />
                  <span>{ins}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={handleStartExam}
            className="w-full py-4 rounded-2xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-sm font-bold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Mulai Simulasi Ujian Sekarang</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // 2. RESULT & MASTERY ANALYSIS VIEW
  // ----------------------------------------------------
  if (examState === "result" && examResult) {
    return (
      <div className="space-y-6 pb-24 md:pb-12 max-w-2xl mx-auto select-none">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E5E7EB] shadow-xs text-center space-y-5">
          <div className="w-20 h-20 mx-auto">
            <GoldenTrophyIllustration className="w-full h-full" />
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1557D6] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Hasil Simulasi Ujian
            </span>
            <h1 className="text-2xl sm:text-3xl font-black font-display text-[#111827]">
              Skor Akhir: {examResult.score} / 100
            </h1>
            <p className="text-xs sm:text-sm text-[#6B7280]">
              {examResult.examTitle}
            </p>
          </div>

          {/* 3 STATS PILLS */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <div>
              <div className="text-[11px] font-semibold text-[#64748B]">Benar</div>
              <div className="text-xl sm:text-2xl font-black text-emerald-600 mt-0.5">
                {examResult.correctCount}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-semibold text-[#64748B]">Salah</div>
              <div className="text-xl sm:text-2xl font-black text-rose-600 mt-0.5">
                {examResult.wrongCount}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-semibold text-[#64748B]">Waktu Pengerjaan</div>
              <div className="text-xl sm:text-2xl font-black text-purple-600 mt-0.5">
                {formatTimer(examResult.timeSpentSeconds)}
              </div>
            </div>
          </div>

          {/* ANALISIS MATERI DIKUASAI VS LEMAH */}
          <div className="text-left space-y-4 pt-2">
            <h3 className="text-xs sm:text-sm font-extrabold text-[#111827] flex items-center gap-1.5">
              <BarChart3 className="w-4 h-4 text-[#1557D6]" />
              Analisis Penguasaan Materi:
            </h3>

            {/* Mastered Topics */}
            {examResult.masteredTopics.length > 0 && (
              <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2">
                <div className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Materi yang Sudah Dikuasai dengan Baik:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {examResult.masteredTopics.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-xl bg-white border border-emerald-300 text-[11px] font-bold text-emerald-900 shadow-2xs"
                    >
                      ✓ {t.name} ({t.scorePercent}%)
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Weak Topics */}
            {examResult.weakTopics.length > 0 && (
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3">
                <div className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  Materi yang Perlu Penguatan (Remedial):
                </div>
                {examResult.weakTopics.map((w, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-white rounded-xl border border-amber-200 flex items-center justify-between gap-3 shadow-2xs"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#111827]">{w.name}</div>
                      <div className="text-[11px] text-[#6B7280]">{w.recommendationText}</div>
                    </div>
                    <button
                      onClick={() => onOpenRemedialLesson(w.chapterId)}
                      className="px-3 py-1.5 rounded-lg bg-[#1557D6] hover:bg-[#1244A8] text-white text-[11px] font-bold shrink-0 cursor-pointer"
                    >
                      Pelajari Topik Ini ➔
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-3">
            <button
              onClick={handleStartExam}
              className="w-full sm:w-1/2 py-3.5 rounded-2xl border border-[#E5E7EB] bg-slate-50 hover:bg-white text-[#111827] text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#6B7280]" />
              <span>Ulangi Simulasi</span>
            </button>

            <button
              onClick={onBack}
              className="w-full sm:w-1/2 py-3.5 rounded-2xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer"
            >
              Kembali ke Menu Belajar
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // 3. RUNNING EXAM SCREEN
  // ----------------------------------------------------
  const currentQ = questions[currentIndex];
  if (!currentQ) return null;

  const currentSelectedOpt = answers[currentQ.id];
  const isCurrentFlagged = !!flagged[currentQ.id];

  return (
    <div className="space-y-4 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* EXAM TOP BAR */}
      <div className="flex items-center justify-between bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E5E7EB] shadow-2xs">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1557D6] block">
            {examConfig.subject_name}
          </span>
          <span className="text-xs sm:text-sm font-bold text-[#111827]">
            Soal No. {currentIndex + 1} dari {questions.length}
          </span>
        </div>

        {/* TIMER DISPLAY */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-black">
          <Clock className="w-4 h-4 text-rose-600 animate-pulse" />
          <span>{formatTimer(secondsRemaining)}</span>
        </div>

        <button
          onClick={() => setShowConfirmModal(true)}
          className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
        >
          Selesai Ujian ➔
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* MAIN QUESTION VIEW (Cols 1-3) */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-[#E5E7EB] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B7280] bg-slate-100 px-2.5 py-1 rounded-full">
                Topik: {currentQ.conceptTag}
              </span>
              <button
                onClick={handleToggleFlag}
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-xl border transition-all cursor-pointer ${
                  isCurrentFlagged
                    ? "bg-amber-50 text-amber-800 border-amber-300 ring-2 ring-amber-200"
                    : "bg-slate-50 text-[#6B7280] border-[#E5E7EB] hover:bg-slate-100"
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isCurrentFlagged ? "fill-amber-600 text-amber-600" : ""}`} />
                <span>{isCurrentFlagged ? "Ditandai Ragu-ragu" : "Tandai Ragu-ragu"}</span>
              </button>
            </div>

            <h2 className="text-sm sm:text-base font-bold text-[#111827] leading-relaxed">
              {currentQ.question}
            </h2>

            {/* OPTIONS A, B, C, D */}
            <div className="space-y-2.5 pt-2">
              {currentQ.options.map((opt, idx) => {
                const isSelected = currentSelectedOpt === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full flex items-center gap-3.5 p-4 rounded-2xl border text-left text-xs sm:text-sm transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#1557D6] bg-blue-50/80 text-[#1557D6] font-bold ring-2 ring-[#1557D6]/20"
                        : "border-[#E5E7EB] bg-[#F9FAFB] hover:bg-slate-100 text-[#1F2937]"
                    }`}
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
                  </button>
                );
              })}
            </div>

            {/* NAVIGATION CONTROLS */}
            <div className="flex items-center justify-between pt-3 border-t border-[#E5E7EB]">
              <button
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                className="px-4 py-2 rounded-xl border border-[#E5E7EB] bg-slate-50 hover:bg-white text-xs font-bold disabled:opacity-40 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              <button
                disabled={currentIndex === questions.length - 1}
                onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                className="px-4 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold disabled:opacity-40 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>Selanjutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* QUESTION MATRIX SIDEBAR (Col 4) */}
        <div className="lg:col-span-1 space-y-3">
          <div className="bg-white p-4 sm:p-5 rounded-3xl border border-[#E5E7EB] shadow-xs space-y-3">
            <h3 className="text-xs font-extrabold text-[#111827] uppercase tracking-wider">
              Nomor Soal ({Object.keys(answers).length}/{questions.length})
            </h3>

            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined;
                const isFlag = !!flagged[q.id];
                const isCurrent = idx === currentIndex;

                let btnClass = "bg-slate-100 text-[#4B5563] border-[#E5E7EB]";
                if (isFlag) {
                  btnClass = "bg-amber-100 text-amber-900 border-amber-300 font-bold";
                } else if (isAnswered) {
                  btnClass = "bg-[#1557D6] text-white border-[#1557D6] font-bold";
                }

                if (isCurrent) {
                  btnClass += " ring-2 ring-blue-400 ring-offset-1";
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-9 rounded-xl border text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${btnClass}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="space-y-1.5 pt-2 border-t border-[#E5E7EB] text-[10px] text-[#6B7280]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-md bg-[#1557D6]" />
                <span>Sudah Dijawab</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-md bg-amber-200 border border-amber-400" />
                <span>Ragu-ragu</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-md bg-slate-100 border border-[#E5E7EB]" />
                <span>Belum Dijawab</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CONFIRMATION SUBMIT MODAL */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full border border-[#E5E7EB] shadow-xl space-y-4">
            <h3 className="text-base sm:text-lg font-black text-[#111827]">
              Konfirmasi Selesai Ujian?
            </h3>
            <p className="text-xs sm:text-sm text-[#4B5563]">
              Kamu telah menjawab <strong>{Object.keys(answers).length}</strong> dari{" "}
              <strong>{questions.length}</strong> soal.
              {Object.keys(answers).length < questions.length && (
                <span className="text-amber-600 block mt-1 font-semibold">
                  ⚠️ Masih ada {questions.length - Object.keys(answers).length} nomor yang belum dijawab!
                </span>
              )}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="w-1/2 py-2.5 rounded-xl border border-[#E5E7EB] text-xs font-bold text-[#6B7280] hover:bg-slate-50 cursor-pointer"
              >
                Lanjut Mengerjakan
              </button>
              <button
                onClick={finishExam}
                className="w-1/2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
              >
                Ya, Kumpulkan Ujian
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
