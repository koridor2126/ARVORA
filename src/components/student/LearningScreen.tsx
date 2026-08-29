import React, { useState, useMemo } from "react";
import { useApp } from "../../context/AppContext";
import { Subject, Chapter } from "../../types";
import {
  BookOpen,
  Search,
  CheckCircle2,
  Clock,
  PlayCircle,
  Zap,
  Award,
  ChevronRight,
  Sparkles,
  Filter,
  Bookmark,
  BookmarkCheck,
  RotateCcw,
  Bot,
  Layers,
  FileText,
  HelpCircle,
  BarChart3,
  X,
} from "lucide-react";
import {
  MathCalculatorIllustration,
  ScienceFlasksIllustration,
  IndonesianBookIllustration,
  EnglishBigBenIllustration,
  WorldKnowledgeIllustration,
  MentorAIRobot3DIllustration,
} from "./StudentVisuals";
import {
  CURRICULUM_LESSONS,
  CURRICULUM_PRACTICE_SETS,
  CURRICULUM_QUICK_QUIZZES,
  CURRICULUM_EXAM_CONFIGS,
  INITIAL_LEARNING_RECOMMENDATIONS,
} from "../../data/curriculumData";
import { MaterialReaderView } from "./MaterialReaderView";
import { InteractivePracticeView } from "./InteractivePracticeView";
import { QuickQuizView } from "./QuickQuizView";
import { ExamSimulationView } from "./ExamSimulationView";
import { SubjectDetailView } from "./SubjectDetailView";

type LearningTab = "semua" | "kuis_cepat" | "simulasi_ujian" | "rekomendasi" | "tersimpan";
type ViewMode = "catalog" | "subject_detail" | "material_reader" | "practice" | "quick_quiz" | "exam_simulation";

