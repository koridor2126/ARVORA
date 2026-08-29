import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArvoraLogo } from "../common/ArvoraLogo";
import { Sparkles, Bot, TrendingUp, ArrowRight, CheckCircle2 } from "lucide-react";

interface OnboardingScreenProps {
  onComplete?: () => void;
  onLoginClick?: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  onComplete,
  onLoginClick,
}) => {
  const [currentPage, setCurrentPage] = useState<number>(0);

  const handleFinish = () => {
    if (typeof onComplete === "function") {
      onComplete();
    }
  };

  const handleLogin = () => {
    if (typeof onLoginClick === "function") {
      onLoginClick();
    }
  };

  const pages = [
    {
      title: "Belajar Lebih Pintar",
      subtitle:
        "Temukan pengalaman belajar yang disesuaikan dengan jenjang dan kemampuanmu.",
      icon: Sparkles,
      iconBg: "bg-blue-50 text-[#1557D6] border-blue-200",
      highlightPill: "Kurikulum Merdeka",
      features: [
        "Materi terpisah ketat sesuai jenjang (PAUD, SD, SMP, SMA)",
        "Struktur bab & kompetensi pembelajaran terarah",
        "Latihan soal interaktif dengan penjelasan tuntas",
      ],
    },
    {
      title: "Teman Belajar Pribadimu",
      subtitle:
        "Belajar, berlatih, dan dapatkan bantuan Mentor AI kapan pun kamu membutuhkannya.",
      icon: Bot,
      iconBg: "bg-purple-50 text-[#6C4CE8] border-purple-200",
      highlightPill: "Teknologi Mentor AI",
      features: [
        "Jelaskan materi sulit secara bertahap & interaktif",
        "Bantu bedah soal matematika, sains, hingga bahasa",
        "Penjelasan menyesuaikan daya tangkap jenjangmu",
      ],
    },
    {
      title: "Terus Bertumbuh",
      subtitle:
        "Bangun kebiasaan belajar, raih pencapaian, dan pantau perkembanganmu.",
      icon: TrendingUp,
      iconBg: "bg-cyan-50 text-[#18B7D9] border-cyan-200",
      highlightPill: "Learn. Grow. Achieve.",
      features: [
        "Streak harian untuk menjaga konsistensi belajar",
        "Koleksi lencana prestasi & XP setiap menyelesaikan bab",
        "Laporan perkembangan untuk siswa, guru, dan orang tua",
      ],
    },
  ];

  const handleNext = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage((prev) => prev + 1);
    } else {
      handleFinish();
    }
  };

  const current = pages[currentPage];
  const IconComponent = current.icon;

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex flex-col justify-between p-6 max-w-md mx-auto relative select-none">
      {/* Header with Logo & Skip */}
      <div className="flex items-center justify-between pt-2">
        <ArvoraLogo size="sm" showSubtitle={true} />
        {currentPage < pages.length - 1 ? (
          <button
            onClick={handleFinish}
            className="text-xs font-semibold text-[#667085] hover:text-[#1557D6] transition-colors px-3 py-1.5 rounded-full border border-[#E7EAF0] bg-white shadow-xs"
          >
            Lewati
          </button>
        ) : (
          <button
            onClick={handleLogin}
            className="text-xs font-semibold text-[#1557D6] hover:underline px-3 py-1.5"
          >
            Sudah ada akun? Masuk
          </button>
        )}
      </div>

      {/* Main Slide Carousel */}
      <div className="my-auto py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -25 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="flex flex-col items-center text-center"
          >
            {/* Visual Hero Feature Card */}
            <div className="w-full bg-white rounded-2xl border border-[#E7EAF0] p-6 shadow-sm mb-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#1557D6]/5 to-transparent rounded-bl-full pointer-events-none" />
              
              <div className="flex flex-col items-center">
                {/* Feature Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl border flex items-center justify-center mb-4 ${current.iconBg} shadow-xs`}
                >
                  <IconComponent className="w-8 h-8" />
                </div>

                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F7F9FC] text-[#1557D6] border border-[#E7EAF0] mb-3">
                  {current.highlightPill}
                </span>

                <h2 className="text-2xl font-bold text-[#172033] tracking-tight">
                  {current.title}
                </h2>

                <p className="mt-2 text-sm text-[#667085] leading-relaxed max-w-xs">
                  {current.subtitle}
                </p>

                {/* Key feature list */}
                <div className="mt-5 w-full text-left space-y-2.5 pt-4 border-t border-[#E7EAF0]">
                  {current.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#172033]/90">
                      <CheckCircle2 className="w-4 h-4 text-[#18B7D9] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Page Indicators */}
        <div className="flex justify-center items-center gap-2">
          {pages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentPage === index
                  ? "w-8 bg-[#1557D6]"
                  : "w-2 bg-[#E7EAF0] hover:bg-[#CBD5E1]"
              }`}
              aria-label={`Ke halaman ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Bottom CTA Actions */}
      <div className="flex flex-col gap-3 pb-4">
        <button
          onClick={handleNext}
          className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white font-semibold text-sm shadow-sm hover:shadow-md active:scale-[0.99] transition-all"
        >
          <span>{currentPage === pages.length - 1 ? "Mulai Sekarang" : "Lanjutkan"}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        {currentPage < pages.length - 1 && (
          <button
            onClick={handleLogin}
            className="w-full text-center py-2 text-xs font-semibold text-[#667085] hover:text-[#172033] transition-colors"
          >
            Sudah punya akun ARVORA? <span className="text-[#1557D6] font-bold">Masuk</span>
          </button>
        )}
      </div>
    </div>
  );
};
