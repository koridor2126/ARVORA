import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { MaterialLesson } from "../../types";
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Bot,
  Sparkles,
  CheckCircle2,
  Clock,
  Award,
  ChevronRight,
  BookOpen,
  HelpCircle,
  Share2,
  Check,
} from "lucide-react";
import {
  MathCalculatorIllustration,
  ScienceFlasksIllustration,
  IndonesianBookIllustration,
  EnglishBigBenIllustration,
  WorldKnowledgeIllustration,
  MentorAIRobot3DIllustration,
} from "./StudentVisuals";

interface MaterialReaderViewProps {
  lesson: MaterialLesson;
  onBack: () => void;
  onStartPractice: () => void;
  onAskMentorAI: (context: { subject: string; topic: string; query?: string }) => void;
}

export const MaterialReaderView: React.FC<MaterialReaderViewProps> = ({
  lesson,
  onBack,
  onStartPractice,
  onAskMentorAI,
}) => {
  const { addXP, showToast, studentProfile } = useApp();
  const [isBookmarked, setIsBookmarked] = useState<boolean>(lesson.is_bookmarked || false);
  const [isCompleted, setIsCompleted] = useState<boolean>(lesson.is_completed || false);

  const handleToggleBookmark = () => {
    const nextState = !isBookmarked;
    setIsBookmarked(nextState);
    showToast(
      nextState
        ? "🔖 Materi berhasil disimpan ke daftar bookmark!"
        : "Materi dihapus dari bookmark."
    );
  };

  const handleMarkComplete = () => {
    if (!isCompleted) {
      setIsCompleted(true);
      addXP(lesson.xp_reward);
      showToast(`🎉 Materi Selesai Dipelajari! +${lesson.xp_reward} XP`);
    }
  };

  const renderSubjectIllustration = () => {
    switch (lesson.illustration_type) {
      case "math":
        return <MathCalculatorIllustration className="w-14 h-14 sm:w-16 sm:h-16" />;
      case "science":
        return <ScienceFlasksIllustration className="w-14 h-14 sm:w-16 sm:h-16" />;
      case "language":
        return <IndonesianBookIllustration className="w-14 h-14 sm:w-16 sm:h-16" />;
      default:
        return <WorldKnowledgeIllustration className="w-14 h-14 sm:w-16 sm:h-16" />;
    }
  };

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-3xl mx-auto select-none">
      {/* 1. TOP BAR NAVIGATION & ACTIONS */}
      <div className="flex items-center justify-between gap-3 bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E5E7EB] shadow-2xs">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1557D6] hover:bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-200 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Kembali</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleBookmark}
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
              isBookmarked
                ? "bg-amber-50 text-amber-700 border-amber-300 ring-2 ring-amber-200"
                : "bg-[#F7F9FC] text-[#6B7280] border-[#E5E7EB] hover:bg-white"
            }`}
          >
            {isBookmarked ? (
              <BookmarkCheck className="w-4 h-4 text-amber-600 fill-amber-600" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
            <span>{isBookmarked ? "Tersimpan" : "Simpan"}</span>
          </button>

          <button
            onClick={() =>
              onAskMentorAI({
                subject: lesson.subject_id.includes("mat") ? "Matematika" : "IPA",
                topic: lesson.title,
                query: `Tolong jelaskan lebih lanjut konsep dasar dari materi ${lesson.title}`,
              })
            }
            className="inline-flex items-center gap-1.5 text-xs font-bold bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 px-3.5 py-1.5 rounded-xl transition-colors cursor-pointer"
          >
            <Bot className="w-4 h-4 text-purple-600" />
            <span>Tanya AI</span>
          </button>
        </div>
      </div>

      {/* 2. HEADER MATERI WITH CLEAN VISUAL */}
      <div className="bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/50 p-6 sm:p-7 rounded-3xl border border-blue-200/80 shadow-xs relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative z-10">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1557D6] bg-blue-100/80 px-2.5 py-1 rounded-full border border-blue-300">
                Materi {lesson.lesson_number} dari {lesson.total_lessons_in_chapter}
              </span>
              <span className="text-xs font-bold text-[#6B7280]">
                {studentProfile.education_level.toUpperCase()} • {studentProfile.grade}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black font-display text-[#111827] leading-tight">
              {lesson.title}
            </h1>
            <p className="text-xs sm:text-sm text-[#4B5563] font-medium leading-relaxed">
              {lesson.subtitle}
            </p>

            <div className="flex items-center gap-4 pt-1 text-[11px] font-semibold text-[#6B7280]">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#1557D6]" /> {lesson.estimated_read_minutes} Menit Baca
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-amber-600">
                <Award className="w-3.5 h-3.5 text-amber-500" /> +{lesson.xp_reward} XP Belajar
              </span>
            </div>
          </div>

          <div className="shrink-0 flex items-center justify-center p-2 bg-white/80 rounded-2xl border border-blue-100 shadow-xs">
            {renderSubjectIllustration()}
          </div>
        </div>
      </div>

      {/* 3. OVERVIEW / PENGANTAR */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E5E7EB] shadow-xs space-y-2">
        <h2 className="text-xs sm:text-sm font-extrabold text-[#1557D6] uppercase tracking-wider flex items-center gap-1.5">
          <BookOpen className="w-4 h-4" /> Pengantar Materi
        </h2>
        <p className="text-xs sm:text-sm text-[#374151] leading-relaxed font-normal">
          {lesson.overview}
        </p>
      </div>

      {/* 4. SECTIONS (Text, Formula Box, Example Box, Steps, Summary) */}
      <div className="space-y-4">
        {lesson.sections.map((sec, idx) => {
          if (sec.type === "highlight") {
            return (
              <div
                key={idx}
                className="bg-amber-50/70 border border-amber-200 p-5 rounded-2xl space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    {sec.title || "Inti Konsep Penting"}
                  </span>
                  {sec.highlightTag && (
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-900 border border-amber-300">
                      {sec.highlightTag}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-amber-950 whitespace-pre-line leading-relaxed font-medium">
                  {sec.content}
                </p>
              </div>
            );
          }

          if (sec.type === "formula") {
            return (
              <div
                key={idx}
                className="bg-gradient-to-r from-blue-50 to-indigo-50/70 border-2 border-blue-200 p-5 sm:p-6 rounded-3xl space-y-3 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#1557D6] uppercase tracking-wider">
                    {sec.title || "Rumus Kunci"}
                  </span>
                  <span className="text-[10px] font-bold text-blue-600 bg-white px-2.5 py-0.5 rounded-full border border-blue-200">
                    Wajib Dipahami
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-blue-200 text-center shadow-xs">
                  <span className="text-base sm:text-xl font-black text-[#1557D6] tracking-wide font-mono">
                    {sec.formula}
                  </span>
                </div>

                {sec.explanation && (
                  <p className="text-xs text-[#4B5563] whitespace-pre-line leading-relaxed">
                    {sec.explanation}
                  </p>
                )}
              </div>
            );
          }

          if (sec.type === "example") {
            return (
              <div
                key={idx}
                className="bg-white border border-emerald-200 p-5 sm:p-6 rounded-3xl space-y-3.5 shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
                    Contoh Soal Terpandu
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold text-[#111827]">
                    {sec.title}
                  </h3>
                </div>

                {sec.exampleProblem && (
                  <div className="p-3.5 rounded-2xl bg-emerald-50/50 border border-emerald-100 text-xs sm:text-sm font-semibold text-[#111827] leading-relaxed">
                    {sec.exampleProblem}
                  </div>
                )}

                {sec.exampleSolution && sec.exampleSolution.length > 0 && (
                  <div className="space-y-1.5 pl-2 border-l-2 border-emerald-300">
                    <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block mb-1">
                      Langkah Pembahasan:
                    </span>
                    {sec.exampleSolution.map((step, sIdx) => (
                      <div
                        key={sIdx}
                        className="text-xs text-[#374151] font-medium leading-relaxed"
                      >
                        {step}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          if (sec.type === "summary") {
            return (
              <div
                key={idx}
                className="bg-[#F8FAFC] border border-[#E2E8F0] p-5 sm:p-6 rounded-3xl space-y-3"
              >
                <h3 className="text-xs sm:text-sm font-extrabold text-[#111827] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1557D6]" />
                  {sec.title || "Ringkasan Materi"}
                </h3>
                {sec.bulletPoints && (
                  <ul className="space-y-2">
                    {sec.bulletPoints.map((bp, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#475569]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1557D6] mt-2 shrink-0" />
                        <span>{bp}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          }

          // Default Text Section
          return (
            <div
              key={idx}
              className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E5E7EB] shadow-xs space-y-2.5"
            >
              {sec.title && (
                <h3 className="text-xs sm:text-sm font-bold text-[#111827]">
                  {sec.title}
                </h3>
              )}
              {sec.content && (
                <p className="text-xs sm:text-sm text-[#374151] leading-relaxed whitespace-pre-line">
                  {sec.content}
                </p>
              )}
              {sec.bulletPoints && (
                <ul className="space-y-1.5 pl-2">
                  {sec.bulletPoints.map((pt, pIdx) => (
                    <li
                      key={pIdx}
                      className="text-xs sm:text-sm text-[#4B5563] flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      {/* 5. INTERACTIVE CONTEXTUAL MENTOR AI CARD */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-purple-50 via-indigo-50/60 to-purple-50 border border-purple-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 border border-purple-200 flex items-center justify-center shrink-0">
            <MentorAIRobot3DIllustration className="w-10 h-10" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-purple-950">
              Ada bagian materi yang belum kamu pahami?
            </h4>
            <p className="text-xs text-purple-800/80 mt-0.5">
              Mentor AI siap menjelaskan langkah demi langkah sesuai jenjangmu.
            </p>
          </div>
        </div>

        <button
          onClick={() =>
            onAskMentorAI({
              subject: "Matematika",
              topic: lesson.title,
              query: `Saya ingin penjelasan lebih sederhana mengenai materi ${lesson.title}`,
            })
          }
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-colors shrink-0 flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
        >
          <Bot className="w-4 h-4" />
          <span>Tanya Mentor AI</span>
        </button>
      </div>

      {/* 6. BOTTOM ACTION CALL-TO-ACTIONS */}
      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
        <button
          onClick={handleMarkComplete}
          className={`w-full sm:w-1/2 py-3.5 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            isCompleted
              ? "bg-emerald-50 text-emerald-700 border border-emerald-300"
              : "bg-slate-100 hover:bg-slate-200 text-[#111827] border border-[#E5E7EB]"
          }`}
        >
          <CheckCircle2 className={`w-4 h-4 ${isCompleted ? "text-emerald-600" : "text-[#6B7280]"}`} />
          <span>{isCompleted ? "✓ Selesai Dipelajari" : "Tandai Materi Selesai (+XP)"}</span>
        </button>

        <button
          onClick={onStartPractice}
          className="w-full sm:w-1/2 py-3.5 rounded-2xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs sm:text-sm font-bold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Mulai Latihan Soal (10 Soal)</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