export const LearningScreen: React.FC = () => {
  const {
    studentProfile,
    subjects,
    activeSubject,
    setActiveSubject,
    chapters,
    resumeState,
    updateResumeState,
    bookmarkedLessons,
    toggleBookmarkLesson,
    setActiveMentorQuery,
    setActiveTab,
    showToast,
  } = useApp();

  // Internal Navigation State
  const [viewMode, setViewMode] = useState<ViewMode>("catalog");
  const [activeTabFilter, setActiveTabFilter] = useState<LearningTab>("semua");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Sub-view selected entities
  const [selectedLessonId, setSelectedLessonId] = useState<string>("les_smp_mat_1");
  const [selectedPracticeSetId, setSelectedPracticeSetId] = useState<string>("ch_smp_mat_1");
  const [selectedQuizId, setSelectedQuizId] = useState<string>("qq_mat_smp_1");
  const [selectedExamId, setSelectedExamId] = useState<string>("exam_smp_mat_sas");

  // Subject chapters
  const subjectChapters = activeSubject ? chapters[activeSubject.id] || [] : [];

  // Filtered Subjects based on Search
  const filteredSubjects = useMemo(() => {
    const q = (searchQuery || "").toLowerCase();
    return subjects.filter((subj) => {
      const name = (subj.name || "").toLowerCase();
      const desc = (subj.description || "").toLowerCase();
      return name.includes(q) || desc.includes(q);
    });
  }, [subjects, searchQuery]);

  // Handlers for switching views
  const handleOpenSubjectDetail = (subj: Subject) => {
    setActiveSubject(subj);
    setViewMode("subject_detail");
  };

  const handleOpenLesson = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    const lesson = CURRICULUM_LESSONS[lessonId] || CURRICULUM_LESSONS["les_smp_mat_1"];
    updateResumeState({
      subjectId: lesson.subject_id,
      subjectName: lesson.subject_id.includes("mat") ? "Matematika" : "IPA",
      chapterId: lesson.chapter_id,
      chapterTitle: `Bab ${lesson.lesson_number}: ${lesson.title}`,
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      progressPercentage: 80,
      lastAccessedTime: "Baru saja",
    });
    setViewMode("material_reader");
  };

  const handleOpenPractice = (chapterId: string) => {
    setSelectedPracticeSetId(chapterId);
    setViewMode("practice");
  };

  const handleOpenQuickQuiz = (quizId: string) => {
    setSelectedQuizId(quizId);
    setViewMode("quick_quiz");
  };

  const handleOpenExam = (examId: string) => {
    setSelectedExamId(examId);
    setViewMode("exam_simulation");
  };

  const handleAskMentorAI = (context: { subject: string; topic: string; query?: string }) => {
    setActiveMentorQuery({
      subject: context.subject,
      topic: context.topic,
      query: context.query || `Bantu saya memahami ${context.topic}`,
    });
    setActiveTab("tanya_ai");
    showToast(`🤖 Terhubung ke Mentor AI dengan topik: ${context.topic}`);
  };

  // -----------------------------------------------------------------------
  // RENDER SUB-VIEWS (Material Reader, Practice, Quiz, Exam, Subject Detail)
  // -----------------------------------------------------------------------

  if (viewMode === "material_reader") {
    const currentLesson =
      CURRICULUM_LESSONS[selectedLessonId] || CURRICULUM_LESSONS["les_smp_mat_1"];
    return (
      <MaterialReaderView
        lesson={currentLesson}
        onBack={() => setViewMode(activeSubject ? "subject_detail" : "catalog")}
        onStartPractice={() => handleOpenPractice(currentLesson.chapter_id)}
        onAskMentorAI={handleAskMentorAI}
      />
    );
  }

  if (viewMode === "practice") {
    const practiceSet =
      CURRICULUM_PRACTICE_SETS[selectedPracticeSetId] ||
      CURRICULUM_PRACTICE_SETS["ch_smp_mat_1"];
    return (
      <InteractivePracticeView
        practiceSet={practiceSet}
        onBack={() => setViewMode(activeSubject ? "subject_detail" : "catalog")}
        onContinueNextTopic={() => handleOpenLesson("les_smp_mat_2")}
        onAskMentorAI={handleAskMentorAI}
      />
    );
  }

  if (viewMode === "quick_quiz") {
    const quizItem =
      CURRICULUM_QUICK_QUIZZES.find((q) => q.id === selectedQuizId) ||
      CURRICULUM_QUICK_QUIZZES[0];
    return (
      <QuickQuizView
        quiz={quizItem}
        onBack={() => setViewMode("catalog")}
        onFinishQuiz={() => setViewMode("catalog")}
      />
    );
  }

  if (viewMode === "exam_simulation") {
    const examConfig =
      CURRICULUM_EXAM_CONFIGS.find((e) => e.id === selectedExamId) ||
      CURRICULUM_EXAM_CONFIGS[0];
    return (
      <ExamSimulationView
        examConfig={examConfig}
        onBack={() => setViewMode("catalog")}
        onOpenRemedialLesson={(chapId) => handleOpenLesson("les_smp_mat_3")}
      />
    );
  }

  if (viewMode === "subject_detail" && activeSubject) {
    return (
      <SubjectDetailView
        subject={activeSubject}
        chapters={subjectChapters}
        onBack={() => {
          setActiveSubject(null);
          setViewMode("catalog");
        }}
        onOpenLesson={handleOpenLesson}
        onOpenPractice={handleOpenPractice}
        onOpenQuickQuiz={handleOpenQuickQuiz}
      />
    );
  }

  // -----------------------------------------------------------------------
  // DEFAULT MASTER LEARNING CENTER VIEW
  // -----------------------------------------------------------------------

  const renderSubjectIllustration = (iconType: string) => {
    switch (iconType) {
      case "math":
        return <MathCalculatorIllustration className="w-14 h-14 sm:w-16 sm:h-16" />;
      case "science":
        return <ScienceFlasksIllustration className="w-14 h-14 sm:w-16 sm:h-16" />;
      case "indonesian":
        return <IndonesianBookIllustration className="w-14 h-14 sm:w-16 sm:h-16" />;
      case "english":
        return <EnglishBigBenIllustration className="w-14 h-14 sm:w-16 sm:h-16" />;
      default:
        return <WorldKnowledgeIllustration className="w-14 h-14 sm:w-16 sm:h-16" />;
    }
  };

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* 1. LEARNING CENTER HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-50 text-[#1557D6] border border-blue-200">
              Pusat Belajar Digital
            </span>
            <span className="text-xs font-bold text-[#6B7280]">
              {studentProfile.education_level.toUpperCase()} • {studentProfile.grade}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black font-display text-[#111827] mt-1">
            Belajar
          </h1>
          <p className="text-xs sm:text-sm text-[#4B5563]">
            Temukan materi kurikulum lengkap, latihan terpandu, dan simulasi ujian.
          </p>
        </div>
      </div>

      {/* 2. SEARCH BAR */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#9CA3AF] absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari mata pelajaran, bab, atau materi belajar..."
          className="w-full bg-white pl-11 pr-10 py-3.5 rounded-2xl border border-[#E5E7EB] text-xs sm:text-sm text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#1557D6]/20 focus:border-[#1557D6] transition-all shadow-2xs"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#9CA3AF] hover:text-[#111827]"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 3. NAVIGATION SUB-TABS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {[
          { id: "semua", label: "Semua Pelajaran", icon: BookOpen },
          { id: "kuis_cepat", label: "⚡ Kuis Kilat", icon: Zap },
          { id: "simulasi_ujian", label: "📝 Simulasi Ujian", icon: FileText },
          { id: "rekomendasi", label: "💡 Rekomendasi", icon: Sparkles },
          { id: "tersimpan", label: "🔖 Tersimpan", icon: Bookmark },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTabFilter === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTabFilter(tab.id as LearningTab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                isActive
                  ? "bg-[#1557D6] text-white shadow-xs"
                  : "bg-white text-[#6B7280] border border-[#E5E7EB] hover:bg-slate-50"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 4. RESUME LEARNING ("Lanjutkan Belajar") BANNER */}
      {activeTabFilter === "semua" && (
        <div className="bg-gradient-to-r from-blue-50 via-indigo-50/50 to-blue-50 border border-blue-200/80 p-5 sm:p-6 rounded-3xl shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1557D6] bg-blue-100/80 px-2.5 py-0.5 rounded-full border border-blue-300">
                  Lanjutkan dari Sini
                </span>
                <span className="text-xs text-[#6B7280] font-medium">
                  {resumeState.subjectName}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-black text-[#111827]">
                {resumeState.chapterTitle}
              </h3>
              <p className="text-xs text-[#4B5563]">
                {resumeState.lessonTitle} •{" "}
                <strong className="text-[#1557D6]">{resumeState.progressPercentage}% Selesai</strong>
              </p>
            </div>

            <button
              onClick={() => handleOpenLesson(resumeState.lessonId)}
              className="px-5 py-3 rounded-2xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 shrink-0 shadow-xs cursor-pointer"
            >
              <span>Lanjut Belajar</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 5. TAB VIEW: QUICK QUIZZES */}
      {activeTabFilter === "kuis_cepat" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-black text-[#111827]">
              ⚡ Kuis Kilat (5 Soal, 3 Menit)
            </h2>
            <span className="text-xs text-[#6B7280]">Uji kecepatan pemahaman</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CURRICULUM_QUICK_QUIZZES.map((q) => (
              <div
                key={q.id}
                className="bg-white p-5 rounded-3xl border border-[#E5E7EB] hover:border-amber-300 transition-all shadow-2xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="p-2 rounded-xl bg-amber-50 text-amber-600 border border-amber-200">
                    <Zap className="w-4 h-4" />
                  </span>
                  <span className="text-[11px] font-bold text-amber-700 bg-amber-50/70 px-2 py-0.5 rounded-full">
                    +{q.xpReward} XP
                  </span>
                </div>

                <h3 className="text-sm font-bold text-[#111827]">
                  {q.title}
                </h3>

                <div className="flex items-center gap-3 text-xs text-[#6B7280]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#1557D6]" /> {q.durationMinutes} Menit
                  </span>
                  <span>•</span>
                  <span>{q.totalQuestions} Soal Cepat</span>
                </div>

                <button
                  onClick={() => handleOpenQuickQuiz(q.id)}
                  className="w-full py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold transition-all shadow-2xs cursor-pointer"
                >
                  Mulai Kuis Kilat ⚡
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. TAB VIEW: EXAM SIMULATIONS */}
      {activeTabFilter === "simulasi_ujian" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-black text-[#111827]">
              📝 Simulasi Ujian Standar Kurikulum Merdeka
            </h2>
            <span className="text-xs text-[#6B7280]">Asesmen Sumatif & Ujian Sekolah</span>
          </div>

          <div className="space-y-3.5">
            {CURRICULUM_EXAM_CONFIGS.map((exam) => (
              <div
                key={exam.id}
                className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E5E7EB] hover:border-blue-300 transition-all shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-50 text-[#1557D6] border border-blue-200">
                      {exam.subject_name}
                    </span>
                    <span className="text-xs font-bold text-[#6B7280]">
                      {exam.difficulty}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#111827]">
                    {exam.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-[#6B7280]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#1557D6]" /> {exam.durationMinutes} Menit
                    </span>
                    <span>•</span>
                    <span>{exam.totalQuestions} Soal Campuran</span>
                  </div>
                </div>

                <button
                  onClick={() => handleOpenExam(exam.id)}
                  className="px-5 py-3 rounded-2xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer shrink-0"
                >
                  Ikuti Simulasi Ujian ➔
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. TAB VIEW: RECOMMENDATIONS */}
      {activeTabFilter === "rekomendasi" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-black text-[#111827]">
              💡 Rekomendasi Belajar Berdasarkan Analisis Kemampuanmu
            </h2>
            <span className="text-xs text-[#6B7280]">Dipersonalisasi untukmu</span>
          </div>

          <div className="space-y-3.5">
            {INITIAL_LEARNING_RECOMMENDATIONS.map((rec) => (
              <div
                key={rec.id}
                className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E5E7EB] hover:border-purple-300 transition-all shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-50 text-purple-700 border border-purple-200">
                      {rec.badgeText}
                    </span>
                    <span className="text-xs font-bold text-[#6B7280]">
                      {rec.subjectName}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#111827]">
                    {rec.chapterTitle}
                  </h3>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    {rec.reason}
                  </p>
                </div>

                <button
                  onClick={() => handleOpenLesson("les_smp_mat_3")}
                  className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer shrink-0 flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{rec.actionText}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. TAB VIEW: BOOKMARKED LESSONS */}
      {activeTabFilter === "tersimpan" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-black text-[#111827]">
              🔖 Materi Tersimpan (Bookmark)
            </h2>
            <span className="text-xs text-[#6B7280]">
              {bookmarkedLessons.length} Materi Disimpan
            </span>
          </div>

          {bookmarkedLessons.length > 0 ? (
            <div className="space-y-3">
              {bookmarkedLessons.map((lessonId) => {
                const lesson = CURRICULUM_LESSONS[lessonId] || CURRICULUM_LESSONS["les_smp_mat_1"];
                return (
                  <div
                    key={lessonId}
                    className="bg-white p-5 rounded-3xl border border-[#E5E7EB] hover:border-blue-300 transition-all shadow-2xs flex items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-extrabold uppercase text-[#1557D6]">
                        {lesson.subject_id.includes("mat") ? "Matematika" : "IPA"}
                      </span>
                      <h3 className="text-sm font-bold text-[#111827]">
                        {lesson.title}
                      </h3>
                      <p className="text-xs text-[#6B7280]">{lesson.subtitle}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleOpenLesson(lesson.id)}
                        className="px-4 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        Buka Materi
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-8 text-center bg-white rounded-3xl border border-[#E5E7EB] text-xs text-[#6B7280]">
              Belum ada materi yang disimpan. Klik ikon bookmark pada halaman materi untuk menyimpannya di sini.
            </div>
          )}
        </div>
      )}

      {/* 9. MAIN SUBJECT CARDS (When "Semua" is active) */}
      {activeTabFilter === "semua" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-black text-[#111827]">
              Mata Pelajaran ({studentProfile.education_level.toUpperCase()} {studentProfile.grade})
            </h2>
            <span className="text-xs text-[#6B7280]">Kurikulum Merdeka</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredSubjects.map((subj) => {
              const subjChaps = chapters[subj.id] || [];
              const completedChaps = subjChaps.filter((c) => c.is_completed).length;

              return (
                <div
                  key={subj.id}
                  onClick={() => handleOpenSubjectDetail(subj)}
                  className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E5E7EB] hover:border-blue-300 transition-all shadow-2xs hover:shadow-xs cursor-pointer group space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 flex-1">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1557D6] bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                        {subjChaps.length} Bab Materi
                      </span>
                      <h3 className="text-base font-black text-[#111827] group-hover:text-[#1557D6] transition-colors pt-1">
                        {subj.name}
                      </h3>
                      <p className="text-xs text-[#6B7280] line-clamp-2">
                        {subj.description}
                      </p>
                    </div>

                    <div className="shrink-0 p-2 rounded-2xl bg-slate-50 border border-[#E5E7EB] group-hover:bg-blue-50 transition-colors">
                      {renderSubjectIllustration(subj.icon_type)}
                    </div>
                  </div>

                  {/* Progress Bar & Status */}
                  <div className="space-y-1.5 pt-2 border-t border-[#F3F4F6]">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#6B7280]">
                      <span>Progress Belajar</span>
                      <span className="text-[#1557D6] font-bold">
                        {subj.completed_percentage}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-[#1557D6] h-full rounded-full transition-all duration-300"
                        style={{ width: `${subj.completed_percentage}%` }}
                      />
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
