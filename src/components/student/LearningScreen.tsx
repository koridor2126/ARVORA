import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { Subject, Chapter, QuestionItem } from "../../types";
import {
  BookOpen,
  Filter,
  CheckCircle2,
  Clock,
  ArrowLeft,
  PlayCircle,
  HelpCircle,
  Award,
  Zap,
  ChevronRight,
  Sparkles,
  Layers,
  Sparkle,
} from "lucide-react";
import {
  MathCalculatorIllustration,
  ScienceFlasksIllustration,
  IndonesianBookIllustration,
  EnglishBigBenIllustration,
} from "./StudentVisuals";

export const LearningScreen: React.FC = () => {
  const {
    studentProfile,
    subjects,
    activeSubject,
    setActiveSubject,
    chapters,
    questions,
    markChapterComplete,
    addXP,
    showToast,
  } = useApp();

  const [activeFilter, setActiveFilter] = useState<"semua" | "sedang_dipelajari" | "selesai">("semua");
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [activeQuizQuestion, setActiveQuizQuestion] = useState<number | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Filter subjects based on tab
  const filteredSubjects = subjects.filter((subj) => {
    if (activeFilter === "sedang_dipelajari") {
      return subj.completed_percentage > 0 && subj.completed_percentage < 100;
    }
    if (activeFilter === "selesai") {
      return subj.completed_percentage === 100;
    }
    return true;
  });

  const subjectChapters = activeSubject ? chapters[activeSubject.id] || [] : [];

  const handleStartQuiz = () => {
    setActiveQuizQuestion(0);
    setSelectedOption(null);
    setQuizSubmitted(false);
  };

  const handleAnswerSubmit = (q: QuestionItem) => {
    if (selectedOption === null) return;
    setQuizSubmitted(true);
    if (selectedOption === q.answer) {
      addXP(q.xp_reward);
      showToast(`Jawaban Benar! +${q.xp_reward} XP`);
    } else {
      showToast(`Jawaban belum tepat. Pelajari pembahasannya ya!`);
    }
  };

  const getSubjectIllustration = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes("mat")) return <MathCalculatorIllustration className="w-16 h-16 sm:w-20 sm:h-20" />;
    if (lower.includes("ipa") || lower.includes("sains")) return <ScienceFlasksIllustration className="w-16 h-16 sm:w-20 sm:h-20" />;
    if (lower.includes("indo")) return <IndonesianBookIllustration className="w-16 h-16 sm:w-20 sm:h-20" />;
    return <EnglishBigBenIllustration className="w-16 h-16 sm:w-20 sm:h-20" />;
  };

  const getSubjectTheme = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes("mat")) return { bg: "from-[#EFF6FF] to-white", border: "hover:border-blue-300", text: "text-[#2563EB]", bar: "bg-[#2563EB]" };
    if (lower.includes("ipa") || lower.includes("sains")) return { bg: "from-[#ECFDF5] to-white", border: "hover:border-emerald-300", text: "text-emerald-600", bar: "bg-emerald-500" };
    if (lower.includes("indo")) return { bg: "from-[#FFF1F2] to-white", border: "hover:border-rose-300", text: "text-rose-600", bar: "bg-rose-500" };
    return { bg: "from-[#FAF5FF] to-white", border: "hover:border-purple-300", text: "text-purple-600", bar: "bg-purple-500" };
  };

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* If drilling into a specific subject */}
      {activeSubject ? (
        <div className="space-y-4">
          {/* Breadcrumb Back */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                setActiveSubject(null);
                setSelectedChapter(null);
                setActiveQuizQuestion(null);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1557D6] hover:bg-blue-50 px-3.5 py-2 rounded-xl border border-blue-200 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Daftar Pelajaran
            </button>
            <span className="text-xs font-bold text-[#6B7280]">
              {studentProfile.education_level.toUpperCase()} • {studentProfile.grade}
            </span>
          </div>

          {/* Subject Header Card */}
          <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] shadow-xs">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1557D6] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                  Mata Pelajaran
                </span>
                <h1 className="text-xl sm:text-2xl font-black font-display text-[#111827] mt-2">
                  {activeSubject.name}
                </h1>
                <p className="text-xs sm:text-sm text-[#6B7280] mt-1 max-w-xl">
                  {activeSubject.description}
                </p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-2xl font-black text-[#1557D6]">
                  {activeSubject.completed_percentage}%
                </div>
                <div className="text-[10px] text-[#6B7280] font-semibold">Terselesaikan</div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#0EA5E9] to-[#2563EB] h-full rounded-full"
                style={{ width: `${activeSubject.completed_percentage}%` }}
              />
            </div>
          </div>

          {/* Interactive Quiz Practice view (if triggered) */}
          {activeQuizQuestion !== null && questions[activeQuizQuestion] ? (
            <div className="bg-white p-6 rounded-3xl border border-[#1557D6]/40 ring-4 ring-blue-50 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-[10px] font-extrabold bg-[#1557D6] text-white">
                    Latihan Soal
                  </span>
                  <span className="text-xs font-bold text-[#111827]">
                    Soal #{activeQuizQuestion + 1}
                  </span>
                </div>
                <button
                  onClick={() => setActiveQuizQuestion(null)}
                  className="text-xs text-[#6B7280] hover:text-[#111827] cursor-pointer"
                >
                  Tutup Kuis ✕
                </button>
              </div>

              {/* Question Text */}
              <div className="text-sm sm:text-base font-bold text-[#111827] leading-relaxed">
                {questions[activeQuizQuestion].question}
              </div>

              {/* Options */}
              <div className="space-y-2 pt-2">
                {questions[activeQuizQuestion].options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === questions[activeQuizQuestion].answer;
                  let btnStyle = "border-[#E5E7EB] bg-white hover:bg-slate-50";

                  if (quizSubmitted) {
                    if (isCorrect) {
                      btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold";
                    } else if (isSelected && !isCorrect) {
                      btnStyle = "border-rose-500 bg-rose-50 text-rose-900";
                    }
                  } else if (isSelected) {
                    btnStyle = "border-[#1557D6] bg-blue-50 text-[#1557D6] font-bold ring-2 ring-[#1557D6]/20";
                  }

                  return (
                    <button
                      key={idx}
                      disabled={quizSubmitted}
                      onClick={() => setSelectedOption(idx)}
                      className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border text-left text-xs sm:text-sm transition-all cursor-pointer ${btnStyle}`}
                    >
                      <span className="w-7 h-7 rounded-xl bg-slate-100 border border-[#E5E7EB] flex items-center justify-center font-bold text-xs shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="flex-1 font-medium">{opt}</span>
                      {quizSubmitted && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Submit / Explanation */}
              {!quizSubmitted ? (
                <button
                  disabled={selectedOption === null}
                  onClick={() => handleAnswerSubmit(questions[activeQuizQuestion])}
                  className="w-full py-3 rounded-full bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs sm:text-sm font-bold disabled:opacity-50 transition-all cursor-pointer shadow-xs"
                >
                  Periksa Jawaban
                </button>
              ) : (
                <div className="space-y-3 pt-2">
                  <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 text-xs sm:text-sm text-[#111827]">
                    <div className="font-bold text-[#1557D6] mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> Pembahasan Tuntas:
                    </div>
                    {questions[activeQuizQuestion].explanation}
                  </div>
                  <button
                    onClick={() => {
                      if (activeQuizQuestion < questions.length - 1) {
                        setActiveQuizQuestion((prev) => (prev !== null ? prev + 1 : 0));
                        setSelectedOption(null);
                        setQuizSubmitted(false);
                      } else {
                        setActiveQuizQuestion(null);
                        showToast("🎉 Latihan selesai! Selamat atas pencapaianmu.");
                      }
                    }}
                    className="w-full py-3 rounded-full bg-[#1557D6] text-white text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    {activeQuizQuestion < questions.length - 1 ? "Soal Berikutnya ➔" : "Selesai Latihan"}
                  </button>
                </div>
              )}
            </div>
          ) : null}

          {/* Chapter List */}
          <div className="space-y-3">
            <h2 className="text-sm sm:text-base font-extrabold text-[#111827]">
              Daftar Bab & Materi Pembelajaran
            </h2>

            {subjectChapters.length > 0 ? (
              subjectChapters.map((chap) => (
                <div
                  key={chap.id}
                  className={`bg-white p-4 sm:p-5 rounded-2xl border transition-all ${
                    chap.is_completed ? "border-emerald-200 bg-emerald-50/10" : "border-[#E5E7EB]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 border ${
                          chap.is_completed
                            ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                            : "bg-slate-50 text-[#1557D6] border-[#E5E7EB]"
                        }`}
                      >
                        {chap.is_completed ? <CheckCircle2 className="w-5 h-5" /> : chap.chapter_number}
                      </div>
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-[#111827]">
                          Bab {chap.chapter_number}: {chap.title}
                        </h3>
                        <p className="text-xs text-[#6B7280] mt-0.5">
                          {chap.summary}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-[10px] sm:text-xs text-[#6B7280] font-semibold">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#1557D6]" /> {chap.estimated_minutes} Menit
                          </span>
                          <span>•</span>
                          <span>{chap.lessons_count} Topik</span>
                          <span>•</span>
                          <span>{chap.questions_count} Soal Latihan</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 shrink-0">
                      <button
                        onClick={handleStartQuiz}
                        className="px-3.5 py-1.5 rounded-full bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <PlayCircle className="w-3.5 h-3.5" />
                        <span>Latihan</span>
                      </button>
                      {!chap.is_completed && (
                        <button
                          onClick={() => markChapterComplete(chap.id)}
                          className="px-3 py-1 rounded-full border border-[#E5E7EB] text-[10px] font-semibold text-[#6B7280] hover:bg-slate-50 cursor-pointer"
                        >
                          Tandai Selesai
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-6 bg-white rounded-2xl border border-[#E5E7EB] text-center text-xs text-[#6B7280]">
                Bab pembelajaran untuk mata pelajaran ini sedang dipersiapkan oleh tim kurikulum ARVORA.
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Standard Subjects List View matching identical visual template */
        <div className="space-y-5">
          {/* Header Banner */}
          <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1557D6] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                  Ruang Belajar {studentProfile.education_level.toUpperCase()}
                </span>
                <h1 className="text-xl sm:text-2xl font-black font-display text-[#111827] mt-1.5">
                  Mata Pelajaran {studentProfile.grade}
                </h1>
                <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">
                  Materi terstruktur ketat sesuai Kurikulum Merdeka Indonesia.
                </p>
              </div>

              {/* Filter Tabs */}
              <div className="bg-slate-100 p-1 rounded-full border border-[#E5E7EB] flex self-start sm:self-center">
                <button
                  onClick={() => setActiveFilter("semua")}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                    activeFilter === "semua"
                      ? "bg-white text-[#1557D6] shadow-2xs"
                      : "text-[#6B7280] hover:text-[#111827]"
                  }`}
                >
                  Semua ({subjects.length})
                </button>
                <button
                  onClick={() => setActiveFilter("sedang_dipelajari")}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                    activeFilter === "sedang_dipelajari"
                      ? "bg-white text-[#1557D6] shadow-2xs"
                      : "text-[#6B7280] hover:text-[#111827]"
                  }`}
                >
                  Sedang Dipelajari
                </button>
                <button
                  onClick={() => setActiveFilter("selesai")}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                    activeFilter === "selesai"
                      ? "bg-white text-[#1557D6] shadow-2xs"
                      : "text-[#6B7280] hover:text-[#111827]"
                  }`}
                >
                  Selesai
                </button>
              </div>
            </div>
          </div>

          {/* 6 Kategori Pembelajaran Interaktif */}
          <div className="bg-white p-6 rounded-3xl border border-[#E5E7EB] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1557D6] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                  Kategori Pembelajaran Seru
                </span>
                <h2 className="text-base sm:text-lg font-black text-[#111827] mt-1">
                  Pilih Modul Belajar & Kuis Interaktif 🎯
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {useApp().categories.map((cat) => (
                <div
                  key={cat.id}
                  onClick={() => useApp().setActiveCategory(cat)}
                  className="p-3.5 rounded-2xl bg-slate-50/70 hover:bg-blue-50/40 border border-slate-200 hover:border-blue-300 transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div className="text-3xl text-center my-2 group-hover:scale-110 transition-transform">
                    {cat.icon}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#111827] group-hover:text-[#1557D6] transition-colors truncate">
                      {cat.name}
                    </h4>
                    <div className="flex items-center justify-between text-[10px] text-[#6B7280] mt-1 font-medium">
                      <span>{cat.completedLevels}/{cat.totalLevels} Level</span>
                      <span className="font-bold text-[#2563EB]">
                        {Math.round((cat.completedLevels / cat.totalLevels) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mt-1.5">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          backgroundColor: cat.accentColor,
                          width: `${(cat.completedLevels / cat.totalLevels) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Subjects Grid (Identical 3D Visual Cards from reference template) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredSubjects.map((subj) => {
              const theme = getSubjectTheme(subj.name);
              return (
                <div
                  key={subj.id}
                  onClick={() => setActiveSubject(subj)}
                  className={`rounded-3xl bg-white border border-[#E5E7EB] ${theme.border} hover:shadow-md transition-all cursor-pointer overflow-hidden flex flex-col justify-between group`}
                >
                  <div className={`h-28 bg-gradient-to-b ${theme.bg} flex items-center justify-center p-2 group-hover:scale-105 transition-transform`}>
                    {getSubjectIllustration(subj.name)}
                  </div>
                  <div className="p-4 pt-2">
                    <h4 className="text-sm font-bold text-[#111827] group-hover:text-[#1557D6] transition-colors">
                      {subj.name}
                    </h4>
                    <div className={`text-xs font-bold ${theme.text} mt-0.5`}>
                      {subj.completed_percentage}%
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-2 mb-3">
                      <div
                        className={`${theme.bar} h-full rounded-full transition-all`}
                        style={{ width: `${subj.completed_percentage}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[#6B7280] font-medium pt-2 border-t border-slate-100">
                      <span>{subj.total_chapters} Bab</span>
                      <span className="font-bold text-[#1557D6] group-hover:translate-x-0.5 transition-transform">
                        Buka →
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

