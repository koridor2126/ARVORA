import React, { useState } from "react";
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
  GoldenTrophyIllustration,
  IconLatihanSoal3D,
  IconMateri3D,
  IconKuis3D,
  IconUjian3D,
  BadgeRajinBelajar,
  Badge100Soal,
  BadgeFokus,
  BadgeTopPerformer,
} from "./StudentVisuals";
import { DailyChallengeModal } from "./DailyChallengeModal";

export const StudentDashboard: React.FC = () => {
  const {
    currentUser,
    studentProfile,
    subjects,
    setActiveTab,
    setActiveSubject,
    categories,
    setActiveCategory,
    dailyChallenges,
    claimDailyChallengeReward,
    badges,
    weeklyStreak,
    resumeState,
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

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* ========================================================
          1. HERO BESAR TERPADU (GREETING + LEARNING CARD)
          ======================================================== */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#E2F0FF] via-[#EAF4FF] to-[#D9ECFF] border border-blue-200/80 p-6 sm:p-7 md:p-8 shadow-xs">
        {/* Soft floating background ambient lights */}
        <div className="absolute -right-8 -top-8 w-60 h-60 rounded-full bg-blue-300/25 blur-3xl pointer-events-none" />
        <div className="absolute right-40 -bottom-10 w-48 h-48 rounded-full bg-cyan-300/20 blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 top-4 w-32 h-32 rounded-full bg-purple-200/20 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6">
          {/* Left Side: Greeting & Learning Information */}
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold bg-[#1557D6] text-white shadow-2xs">
                <Sparkles className="w-3 h-3" />
                <span>{getLevelLabel()}</span>
              </div>
              <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-900 border border-amber-300/80">
                <span>⭐ Level {studentProfile.level} • {studentProfile.xp} XP</span>
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-3.5xl font-black font-display text-[#111827] tracking-tight">
              Hai, {firstName}! 👋
            </h1>
            <p className="text-xs sm:text-sm text-[#4B5563] font-medium mt-1.5 leading-relaxed max-w-lg">
              Yuk lanjut belajar hari ini! Terus tingkatkan pemahamanmu dan raih lencana bintang terbaikmu.
            </p>
          </div>

          {/* Right Side: Seamless Glass Learning Card */}
          <div
            onClick={() => handleResumeLearning(primarySubject)}
            className="w-full md:w-84 bg-white/90 backdrop-blur-md rounded-2xl p-5 border border-white/95 shadow-sm cursor-pointer hover:bg-white transition-all group shrink-0"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1557D6] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                  Lanjutkan Belajar
                </span>
                <h3 className="text-sm sm:text-base font-bold text-[#111827] group-hover:text-[#1557D6] transition-colors mt-1.5">
                  {resumeState.subjectName}: {resumeState.chapterTitle}
                </h3>
                <p className="text-xs text-[#6B7280]">
                  {resumeState.lessonTitle}
                </p>
              </div>
              <div className="w-8 h-8 rounded-full bg-blue-50 text-[#1557D6] flex items-center justify-center group-hover:translate-x-0.5 transition-transform shrink-0 mt-0.5">
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            {/* Progress Bar & Percentage */}
            <div className="flex items-center gap-3 mt-3.5">
              <div className="flex-1 bg-slate-200/80 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-[#0EA5E9] to-[#2563EB] h-full rounded-full transition-all duration-700"
                  style={{ width: `${resumeState.progressPercentage}%` }}
                />
              </div>
              <span className="text-xs font-bold text-[#1D4ED8] shrink-0">
                {resumeState.progressPercentage}%
              </span>
            </div>

            <div className="text-[11px] text-[#6B7280] mt-2.5 font-medium flex items-center justify-between">
              <span>{studentProfile.today_questions_solved} aktivitas selesai</span>
              <span className="text-[#1557D6] font-bold">Lanjut Belajar ➔</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. MAU BELAJAR APA HARI INI? (6 KATEGORI UTAMA ANAK)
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
          3. BELAJAR LEBIH CEPAT ⚡ (QUICK ACCESS 4 FITUR)
          ======================================================== */}
      <section>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-sm sm:text-base font-extrabold text-[#111827] flex items-center gap-1.5">
            <span>Belajar Lebih Cepat ⚡</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* Latihan Soal */}
          <button
            onClick={() => setIsChallengeModalOpen(true)}
            className="p-4 rounded-2xl bg-white hover:bg-emerald-50/40 border border-[#E5E7EB] hover:border-emerald-300 flex flex-col items-center text-center transition-all shadow-2xs group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <IconLatihanSoal3D className="w-8 h-8" />
            </div>
            <div className="text-xs sm:text-sm font-bold text-[#111827] group-hover:text-emerald-700 transition-colors">
              Latihan Soal
            </div>
            <div className="text-[10px] text-[#6B7280] mt-0.5">Kuis kilat</div>
          </button>

          {/* Materi */}
          <button
            onClick={() => {
              setActiveSubject(null);
              setActiveTab("belajar");
            }}
            className="p-4 rounded-2xl bg-white hover:bg-blue-50/40 border border-[#E5E7EB] hover:border-blue-300 flex flex-col items-center text-center transition-all shadow-2xs group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <IconMateri3D className="w-8 h-8" />
            </div>
            <div className="text-xs sm:text-sm font-bold text-[#111827] group-hover:text-[#1557D6] transition-colors">
              Materi
            </div>
            <div className="text-[10px] text-[#6B7280] mt-0.5">Rangkuman</div>
          </button>

          {/* Kuis */}
          <button
            onClick={() => setIsChallengeModalOpen(true)}
            className="p-4 rounded-2xl bg-white hover:bg-amber-50/40 border border-[#E5E7EB] hover:border-amber-300 flex flex-col items-center text-center transition-all shadow-2xs group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <IconKuis3D className="w-8 h-8" />
            </div>
            <div className="text-xs sm:text-sm font-bold text-[#111827] group-hover:text-amber-700 transition-colors">
              Kuis
            </div>
            <div className="text-[10px] text-[#6B7280] mt-0.5">Uji instan</div>
          </button>

          {/* Ujian */}
          <button
            onClick={() => {
              setActiveTab("belajar");
              showToast("Modul Ujian & Simulasi Nilai siap dikerjakan!");
            }}
            className="p-4 rounded-2xl bg-white hover:bg-purple-50/40 border border-[#E5E7EB] hover:border-purple-300 flex flex-col items-center text-center transition-all shadow-2xs group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <IconUjian3D className="w-8 h-8" />
            </div>
            <div className="text-xs sm:text-sm font-bold text-[#111827] group-hover:text-[#6C4CE8] transition-colors">
              Ujian
            </div>
            <div className="text-[10px] text-[#6B7280] mt-0.5">Simulasi nilai</div>
          </button>
        </div>
      </section>

      {/* ========================================================
          4. MENTOR AI FEATURED BANNER (PURPLE WITH COMPACT 3D ROBOT MASCOT ON RIGHT)
          ======================================================== */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#9333EA] via-[#8B5CF6] to-[#A855F7] text-white p-5 sm:p-6 shadow-sm">
        {/* Ambient backdrop sparkle lights */}
        <div className="absolute right-24 top-0 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none" />

        <div className="relative z-10 flex flex-row items-center justify-between gap-4">
          <div className="flex-1 max-w-lg">
            <h3 className="text-base sm:text-lg font-bold flex items-center gap-1.5">
              <span>✨ Mentor AI</span>
            </h3>
            <p className="text-xs sm:text-sm text-white/95 mt-1 mb-3.5 leading-relaxed font-normal">
              Masih bingung dengan pelajaranmu?
              <br />
              Tanyakan kepada Mentor AI dan dapatkan penjelasan interaktif.
            </p>

            <button
              onClick={() => setActiveTab("mentor_ai")}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#7E22CE] px-4.5 py-2 rounded-full text-xs sm:text-sm font-bold shadow-md shadow-black/10 transition-all active:scale-98 cursor-pointer"
            >
              <span>Tanya Mentor</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Compact 3D Cute AI Robot Mascot on the Right Side */}
          <div className="shrink-0 flex items-center justify-center">
            <MentorAIRobot3DIllustration className="w-16 h-16 sm:w-20 sm:h-20" />
          </div>
        </div>
      </section>

      {/* ========================================================
          5. TWO-COLUMN: TANTANGAN HARIAN & PROGRESS MINGGUAN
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
                {studentProfile.today_study_minutes} / {studentProfile.study_target_minutes} menit
              </span>
            </div>

            {/* Blue Progress Bar */}
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-2 mb-3">
              <div
                className="bg-[#2563EB] h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(
                    100,
                    (studentProfile.today_study_minutes / studentProfile.study_target_minutes) * 100
                  )}%`,
                }}
              />
            </div>

            {/* 7-Day Streak Calendar Bubbles */}
            <div className="mb-4">
              <div className="text-[11px] font-bold text-slate-500 mb-2 flex items-center justify-between">
                <span>Streak Minggu Ini 🔥</span>
                <span className="text-orange-600 font-extrabold">
                  {studentProfile.streak} Hari Beruntun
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
            {/* 1. XP Hari Ini */}
            <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col items-center text-center">
              <div className="w-6 h-6 rounded-md bg-blue-500 text-white flex items-center justify-center text-xs mb-1">
                ⚡
              </div>
              <div className="text-[9px] text-[#6B7280]">Total XP</div>
              <div className="text-xs font-black text-[#111827]">{studentProfile.xp} XP</div>
            </div>

            {/* 2. Streak */}
            <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col items-center text-center">
              <div className="w-6 h-6 rounded-md bg-orange-500 text-white flex items-center justify-center text-xs mb-1">
                🔥
              </div>
              <div className="text-[9px] text-[#6B7280]">Streak</div>
              <div className="text-xs font-black text-[#111827]">{studentProfile.streak} Hari</div>
            </div>

            {/* 3. Level */}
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
          6. PENCAPAIAN TERBARU (BADGES)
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

