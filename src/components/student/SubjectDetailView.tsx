import React from "react";
import { useApp } from "../../context/AppContext";
import { Subject, Chapter } from "../../types";
import {
  ArrowLeft,
  BookOpen,
  PlayCircle,
  Zap,
  CheckCircle2,
  Lock,
  Clock,
  Award,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import {
  MathCalculatorIllustration,
  ScienceFlasksIllustration,
  IndonesianBookIllustration,
  EnglishBigBenIllustration,
  WorldKnowledgeIllustration,
} from "./StudentVisuals";

interface SubjectDetailViewProps {
  subject: Subject;
  chapters: Chapter[];
  onBack: () => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenPractice: (chapterId: string) => void;
  onOpenQuickQuiz: (quizId: string) => void;
}

export const SubjectDetailView: React.FC<SubjectDetailViewProps> = ({
  subject,
  chapters,
  onBack,
  onOpenLesson,
  onOpenPractice,
  onOpenQuickQuiz,
}) => {
  const { studentProfile } = useApp();

  const completedCount = chapters.filter((c) => c.is_completed).length;
  const progressPercent = chapters.length > 0 ? Math.round((completedCount / chapters.length) * 100) : 0;

  const renderSubjectIllustration = () => {
    switch (subject.icon_type) {
      case "math":
        return <MathCalculatorIllustration className="w-16 h-16 sm:w-20 sm:h-20" />;
      case "science":
        return <ScienceFlasksIllustration className="w-16 h-16 sm:w-20 sm:h-20" />;
      case "indonesian":
        return <IndonesianBookIllustration className="w-16 h-16 sm:w-20 sm:h-20" />;
      case "english":
        return <EnglishBigBenIllustration className="w-16 h-16 sm:w-20 sm:h-20" />;
      default:
        return <WorldKnowledgeIllustration className="w-16 h-16 sm:w-20 sm:h-20" />;
    }
  };

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* 1. TOP HEADER NAVIGATION */}
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="p-2 rounded-xl border border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#111827] cursor-pointer shadow-2xs"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1557D6] bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
            {studentProfile.education_level.toUpperCase()} • {studentProfile.grade}
          </span>
          <h1 className="text-lg sm:text-xl font-bold font-display text-[#111827] mt-0.5">
            {subject.name}
          </h1>
        </div>
      </div>

      {/* 2. SUBJECT HERO CARD */}
      <div className="bg-gradient-to-r from-blue-500 via-[#1557D6] to-indigo-600 text-white p-6 sm:p-7 rounded-3xl shadow-sm relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative z-10">
          <div className="space-y-2 max-w-md">
            <h2 className="text-xl sm:text-2xl font-black font-display leading-tight">
              {subject.name}
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed font-normal">
              {subject.description || "Pelajari materi kurikulum lengkap dengan latihan terpandu dan kuis kilat."}
            </p>

            {/* Progress Bar */}
            <div className="pt-2 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-blue-100">
                <span>Progress Belajar Mapel</span>
                <span>{progressPercent}% Selesai</span>
              </div>
              <div className="h-2.5 w-full bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-500 shadow-xs"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="shrink-0 flex items-center justify-center p-3 bg-white/10 rounded-3xl border border-white/20 backdrop-blur-xs">
            {renderSubjectIllustration()}
          </div>
        </div>
      </div>

      {/* 3. VISUAL LEARNING JOURNEY MAP & CHAPTER LIST */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm sm:text-base font-black text-[#111827] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#1557D6]" />
            Alur Perjalanan Belajar (Learning Journey)
          </h2>
          <span className="text-xs font-semibold text-[#6B7280]">
            {completedCount} dari {chapters.length} Bab Selesai
          </span>
        </div>

        {/* ROADMAP TIMELINE */}
        <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-blue-100">
          {chapters.map((chap, idx) => {
            const isCompleted = chap.is_completed;
            const isFirstIncomplete = !isCompleted && chapters.slice(0, idx).every((c) => c.is_completed);
            const isLocked = !isCompleted && !isFirstIncomplete && idx > 2;

            return (
              <div key={chap.id} className="relative group">
                {/* Node Connector Dot */}
                <div
                  className={`absolute -left-6 sm:-left-8 top-5 w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center font-bold text-[10px] sm:text-xs z-10 transition-all ${
                    isCompleted
                      ? "bg-emerald-500 text-white border-emerald-300 shadow-xs"
                      : isFirstIncomplete
                      ? "bg-[#1557D6] text-white border-blue-300 ring-4 ring-blue-100 animate-pulse"
                      : isLocked
                      ? "bg-slate-200 text-[#9CA3AF] border-slate-300"
                      : "bg-white text-[#1557D6] border-blue-400 shadow-2xs"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  ) : isLocked ? (
                    <Lock className="w-3 h-3 text-[#9CA3AF]" />
                  ) : (
                    chap.chapter_number
                  )}
                </div>

                {/* Chapter Card */}
                <div
                  className={`p-5 sm:p-6 rounded-3xl border transition-all ${
                    isFirstIncomplete
                      ? "bg-gradient-to-br from-blue-50/70 via-white to-white border-blue-300 shadow-xs ring-1 ring-blue-200"
                      : isCompleted
                      ? "bg-white border-emerald-200/90 shadow-2xs"
                      : "bg-white border-[#E5E7EB] shadow-2xs"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1557D6]">
                          Bab {chap.chapter_number}
                        </span>
                        {isCompleted && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                            ✓ Tuntas
                          </span>
                        )}
                        {isFirstIncomplete && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-100 text-[#1557D6] animate-pulse">
                            Sedang Berjalan
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm sm:text-base font-black text-[#111827]">
                        {chap.title}
                      </h3>
                      <p className="text-xs text-[#4B5563] leading-relaxed">
                        {chap.summary}
                      </p>

                      <div className="flex items-center gap-3 pt-2 text-[11px] font-semibold text-[#6B7280]">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#1557D6]" /> {chap.estimated_minutes} Menit
                        </span>
                        <span>•</span>
                        <span>{chap.lessons_count} Materi Teori</span>
                        <span>•</span>
                        <span>{chap.questions_count} Soal Latihan</span>
                      </div>
                    </div>

                    {/* Chapter Direct Action Buttons */}
                    <div className="flex sm:flex-col items-center gap-2 shrink-0">
                      <button
                        onClick={() => onOpenLesson("les_smp_mat_1")}
                        className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#1557D6] text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer border border-blue-200"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Baca Materi</span>
                      </button>

                      <button
                        onClick={() => onOpenPractice(chap.id)}
                        className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <PlayCircle className="w-3.5 h-3.5" />
                        <span>Latihan Soal</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
