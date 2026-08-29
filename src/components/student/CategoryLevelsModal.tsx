import React from "react";
import { useApp } from "../../context/AppContext";
import { X, Lock, CheckCircle2, Play, Sparkles } from "lucide-react";
import {
  MathCalculatorIllustration,
  ReadingLetterIllustration,
  WorldKnowledgeIllustration,
  CreativityArtIllustration,
  LogicPuzzleIllustration,
  ChallengeTargetIllustration,
} from "./StudentVisuals";

export const CategoryLevelsModal: React.FC = () => {
  const {
    activeCategory,
    setActiveCategory,
    lessonLevels,
    startQuizForLevel,
  } = useApp();

  if (!activeCategory) return null;

  const levels = lessonLevels[activeCategory.id] || [];

  const renderCategoryHeroVisual = () => {
    switch (activeCategory.id) {
      case "cat_matematika":
        return <MathCalculatorIllustration className="w-14 h-14" />;
      case "cat_membaca":
        return <ReadingLetterIllustration className="w-14 h-14" />;
      case "cat_pengetahuan":
        return <WorldKnowledgeIllustration className="w-14 h-14" />;
      case "cat_kreativitas":
        return <CreativityArtIllustration className="w-14 h-14" />;
      case "cat_puzzle":
        return <LogicPuzzleIllustration className="w-14 h-14" />;
      case "cat_tantangan":
        return <ChallengeTargetIllustration className="w-14 h-14" />;
      default:
        return <span className="text-3xl">{activeCategory.icon}</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Category Header Banner */}
        <div
          className="p-6 text-white relative overflow-hidden"
          style={{ backgroundColor: activeCategory.accentColor }}
        >
          <div className="absolute right-0 top-0 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-start justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                {renderCategoryHeroVisual()}
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/25 px-2.5 py-0.5 rounded-full">
                  {activeCategory.tagline}
                </span>
                <h3 className="text-xl font-black mt-1">{activeCategory.name}</h3>
                <p className="text-xs text-white/90 font-medium max-w-xs mt-0.5">
                  {activeCategory.description}
                </p>
              </div>
            </div>

            <button
              onClick={() => setActiveCategory(null)}
              className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/30 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Progress bar inside banner */}
          <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs font-bold">
            <span>
              Progres: {activeCategory.completedLevels} dari {activeCategory.totalLevels} Level
            </span>
            <span>
              {Math.round((activeCategory.completedLevels / activeCategory.totalLevels) * 100)}%
            </span>
          </div>
        </div>

        {/* Levels List */}
        <div className="p-6 overflow-y-auto space-y-3 flex-1">
          <div className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-1">
            Pilih Level Pembelajaran
          </div>

          {levels.map((level) => {
            const isCompleted = level.isCompleted;
            const isLocked = level.isLocked;

            return (
              <div
                key={level.id}
                className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                  isCompleted
                    ? "bg-emerald-50/40 border-emerald-200"
                    : isLocked
                    ? "bg-slate-50/80 border-slate-200 opacity-70"
                    : "bg-white border-blue-200 shadow-sm hover:border-blue-400 ring-1 ring-blue-100"
                }`}
              >
                {/* Left Level Info */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 font-extrabold text-sm ${
                      isCompleted
                        ? "bg-emerald-500 text-white"
                        : isLocked
                        ? "bg-slate-200 text-slate-400"
                        : "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : isLocked ? (
                      <Lock className="w-5 h-5" />
                    ) : (
                      <span>{level.levelNumber}</span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900 truncate">
                        {level.title}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {level.subtitle}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-[11px]">
                      <span className="font-bold text-amber-600 flex items-center gap-0.5">
                        <Sparkles className="w-3 h-3" />
                        +{level.xpReward} XP
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-500">
                        {level.questions.length} Soal Interaktif
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Action */}
                <div className="shrink-0">
                  {isLocked ? (
                    <span className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-400 text-xs font-bold inline-flex items-center gap-1">
                      <Lock className="w-3 h-3" />
                      Terkunci
                    </span>
                  ) : (
                    <button
                      onClick={() => {
                        startQuizForLevel(level);
                      }}
                      className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                        isCompleted
                          ? "bg-emerald-100 hover:bg-emerald-200 text-emerald-800"
                          : "bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/25 active:scale-95"
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{isCompleted ? "Ulangi" : "Mulai"}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
          <button
            onClick={() => setActiveCategory(null)}
            className="w-full py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
