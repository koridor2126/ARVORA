import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArvoraLogo } from "../common/ArvoraLogo";
import { TAGLINE } from "../../constants/brand";

interface SplashScreenProps {
  onFinish?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [step, setStep] = useState<number>(0);

  const handleFinish = () => {
    if (typeof onFinish === "function") {
      onFinish();
    }
  };

  useEffect(() => {
    // 1.8s smooth sequence:
    // 0ms: Logo fade-in + subtle scale
    // 400ms: Tagline fade-in
    // 1800ms: Finish and proceed
    const t1 = setTimeout(() => setStep(1), 350);
    const t2 = setTimeout(() => handleFinish(), 1850);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-white px-6 py-8 select-none overflow-hidden"
    >
      {/* Top Bar: Clean subtle Skip button */}
      <div className="w-full flex justify-end">
        <button
          onClick={handleFinish}
          className="text-[11px] font-medium text-[#667085] hover:text-[#1557D6] transition-colors px-3 py-1 rounded-full border border-[#E7EAF0]/80 bg-white/90"
        >
          Lewati ➔
        </button>
      </div>

      {/* Main Center: Official ARVORA Logo & Subtle Tagline */}
      <div className="flex flex-col items-center justify-center text-center my-auto px-4 max-w-sm">
        {/* Centered Official Logo (15-20% more compact than previous hero) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col items-center"
        >
          <ArvoraLogo size="splash" showSubtitle={true} showTagline={false} />
        </motion.div>

        {/* Tagline: Learn. Grow. Achieve. (subtle, spaced) */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 6 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mt-6 flex items-center justify-center gap-2.5"
        >
          <span className="h-px w-5 bg-[#18B7D9]/30" />
          <span className="text-xs sm:text-[13px] font-medium tracking-wide text-[#667085]">
            {TAGLINE}
          </span>
          <span className="h-px w-5 bg-[#18B7D9]/30" />
        </motion.div>
      </div>

      {/* Bottom: • EKOSISTEM PENDIDIKAN DIGITAL & Thin Brand Progress Bar */}
      <div className="flex flex-col items-center gap-2.5 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1557D6]" />
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#667085]">
            Ekosistem Pendidikan Digital
          </span>
        </div>

        {/* Thin ARVORA Brand Progress Bar */}
        <div className="w-32 h-[3px] bg-[#E7EAF0] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-[#103E78] via-[#155598] to-[#1EB6C9]"
          />
        </div>
      </div>
    </motion.div>
  );
};
