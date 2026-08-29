import React from "react";
import { APP_NAME, BRAND_OWNER, TAGLINE } from "../../constants/brand";

interface ArvoraLogoProps {
  size?: "header" | "sm" | "md" | "lg" | "splash" | "hero";
  showSubtitle?: boolean;
  showTagline?: boolean;
  className?: string;
  isAnimated?: boolean;
}

export const ArvoraLogo: React.FC<ArvoraLogoProps> = ({
  size = "md",
  showTagline = false,
  className = "",
}) => {
  // Height classes with auto width maintaining exact aspect ratio ~3.36:1
  const sizeStyles = {
    header: "h-[42px] sm:h-[46px] w-auto max-w-[160px] sm:max-w-[180px]",
    sm: "h-[34px] w-auto max-w-[130px]",
    md: "h-[44px] w-auto max-w-[165px]",
    lg: "h-[56px] w-auto max-w-[210px]",
    splash: "h-[68px] sm:h-[78px] w-auto max-w-[260px] sm:max-w-[300px]",
    hero: "h-[74px] sm:h-[86px] w-auto max-w-[280px] sm:max-w-[330px]",
  }[size];

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      {/* Official ARVORA BY. ARVIN ERLANGGA Logo Image Asset */}
      <img
        src="/arvora-logo.svg"
        alt={`${APP_NAME} ${BRAND_OWNER}`}
        className={`${sizeStyles} object-contain shrink-0`}
        loading="eager"
        decoding="async"
        draggable={false}
      />

      {/* Optional Tagline: Learn. Grow. Achieve. */}
      {showTagline && (
        <p className="mt-2 font-medium text-[#667085] tracking-wider text-xs sm:text-sm text-center">
          {TAGLINE}
        </p>
      )}
    </div>
  );
};
