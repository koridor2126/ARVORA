import React, { useState, useMemo } from "react";
import { useApp } from "../../context/AppContext";
import { Subject, LearningCategory } from "../../types";
import {
  ChevronRight,
  ArrowRight,
  Sparkles,
  Flame,
  CheckCircle2,
  Trophy,
  Star,
  Zap,
  Target,
  FileText,
  Brain,
  Clock,
  BookOpen,
  Calendar,
  Award,
  Play,
  Lightbulb,
  Bot,
} from "lucide-react";
import {
  MathCalculatorIllustration,
  ScienceFlasksIllustration,
  IndonesianBookIllustration,
  EnglishBigBenIllustration,
  ReadingLetterIllustration,
  WorldKnowledgeIllustration,
  CreativityArtIllustration,
  LogicPuzzleIllustration,
  ChallengeTargetIllustration,
  MentorAIRobot3DIllustration,
  IconLatihanSoal3D,
  IconMateri3D,
  IconKuis3D,
  IconUjian3D,
  StudentGirl3DAvatar,
} from "./StudentVisuals";
import { StudentHeroCarousel } from "./StudentHeroCarousel";
import { DailyChallengeModal } from "./DailyChallengeModal";

export const StudentDashboard: React.FC = () => {
  const {
    currentUser,
    studentProfile,
    subjects,
    assignments,
    submissions,
    quizzesExams,
    setActiveTab,
    setActiveSubject,
    categories,
    setActiveCategory,
    dailyChallenges,
    claimDailyChallengeReward,
    badges,
    weeklyStreak,
    resumeState,
    addStudyMinutes,
    showToast,
  } = useApp();

  const [isChallengeModalOpen, setIsChallengeModalOpen] = useState(false);

  // Active or primary subject for Hero Card
  const primarySubject: Subject = subjects[0] || {
    id: "sub_smp_mat",
    education_level: studentProfile.education_level,
    grade: studentProfile.grade,
    name: "Matematika",
    icon_name: "Calculator",
    description: "Materi Kurikulum Merdeka",
    total_chapters: 8,
    total_lessons: 32,
    completed_percentage: 0,
    color_badge: "bg-blue-50 text-blue-700 border-blue-200",
  };

  const firstName = (currentUser.full_name || "").split(" ")[0] || "Siswa";

  // Submissions map for checking assignment completion
  const submittedAssignmentIds = useMemo(() => {
    const set = new Set<string>();
    submissions.forEach((sub) => {
      if (sub.student_id === currentUser.id || sub.student_name === currentUser.full_name) {
        set.add(sub.assignment_id);
      }
    });
    return set;
  }, [submissions, currentUser]);

  // Urgent pending assignments (not submitted yet)
  const pendingAssignments = useMemo(() => {
    return assignments
      .filter((a) => !submittedAssignmentIds.has(a.id))
      .slice(0, 3);
  }, [assignments, submittedAssignmentIds]);

  const handleResumeLearning = (subjectToLoad?: Subject) => {
    const target = subjectToLoad || subjects[0] || primarySubject;
    if (target) {
      setActiveSubject(target);
    }
    setActiveTab("belajar");
  };

  const handleCategoryClick = (cat: LearningCategory) => {
    setActiveCategory(cat);
  };

  // Adaptive grade formatting
  const getLevelLabel = () => {
    switch (studentProfile.education_level) {
      case "paud_tk":
        return "PAUD/TK • TK B";
      case "sd":
        return `SD • ${studentProfile.grade}`;
      case "smp":
        return `SMP • ${studentProfile.grade}`;
      case "sma":
        return `SMA • ${studentProfile.grade}`;
      default:
        return studentProfile.grade;
    }
  };

  const renderCategoryIllustration = (catId: string) => {
    switch (catId) {
      case "cat_matematika":
        return <MathCalculatorIllustration className="w-12 h-12 sm:w-14 sm:h-14" />;
      case "cat_membaca":
        return <ReadingLetterIllustration className="w-12 h-12 sm:w-14 sm:h-14" />;
      case "cat_pengetahuan":
        return <WorldKnowledgeIllustration className="w-12 h-12 sm:w-14 sm:h-14" />;
      case "cat_kreativitas":
        return <CreativityArtIllustration className="w-12 h-12 sm:w-14 sm:h-14" />;
      case "cat_puzzle":
        return <LogicPuzzleIllustration className="w-12 h-12 sm:w-14 sm:h-14" />;
      case "cat_tantangan":
        return <ChallengeTargetIllustration className="w-12 h-12 sm:w-14 sm:h-14" />;
      default:
        return <span className="text-3xl">📚</span>;
    }
  };

  const todayStudyPercent = Math.min(
    100,
    Math.round(
      ((studentProfile.today_study_minutes || 0) /
        (studentProfile.study_target_minutes || 45)) *
        100
    )
  );

  return (
    <div className="space-y-4 sm:space-y-5 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* ========================================================
          1. COMPACT HORIZONTAL HERO CAROUSEL
          ======================================================== */}
      <section>
        <StudentHeroCarousel
          studentName={firstName}
          levelLabel={getLevelLabel()}
          levelNumber={studentProfile.level || 1}
          xp={studentProfile.xp || 0}
          onResumeLearning={() => handleResumeLearning(primarySubject)}
          onStartLearning={() => {
            setActiveSubject(null);
            setActiveTab("belajar");
          }}
          onOpenMentorAI={() => setActiveTab("mentor_ai")}
        />
      </section>

      {/* ========================================================
          2. QUICK ACTIONS (COMPACT 4 SHORTCUTS)
          ======================================================== */}
      <section className="grid grid-cols-4 gap-2 sm:gap-3">
        {/* Belajar */}
        <button
          onClick={() => {
            setActiveSubject(null);
            setActiveTab("belajar");
          }}
          className="p-2 sm:p-2.5 rounded-2xl bg-white hover:bg-blue-50/50 border border-[#E5E7EB] hover:border-blue-300 transition-all shadow-2xs hover:shadow-xs flex flex-col items-center text-center group cursor-pointer"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-50 text-[#1557D6] flex items-center justify-center mb-1 group-hover:scale-105 transition-transform">
            <BookOpen className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
          </div>
          <span className="text-[11px] sm:text-xs font-bold text-[#111827] group-hover:text-[#1557D6] transition-colors">
            Belajar
          </span>
        </button>

        {/* Tugas */}
        <button
          onClick={() => setActiveTab("tugas")}
          className="p-2 sm:p-2.5 rounded-2xl bg-white hover:bg-purple-50/50 border border-[#E5E7EB] hover:border-purple-300 transition-all shadow-2xs hover:shadow-xs flex flex-col items-center text-center group cursor-pointer"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-50 text-[#7C3AED] flex items-center justify-center mb-1 group-hover:scale-105 transition-transform">
            <FileText className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
          </div>
          <span className="text-[11px] sm:text-xs font-bold text-[#111827] group-hover:text-[#7C3AED] transition-colors">
            Tugas
          </span>
        </button>

        {/* Kuis */}
        <button
          onClick={() => setActiveTab("kuis")}
          className="p-2 sm:p-2.5 rounded-2xl bg-white hover:bg-amber-50/50 border border-[#E5E7EB] hover:border-amber-300 transition-all shadow-2xs hover:shadow-xs flex flex-col items-center text-center group cursor-pointer"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-1 group-hover:scale-105 transition-transform">
            <Brain className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
          </div>
          <span className="text-[11px] sm:text-xs font-bold text-[#111827] group-hover:text-amber-700 transition-colors">
            Kuis
          </span>
        </button>

        {/* Mentor AI */}
        <button
          onClick={() => setActiveTab("mentor_ai")}
          className="p-2 sm:p-2.5 rounded-2xl bg-white hover:bg-cyan-50/50 border border-[#E5E7EB] hover:border-cyan-300 transition-all shadow-2xs hover:shadow-xs flex flex-col items-center text-center group cursor-pointer"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-cyan-50 text-[#0284C7] flex items-center justify-center mb-1 group-hover:scale-105 transition-transform">
            <Bot className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
          </div>
          <span className="text-[11px] sm:text-xs font-bold text-[#111827] group-hover:text-[#0284C7] transition-colors">
            Mentor AI
          </span>
        </button>
      </section>

      {/* ========================================================
          2. TARGET HARI INI & PROGRESS HARIAN 🎯
          ======================================================== */}
      <section className="bg-white rounded-3xl border border-[#E7EAF0] p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F2F4F7] pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[#172033]">
                Target Belajar Hari Ini
              </h3>
              <p className="text-xs text-[#667085]">
                {studentProfile.today_study_minutes} dari {studentProfile.study_target_minutes || 45} menit tercapai
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                addStudyMinutes(15);
                showToast("✓ +15 Menit sesi belajar berhasil dicatat!");
              }}
              className="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold transition-all cursor-pointer"
            >
              +15 Menit
            </button>
            <button
              onClick={() => setActiveTab("target")}
              className="text-xs font-bold text-[#1557D6] hover:underline flex items-center gap-0.5 cursor-pointer"
            >
              <span>Atur Target</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-[#667085]">Capaian Harian</span>
            <span className="text-amber-600">{todayStudyPercent}%</span>
          </div>
          <div className="w-full bg-[#EAECF0] h-3 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${todayStudyPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* ========================================================
          3. TUGAS YANG PERLU DIKERJAKAN 📝 (REAL DATABASE ASSIGNMENTS)
          ======================================================== */}
      {pendingAssignments.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-extrabold text-[#111827] flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-blue-600" />
                <span>Tugas yang Perlu Dikerjakan</span>
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-black bg-amber-100 text-amber-900">
                {pendingAssignments.length} Tugas
              </span>
            </div>

            <button
              onClick={() => setActiveTab("tugas")}
              className="text-xs font-bold text-[#1557D6] hover:underline flex items-center gap-0.5 cursor-pointer"
            >
              <span>Lihat Semua</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {pendingAssignments.map((asg) => (
              <div
                key={asg.id}
                onClick={() => setActiveTab("tugas")}
                className="p-4 rounded-2xl bg-white border border-[#E7EAF0] hover:border-blue-300 hover:shadow-xs transition-all cursor-pointer flex flex-col justify-between space-y-3 group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 text-blue-700">
                      {asg.subject}
                    </span>
                    <span className="text-[10px] text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded-md">
                      Tenggat: {asg.due_date || asg.deadline || "Besok"}
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#172033] group-hover:text-[#1557D6] transition-colors line-clamp-2">
                    {asg.title}
                  </h4>
                  <p className="text-[11px] text-[#667085] line-clamp-1">
                    Guru: {asg.teacher_name}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#F2F4F7] flex items-center justify-between text-xs">
                  <span className="text-[#667085] font-semibold">Max: {asg.max_score || 100}</span>
                  <span className="font-bold text-[#1557D6] group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                    Kerjakan ➔
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ========================================================
          4. MAU BELAJAR APA HARI INI? (6 KATEGORI UTAMA)
          ======================================================== */}
      <section>
        <div className="flex items-center justify-between mb-3 px-1">
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-[#111827]">
              Mau belajar apa hari ini? 🎨
            </h2>
            <p className="text-xs text-[#6B7280]">
              Pilih kategori seru dan taklukkan semua level pembelajaran
            </p>
          </div>
          <button
            onClick={() => setActiveTab("belajar")}
            className="text-xs font-bold text-[#1557D6] hover:underline flex items-center gap-0.5 cursor-pointer"
          >
            <span>Lihat Semua</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleCategoryClick(cat)}
              className="p-3.5 rounded-2xl bg-white hover:bg-slate-50/80 border border-[#E5E7EB] hover:border-blue-300 transition-all shadow-2xs hover:shadow-md cursor-pointer flex flex-col justify-between group"
            >
              <div className="h-16 flex items-center justify-center group-hover:scale-105 transition-transform mb-2">
                {renderCategoryIllustration(cat.id)}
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
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-1.5">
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
      </section>

      {/* ========================================================
          5. TWO-COLUMN: TANTANGAN HARIAN & STREAK MINGGUAN
          ======================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left: Tantangan Hari Ini 🔥 */}
        <section className="rounded-3xl bg-[#FFFBEB] border border-[#FDE68A] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#111827] flex items-center gap-1.5">
                <span>Tantangan Hari Ini 🔥</span>
              </h3>
              <span className="text-[11px] font-bold text-amber-800 bg-amber-200/70 px-2 py-0.5 rounded-full">
                3 Misi Aktif
              </span>
            </div>

            <div className="space-y-2.5">
              {dailyChallenges.map((challenge) => (
                <div
                  key={challenge.id}
                  className="p-3 bg-white/90 rounded-2xl border border-amber-200/80 flex items-center justify-between gap-3 shadow-2xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-xl shrink-0">{challenge.icon}</span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate">
                        {challenge.title}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5 text-[10px] text-slate-500 font-medium">
                        <span>
                          Progres: {challenge.currentProgress}/{challenge.target}
                        </span>
                        <span>•</span>
                        <span className="font-bold text-amber-600">+{challenge.rewardXP} XP</span>
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {challenge.isCompleted && !challenge.isClaimed ? (
                      <button
                        onClick={() => claimDailyChallengeReward(challenge.id)}
                        className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-full text-[11px] font-extrabold shadow-sm transition-all active:scale-95 cursor-pointer animate-pulse"
                      >
                        Klaim ⭐
                      </button>
                    ) : challenge.isClaimed ? (
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-[10px] font-bold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Selesai
                      </span>
                    ) : (
                      <button
                        onClick={() => {
                          const matchingCat = categories.find((c) => {
                            const cName = (c.name || "").toLowerCase();
                            const chalCat = (challenge.category || "").toLowerCase();
                            return chalCat ? cName.includes(chalCat) : false;
                          });
                          if (matchingCat) {
                            setActiveCategory(matchingCat);
                          } else {
                            setIsChallengeModalOpen(true);
                          }
                        }}
                        className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-full text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        Kerjakan
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setIsChallengeModalOpen(true)}
            className="w-full mt-4 inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#F59E0B] to-[#EA580C] hover:from-[#D97706] hover:to-[#C2410C] text-white py-2.5 rounded-full text-xs font-bold shadow-xs transition-all active:scale-98 cursor-pointer"
          >
            <span>Buka Semua Tantangan Harian</span>
          </button>
        </section>

        {/* Right: Progress Hari Ini & 7-Day Streak */}
        <section className="rounded-3xl bg-white border border-[#E5E7EB] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-xs sm:text-sm font-bold text-[#111827]">
                Progress Belajar Hari Ini
              </h3>
              <span className="text-xs font-extrabold text-[#2563EB]">
                {studentProfile.today_study_minutes} / {studentProfile.study_target_minutes || 45} menit
              </span>
            </div>

            {/* Blue Progress Bar */}
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-2 mb-3">
              <div
                className="bg-[#2563EB] h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(
                    100,
                    ((studentProfile.today_study_minutes || 0) /
                      (studentProfile.study_target_minutes || 45)) *
                      100
                  )}%`,
                }}
              />
            </div>

            {/* 7-Day Streak Calendar Bubbles */}
            <div className="mb-4">
              <div className="text-[11px] font-bold text-slate-500 mb-2 flex items-center justify-between">
                <span>Streak Minggu Ini 🔥</span>
                <span className="text-orange-600 font-extrabold">
                  {studentProfile.streak || 5} Hari Beruntun
                </span>
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {weeklyStreak.map((day, idx) => (
                  <div
                    key={idx}
                    className={`py-2 rounded-xl text-center border transition-all ${
                      day.isCompleted
                        ? "bg-orange-50 border-orange-200 text-orange-700 font-black"
                        : "bg-slate-50 border-slate-200 text-slate-400 font-bold"
                    }`}
                  >
                    <div className="text-[10px]">{day.dayName}</div>
                    <div className="text-xs mt-0.5">
                      {day.isCompleted ? "🔥" : "⚪"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3 Mini Stat Cards */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col items-center text-center">
              <div className="w-6 h-6 rounded-md bg-blue-500 text-white flex items-center justify-center text-xs mb-1">
                ⚡
              </div>
              <div className="text-[9px] text-[#6B7280]">Total XP</div>
              <div className="text-xs font-black text-[#111827]">{studentProfile.xp} XP</div>
            </div>

            <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col items-center text-center">
              <div className="w-6 h-6 rounded-md bg-orange-500 text-white flex items-center justify-center text-xs mb-1">
                🔥
              </div>
              <div className="text-[9px] text-[#6B7280]">Streak</div>
              <div className="text-xs font-black text-[#111827]">{studentProfile.streak || 5} Hari</div>
            </div>

            <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col items-center text-center">
              <div className="w-6 h-6 rounded-md bg-purple-500 text-white flex items-center justify-center text-xs mb-1">
                🏆
              </div>
              <div className="text-[9px] text-[#6B7280]">Level</div>
              <div className="text-xs font-black text-[#111827]">Level {studentProfile.level}</div>
            </div>
          </div>
        </section>
      </div>

      {/* ========================================================
          8. PENCAPAIAN TERBARU (BADGES)
          ======================================================== */}
      <section>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-sm sm:text-base font-extrabold text-[#111827]">
            Lencana & Prestasi 🏆
          </h2>
          <button
            onClick={() => setActiveTab("prestasi")}
            className="text-xs font-bold text-[#1557D6] hover:underline flex items-center gap-0.5 cursor-pointer"
          >
            <span>Lihat Semua ({badges.filter((b) => b.is_unlocked).length}/{badges.length})</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {badges.slice(0, 4).map((badge) => (
            <div
              key={badge.id}
              onClick={() => setActiveTab("prestasi")}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 group ${
                badge.is_unlocked
                  ? "bg-white border-[#E5E7EB] hover:border-blue-300 hover:shadow-xs"
                  : "bg-slate-50/70 border-slate-200 opacity-60"
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/60 flex items-center justify-center shrink-0 text-xl group-hover:scale-105 transition-transform">
                {badge.icon}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#111827] group-hover:text-[#1557D6] transition-colors truncate">
                  {badge.title}
                </div>
                <div className="text-[10px] text-[#6B7280] truncate">
                  {badge.is_unlocked ? "Terbuka ✓" : "Terkunci 🔒"}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Challenge Interactive Modal */}
      <DailyChallengeModal
        isOpen={isChallengeModalOpen}
        onClose={() => setIsChallengeModalOpen(false)}
      />
    </div>
  );
};
