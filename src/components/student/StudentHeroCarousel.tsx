import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, BookOpen, Bot } from "lucide-react";
import {
  HeroStudentDeskIllustration,
  MentorAIRobot3DIllustration,
  MathCalculatorIllustration,
  ReadingLetterIllustration,
} from "./StudentVisuals";

export interface StudentHeroCarouselProps {
  studentName: string;
  levelLabel: string;
  levelNumber: number;
  xp: number;
  onResumeLearning: () => void;
  onStartLearning: () => void;
  onOpenMentorAI: () => void;
}

export const StudentHeroCarousel: React.FC<StudentHeroCarouselProps> = ({
  studentName,
  levelLabel,
  levelNumber,
  xp,
  onResumeLearning,
  onStartLearning,
  onOpenMentorAI,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const slides = [
    {
      id: "welcome",
      badge: `${levelLabel} • Level ${levelNumber}`,
      badgeColor: "bg-blue-100/90 text-blue-800 border-blue-200/80",
      title: `Hai, ${studentName}! 👋`,
      subtitle: "Yuk lanjutkan perjalanan belajarmu hari ini.",
      ctaText: "Lanjutkan Belajar",
      ctaAction: onResumeLearning,
      gradient: "from-[#EEF5FF] via-[#F4F8FF] to-[#E3EFFF]",
      border: "border-blue-200/80",
      btnClass: "bg-[#1557D6] hover:bg-[#1044A8] text-white shadow-blue-500/20",
      illustration: (
        <div className="relative flex items-center justify-center">
          <HeroStudentDeskIllustration className="h-24 sm:h-28 md:h-32 w-auto object-contain drop-shadow-sm" />
        </div>
      ),
    },
    {
      id: "learning",
      badge: "Kurikulum Merdeka 📚",
      badgeColor: "bg-emerald-100/90 text-emerald-800 border-emerald-200/80",
      title: "Belajar Jadi Lebih Seru 📚",
      subtitle: "Pelajari materi sesuai kelasmu dan pahami dengan caramu.",
      ctaText: "Mulai Belajar",
      ctaAction: onStartLearning,
      gradient: "from-[#ECFDF5] via-[#F3FCF7] to-[#E6F7ED]",
      border: "border-emerald-200/80",
      btnClass: "bg-[#059669] hover:bg-[#047857] text-white shadow-emerald-500/20",
      illustration: (
        <div className="relative flex items-center justify-center gap-1">
          <MathCalculatorIllustration className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 drop-shadow-sm" />
          <ReadingLetterIllustration className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 drop-shadow-sm -ml-2" />
        </div>
      ),
    },
    {
      id: "mentor_ai",
      badge: "Asisten Belajar 24/7 🤖",
      badgeColor: "bg-purple-100/90 text-purple-800 border-purple-200/80",
      title: "Temui Mentor AI 🤖",
      subtitle: "Teman belajar yang siap membantu memahami pelajaran.",
      ctaText: "Tanya Mentor AI",
      ctaAction: onOpenMentorAI,
      gradient: "from-[#F5F3FF] via-[#FAF7FF] to-[#EDE9FE]",
      border: "border-purple-200/80",
      btnClass: "bg-[#7C3AED] hover:bg-[#6D28D9] text-white shadow-purple-500/20",
      illustration: (
        <div className="relative flex items-center justify-center">
          <MentorAIRobot3DIllustration className="h-20 sm:h-24 md:h-28 w-auto object-contain drop-shadow-sm" />
        </div>
      ),
    },
  ];

  const totalSlides = slides.length;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  // Auto-slide effect every 5.5 seconds unless paused by user interaction
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, totalSlides]);

  // Touch gesture handling for smooth mobile swiping
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 45;

    if (distance > minSwipeDistance) {
      // Swiped left -> next
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      // Swiped right -> prev
      prevSlide();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  const slide = slides[currentSlide];

  return (
    <div
      className="relative group select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Main Slide Card with Horizontal 16:6 aspect ratio proportions */}
      <div
        className={`relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r ${slide.gradient} border ${slide.border} px-4 py-3.5 sm:px-6 sm:py-4 md:px-7 md:py-5 transition-all duration-500 shadow-xs flex items-center justify-between min-h-[142px] sm:min-h-[160px] md:min-h-[168px]`}
      >
        {/* Subtle Ambient Decorative Circles */}
        <div className="absolute -right-8 -top-8 w-44 h-44 rounded-full bg-white/40 blur-2xl pointer-events-none" />
        <div className="absolute right-36 -bottom-10 w-36 h-36 rounded-full bg-blue-200/20 blur-xl pointer-events-none" />

        {/* Left Column: Text & CTA */}
        <div className="relative z-10 flex-1 pr-3 sm:pr-4 min-w-0">
          <div className="flex items-center gap-1.5 mb-1 sm:mb-1.5">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-extrabold border ${slide.badgeColor}`}
            >
              <Sparkles className="w-2.5 h-2.5" />
              <span>{slide.badge}</span>
            </span>
          </div>

          <h2 className="text-base sm:text-lg md:text-xl font-black font-display text-[#111827] tracking-tight truncate">
            {slide.title}
          </h2>

          <p className="text-xs sm:text-xs md:text-sm text-[#4B5563] font-medium mt-0.5 mb-2.5 line-clamp-1 sm:line-clamp-2 max-w-md">
            {slide.subtitle}
          </p>

          <div>
            <button
              onClick={slide.ctaAction}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-bold shadow-xs transition-all active:scale-95 cursor-pointer ${slide.btnClass}`}
            >
              <span>{slide.ctaText}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Column: Compact Illustration (never causing high vertical stretch) */}
        <div className="relative z-10 shrink-0 flex items-center justify-center pl-1 sm:pl-2">
          {slide.illustration}
        </div>

        {/* Subtle Left/Right Navigation Arrows for Desktop / Hover */}
        <button
          onClick={prevSlide}
          aria-label="Slide sebelumnya"
          className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/80 hover:bg-white text-[#475569] hover:text-[#111827] items-center justify-center shadow-xs opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-20"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Slide selanjutnya"
          className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/80 hover:bg-white text-[#475569] hover:text-[#111827] items-center justify-center shadow-xs opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-20"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Carousel Indicator Dots (● ○ ○) */}
      <div className="flex items-center justify-center gap-1.5 mt-2">
        {slides.map((_, index) => {
          const isActive = currentSlide === index;
          return (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Pindah ke slide ${index + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                isActive
                  ? "w-5 h-1.5 bg-[#1557D6]"
                  : "w-1.5 h-1.5 bg-[#CBD5E1] hover:bg-[#94A3B8]"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};
