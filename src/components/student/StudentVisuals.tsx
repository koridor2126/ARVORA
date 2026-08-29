import React from "react";

/**
 * 3D/Cartoon Educational Vector Illustrations matching the exact ARVORA Reference Style:
 * 1. 3D Cartoon SMP Girl Waving at Study Desk with Book, Floating Math 2, Cube, Plus, and Plant
 * 2. 3D Calculator (Matematika)
 * 3. 3D Science Flasks (IPA)
 * 4. 3D Open Book & Feather Quill (Bahasa Indo)
 * 5. 3D Big Ben Clocktower with "Hi!" Speech Bubble (Bahasa Inggris)
 * 6. 3D Robot AI Mascot Waving with Glowing Cyan Screen Eyes (Mentor AI)
 * 7. 3D Golden Trophy Cup on Pedestal (Tantangan Hari Ini)
 * 8. 4 Quick Access 3D Icons (Latihan Soal, Materi, Kuis, Ujian)
 * 9. 4 Achievement Badges (Rajin Belajar, 100 Soal, Fokus, Top Performer)
 */

// ==========================================
// 1. HERO 3D CARTOON SMP STUDENT AT DESK
// ==========================================
export const HeroStudentDeskIllustration: React.FC<{ className?: string }> = ({
  className = "w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72",
}) => (
  <svg
    viewBox="0 0 280 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} shrink-0 select-none pointer-events-none drop-shadow-lg`}
  >
    <defs>
      {/* 3D Skin Gradients */}
      <linearGradient id="heroSkin3D" x1="130" y1="50" x2="190" y2="120" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFE0BD" />
        <stop offset="0.6" stopColor="#F9C998" />
        <stop offset="1" stopColor="#EAA768" />
      </linearGradient>
      {/* Hair 3D Gradient */}
      <linearGradient id="heroHair3D" x1="120" y1="20" x2="200" y2="100" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4A2810" />
        <stop offset="0.5" stopColor="#2E1708" />
        <stop offset="1" stopColor="#190A02" />
      </linearGradient>
      {/* Blue School Uniform 3D */}
      <linearGradient id="uniform3D" x1="130" y1="120" x2="200" y2="210" gradientUnits="userSpaceOnUse">
        <stop stopColor="#2563EB" />
        <stop offset="0.4" stopColor="#1D4ED8" />
        <stop offset="1" stopColor="#1E3A8A" />
      </linearGradient>
      {/* Wooden Desk Gradient */}
      <linearGradient id="deskGrad" x1="20" y1="190" x2="260" y2="250" gradientUnits="userSpaceOnUse">
        <stop stopColor="#E2A665" />
        <stop offset="0.5" stopColor="#C9843B" />
        <stop offset="1" stopColor="#9C5D1F" />
      </linearGradient>
      {/* 3D Floating Cube Purple */}
      <linearGradient id="cubeTop" x1="140" y1="40" x2="160" y2="55" gradientUnits="userSpaceOnUse">
        <stop stopColor="#C084FC" />
        <stop offset="1" stopColor="#A855F7" />
      </linearGradient>
      <linearGradient id="cubeLeft" x1="140" y1="55" x2="150" y2="70" gradientUnits="userSpaceOnUse">
        <stop stopColor="#9333EA" />
        <stop offset="1" stopColor="#7E22CE" />
      </linearGradient>
      <linearGradient id="cubeRight" x1="150" y1="55" x2="160" y2="70" gradientUnits="userSpaceOnUse">
        <stop stopColor="#7E22CE" />
        <stop offset="1" stopColor="#581C87" />
      </linearGradient>
      {/* 3D Floating Cyan Number 2 */}
      <linearGradient id="numTwoGrad" x1="150" y1="20" x2="175" y2="50" gradientUnits="userSpaceOnUse">
        <stop stopColor="#38BDF8" />
        <stop offset="1" stopColor="#0284C7" />
      </linearGradient>
      {/* Classroom Window Backdrop */}
      <linearGradient id="windowLight" x1="200" y1="30" x2="270" y2="160" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F8FAFC" stopOpacity="0.8" />
        <stop offset="1" stopColor="#E0F2FE" stopOpacity="0.4" />
      </linearGradient>
    </defs>

    {/* Classroom Window Light Pane */}
    <rect x="180" y="25" width="85" height="130" rx="8" fill="url(#windowLight)" stroke="#CBD5E1" strokeWidth="2" />
    <line x1="222" y1="25" x2="222" y2="155" stroke="#CBD5E1" strokeWidth="2" />
    <line x1="180" y1="90" x2="265" y2="90" stroke="#CBD5E1" strokeWidth="2" />

    {/* Green Plant on Window Sill / Desk */}
    <g transform="translate(242, 175)">
      {/* Pot */}
      <path d="M 4 20 L 22 20 L 19 36 L 7 36 Z" fill="#E2E8F0" />
      {/* Plant Leaves */}
      <path d="M 13 20 C 6 10 2 2 12 -4 C 18 6 15 16 13 20 Z" fill="#22C55E" />
      <path d="M 13 20 C 18 12 26 6 30 14 C 26 20 18 20 13 20 Z" fill="#16A34A" />
      <path d="M 13 20 C 8 16 0 16 -2 22 C 3 26 9 23 13 20 Z" fill="#4ADE80" />
    </g>

    {/* Floating 3D Number 2 */}
    <g transform="translate(155, 18)" filter="drop-shadow(0px 4px 6px rgba(2,132,199,0.3))">
      <path
        d="M 6 12 C 6 4 14 0 22 0 C 30 0 36 6 36 12 C 36 18 30 22 22 28 L 6 38 L 38 38 L 38 44 L 4 44 L 4 36 L 22 22 C 28 17 30 14 30 11 C 30 7 26 5 21 5 C 16 5 13 7 13 12 Z"
        fill="url(#numTwoGrad)"
      />
    </g>

    {/* Floating 3D Purple Cube */}
    <g transform="translate(142, 52)">
      {/* Top */}
      <polygon points="12,0 24,6 12,12 0,6" fill="url(#cubeTop)" />
      {/* Left */}
      <polygon points="0,6 12,12 12,24 0,18" fill="url(#cubeLeft)" />
      {/* Right */}
      <polygon points="12,12 24,6 24,18 12,24" fill="url(#cubeRight)" />
    </g>

    {/* Floating Cyan Plus (+) */}
    <g transform="translate(125, 80) scale(0.85)">
      <path d="M 6 0 H 12 V 6 H 18 V 12 H 12 V 18 H 6 V 12 H 0 V 6 H 6 Z" fill="#38BDF8" />
    </g>

    {/* Little Sparkles */}
    <path d="M 98 90 L 100 94 L 104 96 L 100 98 L 98 102 L 96 98 L 92 96 L 96 94 Z" fill="#FBBF24" />
    <path d="M 228 50 L 229.5 53 L 232.5 54.5 L 229.5 56 L 228 59 L 226.5 56 L 223.5 54.5 L 226.5 53 Z" fill="#818CF8" />

    {/* Blue Study Chair */}
    <rect x="180" y="115" width="48" height="65" rx="14" fill="#3B82F6" />
    <rect x="185" y="120" width="38" height="55" rx="10" fill="#2563EB" />

    {/* ================= 3D CARTOON GIRL CHARACTER ================= */}
    {/* Body / Torso (Blue Uniform & White Shirt Collar) */}
    <path
      d="M 125 155 C 125 130 150 120 185 120 C 220 120 238 130 238 175 C 238 198 220 205 185 205 C 150 205 125 198 125 155 Z"
      fill="url(#uniform3D)"
    />

    {/* White Collar & Blue Tie / V-Neck */}
    <polygon points="172,120 185,142 198,120" fill="#FFFFFF" />
    <polygon points="181,120 185,134 189,120" fill="#1D4ED8" />

    {/* Neck */}
    <rect x="175" y="105" width="20" height="20" rx="4" fill="url(#heroSkin3D)" />

    {/* 3D Round Face */}
    <ellipse cx="185" cy="78" rx="36" ry="40" fill="url(#heroSkin3D)" />

    {/* Cheerful Ears */}
    <circle cx="149" cy="80" r="7.5" fill="url(#heroSkin3D)" />
    <circle cx="221" cy="80" r="7.5" fill="url(#heroSkin3D)" />

    {/* Shiny Black/Brown Bob Hair */}
    <path
      d="M 148 72 C 148 38 162 26 185 26 C 210 26 222 38 222 72 C 222 84 218 96 215 98 C 210 75 200 68 192 68 C 185 68 178 72 170 66 C 160 60 152 74 148 72 Z"
      fill="url(#heroHair3D)"
    />
    <ellipse cx="152" cy="74" rx="6" ry="18" fill="url(#heroHair3D)" />
    <ellipse cx="218" cy="74" rx="6" ry="18" fill="url(#heroHair3D)" />

    {/* Expressive 3D Anime Eyes (Large, Sparkling & Friendly) */}
    <g>
      {/* Left Eye */}
      <ellipse cx="170" cy="78" rx="6.5" ry="8.5" fill="#1E140C" />
      <ellipse cx="170" cy="76" rx="5" ry="6.5" fill="#3B1C0B" />
      <circle cx="168" cy="74.5" r="2.8" fill="#FFFFFF" />
      <circle cx="172" cy="80" r="1.4" fill="#FFFFFF" />
      
      {/* Right Eye */}
      <ellipse cx="200" cy="78" rx="6.5" ry="8.5" fill="#1E140C" />
      <ellipse cx="200" cy="76" rx="5" ry="6.5" fill="#3B1C0B" />
      <circle cx="198" cy="74.5" r="2.8" fill="#FFFFFF" />
      <circle cx="202" cy="80" r="1.4" fill="#FFFFFF" />

      {/* Eyebrows */}
      <path d="M 163 67 Q 170 63 177 67" stroke="#372618" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 193 67 Q 200 63 207 67" stroke="#372618" strokeWidth="2.5" strokeLinecap="round" />
    </g>

    {/* Rosy Glowing Cheeks */}
    <ellipse cx="160" cy="88" rx="6.5" ry="4" fill="#FB7185" opacity="0.45" />
    <ellipse cx="210" cy="88" rx="6.5" ry="4" fill="#FB7185" opacity="0.45" />

    {/* Warm Happy Smile */}
    <path d="M 177 90 Q 185 100 193 90" stroke="#9F1239" strokeWidth="3" strokeLinecap="round" fill="#E11D48" />

    {/* Right Hand: Waving Joyfully ("Hai!") */}
    <g transform="translate(144, 76)">
      {/* Arm sleeve */}
      <path d="M 14 55 L 6 35 C 4 30 10 24 16 28 L 24 45 Z" fill="url(#uniform3D)" />
      {/* Forearm & Palm */}
      <path d="M 6 34 L -4 14 C -6 9 0 4 6 8 L 16 26 Z" fill="url(#heroSkin3D)" />
      {/* 5 Waving Fingers */}
      <g transform="translate(-14, 0)">
        <rect x="8" y="2" width="4" height="12" rx="2" fill="url(#heroSkin3D)" transform="rotate(-15 8 2)" />
        <rect x="13" y="0" width="4" height="13" rx="2" fill="url(#heroSkin3D)" transform="rotate(-5 13 0)" />
        <rect x="18" y="1" width="4" height="12" rx="2" fill="url(#heroSkin3D)" transform="rotate(8 18 1)" />
        <rect x="23" y="4" width="4" height="10" rx="2" fill="url(#heroSkin3D)" transform="rotate(20 23 4)" />
        <ellipse cx="6" cy="12" rx="3.5" ry="2.5" fill="url(#heroSkin3D)" transform="rotate(30 6 12)" />
      </g>
    </g>

    {/* Left Arm: Resting on Desk / Holding Book */}
    <g transform="translate(195, 140)">
      <path d="M 12 10 L 25 35 L 8 48 L -2 20 Z" fill="url(#uniform3D)" />
      <circle cx="8" cy="46" r="6" fill="url(#heroSkin3D)" />
    </g>

    {/* ================= WOODEN STUDY DESK & OPEN BOOKS ================= */}
    {/* Wooden Desk Surface */}
    <path d="M 0 195 L 280 185 L 280 260 L 0 260 Z" fill="url(#deskGrad)" />
    <rect x="0" y="195" width="280" height="6" fill="#F8B165" />

    {/* Big Open Textbook on Desk */}
    <g transform="translate(140, 185)">
      {/* Book Base Shadow */}
      <polygon points="0,20 60,12 120,20 60,28" fill="#7C2D12" opacity="0.4" />
      {/* Left Page (White) */}
      <polygon points="2,16 58,10 58,36 2,42" fill="#F8FAFC" />
      {/* Right Page (White) */}
      <polygon points="62,10 118,16 118,42 62,36" fill="#FFFFFF" />
      {/* Book Spine / Cover (Purple) */}
      <polygon points="56,36 64,36 64,44 56,44" fill="#7C3AED" />
      {/* Text lines on open book */}
      <line x1="12" y1="20" x2="48" y2="16" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="12" y1="25" x2="44" y2="21" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="12" y1="30" x2="40" y2="26" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />

      <line x1="72" y1="16" x2="108" y2="20" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="72" y1="21" x2="104" y2="25" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="72" y1="26" x2="100" y2="30" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
    </g>

    {/* Blue Closed Book / Notebook Stack on Desk */}
    <g transform="translate(195, 172) rotate(6)">
      <rect x="0" y="0" width="38" height="28" rx="4" fill="#1D4ED8" />
      <rect x="2" y="2" width="34" height="24" rx="3" fill="#3B82F6" />
      <line x1="8" y1="8" x2="28" y2="8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    </g>
  </svg>
);

// ==========================================
// 2. 3D CALCULATOR (MATEMATIKA)
// ==========================================
export const MathCalculatorIllustration: React.FC<{ className?: string }> = ({
  className = "w-14 h-14 sm:w-16 sm:h-16",
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} shrink-0 select-none pointer-events-none drop-shadow-md`}
  >
    <defs>
      <linearGradient id="calcGrad" x1="10" y1="10" x2="70" y2="70" gradientUnits="userSpaceOnUse">
        <stop stopColor="#3B82F6" />
        <stop offset="1" stopColor="#1D4ED8" />
      </linearGradient>
    </defs>
    {/* Soft Aura */}
    <circle cx="40" cy="40" r="32" fill="#DBEAFE" opacity="0.6" />
    {/* Calculator 3D Body */}
    <rect x="18" y="12" width="44" height="56" rx="12" fill="url(#calcGrad)" />
    {/* Screen */}
    <rect x="24" y="18" width="32" height="12" rx="4" fill="#93C5FD" />
    <rect x="26" y="21" width="12" height="6" rx="1.5" fill="#1E3A8A" />
    {/* Grid of Buttons */}
    <circle cx="28" cy="38" r="3" fill="#FFFFFF" />
    <circle cx="40" cy="38" r="3" fill="#FFFFFF" />
    <circle cx="52" cy="38" r="3" fill="#60A5FA" />
    
    <circle cx="28" cy="48" r="3" fill="#FFFFFF" />
    <circle cx="40" cy="48" r="3" fill="#FFFFFF" />
    <circle cx="52" cy="48" r="3" fill="#60A5FA" />

    <circle cx="28" cy="58" r="3" fill="#FFFFFF" />
    <circle cx="40" cy="58" r="3" fill="#34D399" />
    <circle cx="52" cy="58" r="3" fill="#FBBF24" />
  </svg>
);

// ==========================================
// 3. 3D SCIENCE FLASKS (IPA)
// ==========================================
export const ScienceFlasksIllustration: React.FC<{ className?: string }> = ({
  className = "w-14 h-14 sm:w-16 sm:h-16",
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} shrink-0 select-none pointer-events-none drop-shadow-md`}
  >
    <defs>
      <linearGradient id="flaskBlue" x1="20" y1="20" x2="45" y2="65" gradientUnits="userSpaceOnUse">
        <stop stopColor="#38BDF8" />
        <stop offset="1" stopColor="#0284C7" />
      </linearGradient>
      <linearGradient id="flaskGreen" x1="45" y1="30" x2="65" y2="65" gradientUnits="userSpaceOnUse">
        <stop stopColor="#34D399" />
        <stop offset="1" stopColor="#059669" />
      </linearGradient>
    </defs>
    {/* Soft Aura */}
    <circle cx="40" cy="40" r="32" fill="#CCFBF1" opacity="0.6" />

    {/* Blue Main Flask */}
    <path d="M 28 20 L 34 20 L 34 32 L 44 54 C 46 58 43 62 38 62 L 24 62 C 19 62 16 58 18 54 L 28 32 Z" fill="url(#flaskBlue)" />
    <ellipse cx="31" cy="20" rx="3.5" ry="1.5" fill="#7DD3FC" />
    {/* Bubbles */}
    <circle cx="30" cy="48" r="2.5" fill="#FFFFFF" opacity="0.8" />
    <circle cx="34" cy="42" r="1.5" fill="#FFFFFF" opacity="0.8" />

    {/* Green Secondary Flask */}
    <path d="M 50 28 L 54 28 L 54 36 L 62 52 C 64 56 61 60 57 60 L 47 60 C 43 60 40 56 42 52 L 50 36 Z" fill="url(#flaskGreen)" />
    <ellipse cx="52" cy="28" rx="2.5" ry="1.2" fill="#A7F3D0" />
    {/* Bubbles */}
    <circle cx="51" cy="48" r="2" fill="#FFFFFF" opacity="0.8" />
  </svg>
);

// ==========================================
// 4. 3D OPEN BOOK & QUILL (BAHASA INDONESIA)
// ==========================================
export const IndonesianBookIllustration: React.FC<{ className?: string }> = ({
  className = "w-14 h-14 sm:w-16 sm:h-16",
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} shrink-0 select-none pointer-events-none drop-shadow-md`}
  >
    <defs>
      <linearGradient id="quillGrad" x1="45" y1="15" x2="65" y2="45" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F43F5E" />
        <stop offset="1" stopColor="#BE123C" />
      </linearGradient>
    </defs>
    {/* Soft Aura */}
    <circle cx="40" cy="40" r="32" fill="#FFE4E6" opacity="0.6" />

    {/* Open Book */}
    <g transform="translate(16, 26)">
      {/* Left page */}
      <polygon points="0,6 24,0 24,26 0,30" fill="#F8FAFC" />
      {/* Right page */}
      <polygon points="26,0 48,6 48,30 26,26" fill="#FFFFFF" />
      {/* Spine */}
      <polygon points="23,0 27,0 27,27 23,27" fill="#E11D48" />
      {/* Page lines */}
      <line x1="5" y1="8" x2="19" y2="5" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="5" y1="13" x2="19" y2="10" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="5" y1="18" x2="17" y2="15" stroke="#CBD5E1" strokeWidth="1.5" />
    </g>

    {/* Red Feather Quill */}
    <path
      d="M 58 12 C 58 12 46 22 44 38 L 41 48 L 45 45 C 50 38 64 24 58 12 Z"
      fill="url(#quillGrad)"
    />
    <line x1="41" y1="48" x2="54" y2="20" stroke="#FFE4E6" strokeWidth="1" />
  </svg>
);

// ==========================================
// 5. 3D BIG BEN & "Hi!" SPEECH BUBBLE (BAHASA INGGRIS)
// ==========================================
export const EnglishBigBenIllustration: React.FC<{ className?: string }> = ({
  className = "w-14 h-14 sm:w-16 sm:h-16",
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} shrink-0 select-none pointer-events-none drop-shadow-md`}
  >
    <defs>
      <linearGradient id="towerGrad" x1="25" y1="15" x2="50" y2="65" gradientUnits="userSpaceOnUse">
        <stop stopColor="#A855F7" />
        <stop offset="1" stopColor="#6D28D9" />
      </linearGradient>
    </defs>
    {/* Soft Aura */}
    <circle cx="40" cy="40" r="32" fill="#F3E8FF" opacity="0.6" />

    {/* Big Ben Tower */}
    <g transform="translate(18, 14)">
      {/* Spire */}
      <polygon points="16,0 12,12 20,12" fill="#581C87" />
      {/* Clock Chamber */}
      <rect x="8" y="12" width="16" height="16" rx="2" fill="url(#towerGrad)" />
      <circle cx="16" cy="20" r="5" fill="#FFFFFF" />
      <circle cx="16" cy="20" r="1" fill="#1E1B4B" />
      <line x1="16" y1="20" x2="16" y2="17" stroke="#1E1B4B" strokeWidth="1" />
      <line x1="16" y1="20" x2="18" y2="20" stroke="#1E1B4B" strokeWidth="1" />
      {/* Tower Body */}
      <rect x="9" y="28" width="14" height="24" rx="2" fill="url(#towerGrad)" />
    </g>

    {/* "Hi!" Speech Bubble */}
    <g transform="translate(42, 16)">
      <rect x="0" y="0" width="24" height="18" rx="9" fill="#FFFFFF" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.1))" />
      <polygon points="4,16 8,16 2,22" fill="#FFFFFF" />
      <text x="6" y="13" fill="#6D28D9" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Hi!</text>
    </g>
  </svg>
);

// ==========================================
// 6. 3D ROBOT AI MASCOT (MENTOR AI)
// ==========================================
export const MentorAIRobot3DIllustration: React.FC<{ className?: string }> = ({
  className = "w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40",
}) => (
  <svg
    viewBox="0 0 160 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} shrink-0 select-none pointer-events-none drop-shadow-xl`}
  >
    <defs>
      {/* 3D Pearl White Body Gradient */}
      <linearGradient id="robotWhite3D" x1="40" y1="30" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFFFFF" />
        <stop offset="0.7" stopColor="#E2E8F0" />
        <stop offset="1" stopColor="#CBD5E1" />
      </linearGradient>
      {/* Dark Glowing Visor Screen */}
      <linearGradient id="visor3D" x1="48" y1="42" x2="112" y2="84" gradientUnits="userSpaceOnUse">
        <stop stopColor="#0F172A" />
        <stop offset="1" stopColor="#1E1B4B" />
      </linearGradient>
      {/* Cyan Glowing Eyes */}
      <linearGradient id="cyanEyes" x1="55" y1="55" x2="105" y2="70" gradientUnits="userSpaceOnUse">
        <stop stopColor="#38BDF8" />
        <stop offset="1" stopColor="#00F0FF" />
      </linearGradient>
      {/* Blue Joint Accent */}
      <linearGradient id="jointGrad" x1="0" y1="0" x2="30" y2="30" gradientUnits="userSpaceOnUse">
        <stop stopColor="#3B82F6" />
        <stop offset="1" stopColor="#1D4ED8" />
      </linearGradient>
    </defs>

    {/* Ambient Purple Sparkles in Background */}
    <circle cx="30" cy="40" r="3.5" fill="#E9D5FF" />
    <circle cx="135" cy="45" r="4.5" fill="#FDE047" />
    <path d="M 130 90 L 132 94 L 136 96 L 132 98 L 130 102 L 128 98 L 124 96 L 128 94 Z" fill="#F472B6" />

    {/* Floating Waving Hand Left */}
    <g transform="translate(18, 70)">
      <circle cx="10" cy="10" r="9" fill="url(#robotWhite3D)" />
      <circle cx="10" cy="10" r="5" fill="url(#jointGrad)" />
      {/* Waving spark */}
      <path d="M -2 -2 L 0 2 L 4 4 L 0 6 L -2 10 L -4 6 L -8 4 L -4 2 Z" fill="#FBBF24" />
    </g>

    {/* Floating Hand Right */}
    <g transform="translate(122, 85)">
      <circle cx="10" cy="10" r="9" fill="url(#robotWhite3D)" />
      <circle cx="10" cy="10" r="5" fill="url(#jointGrad)" />
    </g>

    {/* 3D Robot Torso / Lower Pod */}
    <path
      d="M 52 95 C 52 82 108 82 108 95 C 108 120 94 135 80 135 C 66 135 52 120 52 95 Z"
      fill="url(#robotWhite3D)"
    />
    {/* Blue Chest Reactor Light */}
    <circle cx="80" cy="108" r="8" fill="url(#jointGrad)" />
    <circle cx="80" cy="108" r="4" fill="#00F0FF" />
    <circle cx="78.5" cy="106.5" r="1.5" fill="#FFFFFF" />

    {/* 3D Robot Head (Glossy Rounded Box) */}
    <rect x="40" y="32" width="80" height="60" rx="26" fill="url(#robotWhite3D)" />

    {/* Ear Nodes */}
    <rect x="34" y="50" width="8" height="24" rx="4" fill="url(#jointGrad)" />
    <rect x="118" y="50" width="8" height="24" rx="4" fill="url(#jointGrad)" />

    {/* Cute Dark Visor Face Screen */}
    <rect x="46" y="40" width="68" height="44" rx="18" fill="url(#visor3D)" />

    {/* Friendly Glowing Curved Cyan Eyes */}
    <g fill="url(#cyanEyes)">
      <ellipse cx="64" cy="58" rx="8.5" ry="9.5" />
      <ellipse cx="96" cy="58" rx="8.5" ry="9.5" />
    </g>
    {/* Eye Sparkle Highlights */}
    <circle cx="61.5" cy="54.5" r="3.5" fill="#FFFFFF" />
    <circle cx="93.5" cy="54.5" r="3.5" fill="#FFFFFF" />

    {/* Cute Glowing Smile */}
    <path d="M 73 69 Q 80 76 87 69" stroke="#00F0FF" strokeWidth="2.8" strokeLinecap="round" fill="none" />

    {/* Antenna with Cyan Light Bulb */}
    <line x1="80" y1="32" x2="80" y2="16" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
    <circle cx="80" cy="14" r="7" fill="#00F0FF" />
    <circle cx="80" cy="14" r="3" fill="#FFFFFF" />
  </svg>
);

// ==========================================
// 7. 3D GOLDEN TROPHY (TANTANGAN HARI INI)
// ==========================================
export const GoldenTrophyIllustration: React.FC<{ className?: string }> = ({
  className = "w-20 h-20 sm:w-24 sm:h-24",
}) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} shrink-0 select-none pointer-events-none drop-shadow-md`}
  >
    <defs>
      <linearGradient id="gold3D" x1="20" y1="15" x2="80" y2="75" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE047" />
        <stop offset="0.4" stopColor="#F59E0B" />
        <stop offset="1" stopColor="#D97706" />
      </linearGradient>
      <linearGradient id="pedestalGrad" x1="30" y1="70" x2="70" y2="95" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE68A" />
        <stop offset="1" stopColor="#D97706" />
      </linearGradient>
    </defs>
    {/* Soft Glow */}
    <circle cx="50" cy="50" r="38" fill="#FEF3C7" opacity="0.7" />

    {/* Sparkles */}
    <path d="M 18 25 L 20 29 L 24 31 L 20 33 L 18 37 L 16 33 L 12 31 L 16 29 Z" fill="#F59E0B" />
    <path d="M 82 22 L 83.5 25 L 86.5 26.5 L 83.5 28 L 82 31 L 80.5 28 L 77.5 26.5 L 80.5 25 Z" fill="#FBBF24" />

    {/* Octagonal Pedestal Base */}
    <polygon points="35,84 65,84 72,92 28,92" fill="#B45309" />
    <polygon points="36,78 64,78 68,84 32,84" fill="url(#pedestalGrad)" />

    {/* Trophy Stem */}
    <path d="M 44 65 L 56 65 L 54 78 L 46 78 Z" fill="url(#gold3D)" />

    {/* Handles */}
    <path
      d="M 32 32 C 18 32 18 48 32 54"
      stroke="url(#gold3D)"
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M 68 32 C 82 32 82 48 68 54"
      stroke="url(#gold3D)"
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
    />

    {/* Main Cup */}
    <path
      d="M 28 22 L 72 22 C 72 46 62 65 50 65 C 38 65 28 46 28 22 Z"
      fill="url(#gold3D)"
    />
    {/* Cup Inner Rim */}
    <ellipse cx="50" cy="22" rx="22" ry="5.5" fill="#FEF08A" />

    {/* Star Embellishment */}
    <polygon
      points="50,32 52.5,39 60,39 54,43 56,50 50,46 44,50 46,43 40,39 47.5,39"
      fill="#FFFFFF"
    />
  </svg>
);

// ==========================================
// 8. 3D QUICK ACCESS ICONS
// ==========================================
export const IconLatihanSoal3D: React.FC<{ className?: string }> = ({
  className = "w-10 h-10 sm:w-11 sm:h-11",
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className}>
    <rect x="6" y="6" width="36" height="36" rx="12" fill="#ECFDF5" />
    <path d="M 14 10 L 30 10 L 38 18 L 38 38 L 14 38 Z" fill="#10B981" />
    <polygon points="30,10 38,18 30,18" fill="#059669" />
    <line x1="20" y1="22" x2="32" y2="22" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="20" y1="28" x2="32" y2="28" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="20" y1="34" x2="26" y2="34" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const IconMateri3D: React.FC<{ className?: string }> = ({
  className = "w-10 h-10 sm:w-11 sm:h-11",
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className}>
    <rect x="6" y="6" width="36" height="36" rx="12" fill="#EFF6FF" />
    <path d="M 12 16 C 18 13 24 15 24 34 C 18 32 12 34 12 34 Z" fill="#3B82F6" />
    <path d="M 36 16 C 30 13 24 15 24 34 C 30 32 36 34 36 34 Z" fill="#2563EB" />
    <line x1="16" y1="21" x2="21" y2="20" stroke="#BFDBFE" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="16" y1="26" x2="21" y2="25" stroke="#BFDBFE" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="27" y1="20" x2="32" y2="21" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="27" y1="25" x2="32" y2="26" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const IconKuis3D: React.FC<{ className?: string }> = ({
  className = "w-10 h-10 sm:w-11 sm:h-11",
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className}>
    <rect x="6" y="6" width="36" height="36" rx="12" fill="#FEF3C7" />
    <path d="M 26 10 L 14 26 L 24 26 L 22 38 L 34 22 L 24 22 Z" fill="#F59E0B" />
  </svg>
);

export const IconUjian3D: React.FC<{ className?: string }> = ({
  className = "w-10 h-10 sm:w-11 sm:h-11",
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className}>
    <rect x="6" y="6" width="36" height="36" rx="12" fill="#F3E8FF" />
    <circle cx="24" cy="24" r="14" fill="#A855F7" />
    <circle cx="24" cy="24" r="10" fill="#FFFFFF" />
    <circle cx="24" cy="24" r="6" fill="#F43F5E" />
    <circle cx="24" cy="24" r="2" fill="#FFFFFF" />
  </svg>
);

// ==========================================
// 9. ACHIEVEMENT BADGES ICONS
// ==========================================
export const BadgeRajinBelajar: React.FC<{ className?: string }> = ({ className = "w-9 h-9" }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className}>
    <circle cx="18" cy="16" r="12" fill="#9333EA" />
    <polygon points="12,24 8,34 16,30 18,26" fill="#7E22CE" />
    <polygon points="24,24 28,34 20,30 18,26" fill="#6B21A8" />
    <polygon points="18,10 20,14 24,14 21,17 22,21 18,18 14,21 15,17 12,14 16,14" fill="#FFFFFF" />
  </svg>
);

export const Badge100Soal: React.FC<{ className?: string }> = ({ className = "w-9 h-9" }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className}>
    <circle cx="18" cy="16" r="12" fill="#F59E0B" />
    <polygon points="12,24 8,34 16,30 18,26" fill="#D97706" />
    <polygon points="24,24 28,34 20,30 18,26" fill="#B45309" />
    <polygon points="18,10 20,14 24,14 21,17 22,21 18,18 14,21 15,17 12,14 16,14" fill="#FFFFFF" />
  </svg>
);

export const BadgeFokus: React.FC<{ className?: string }> = ({ className = "w-9 h-9" }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className}>
    <path d="M 18 4 L 30 9 V 18 C 30 25 24 30 18 33 C 12 30 6 25 6 18 V 9 Z" fill="#10B981" />
    <path d="M 12 18 L 16 22 L 24 14" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const BadgeTopPerformer: React.FC<{ className?: string }> = ({ className = "w-9 h-9" }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className}>
    <path d="M 10 10 H 26 V 20 C 26 24 22 27 18 27 C 14 27 10 24 10 20 Z" fill="#3B82F6" />
    <path d="M 10 13 C 6 13 6 18 10 20" stroke="#3B82F6" strokeWidth="2" fill="none" />
    <path d="M 26 13 C 30 13 30 18 26 20" stroke="#3B82F6" strokeWidth="2" fill="none" />
    <rect x="15" y="27" width="6" height="4" fill="#2563EB" />
    <rect x="12" y="31" width="12" height="3" rx="1" fill="#1D4ED8" />
  </svg>
);

// ==========================================
// 10. 3D STUDENT GIRL AVATAR (FOR HEADER & PROFILES)
// ==========================================
export const StudentGirl3DAvatar: React.FC<{ className?: string }> = ({
  className = "w-10 h-10",
}) => (
  <svg viewBox="0 0 100 100" fill="none" className={`${className} select-none pointer-events-none rounded-full`}>
    <defs>
      <linearGradient id="avatarBg" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
        <stop stopColor="#93C5FD" />
        <stop offset="1" stopColor="#3B82F6" />
      </linearGradient>
      <linearGradient id="avatarSkin" x1="30" y1="20" x2="70" y2="80" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFE4C7" />
        <stop offset="1" stopColor="#F5B272" />
      </linearGradient>
      <linearGradient id="avatarHair" x1="20" y1="10" x2="80" y2="60" gradientUnits="userSpaceOnUse">
        <stop stopColor="#45230D" />
        <stop offset="1" stopColor="#1C0C04" />
      </linearGradient>
      <linearGradient id="avatarUniform" x1="30" y1="70" x2="70" y2="100" gradientUnits="userSpaceOnUse">
        <stop stopColor="#1E40AF" />
        <stop offset="1" stopColor="#172554" />
      </linearGradient>
    </defs>
    {/* Circle Base */}
    <circle cx="50" cy="50" r="50" fill="url(#avatarBg)" />
    
    {/* Uniform / Shoulders */}
    <path d="M 20 100 C 20 80 34 72 50 72 C 66 72 80 80 80 100 Z" fill="url(#avatarUniform)" />
    {/* White Collar */}
    <polygon points="44,72 50,84 56,72" fill="#FFFFFF" />
    <polygon points="48,72 50,78 52,72" fill="#3B82F6" />

    {/* Neck */}
    <rect x="44" y="62" width="12" height="14" rx="2" fill="url(#avatarSkin)" />

    {/* Face */}
    <ellipse cx="50" cy="46" rx="22" ry="24" fill="url(#avatarSkin)" />

    {/* Ears */}
    <circle cx="28" cy="48" r="5" fill="url(#avatarSkin)" />
    <circle cx="72" cy="48" r="5" fill="url(#avatarSkin)" />

    {/* Hair Bob */}
    <path
      d="M 27 44 C 27 22 36 15 50 15 C 64 15 73 22 73 44 C 73 52 71 58 69 60 C 65 46 59 42 54 42 C 50 42 46 44 41 41 C 35 37 30 46 27 44 Z"
      fill="url(#avatarHair)"
    />

    {/* Sparkling Eyes */}
    <ellipse cx="42" cy="46" rx="4" ry="5.5" fill="#1C0C04" />
    <circle cx="41" cy="44" r="1.8" fill="#FFFFFF" />
    <ellipse cx="58" cy="46" rx="4" ry="5.5" fill="#1C0C04" />
    <circle cx="57" cy="44" r="1.8" fill="#FFFFFF" />

    {/* Cheerful Eyebrows */}
    <path d="M 38 39 Q 42 36 46 39" stroke="#372618" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M 54 39 Q 58 36 62 39" stroke="#372618" strokeWidth="1.8" strokeLinecap="round" />

    {/* Cheeks */}
    <ellipse cx="36" cy="52" rx="4" ry="2.5" fill="#FB7185" opacity="0.5" />
    <ellipse cx="64" cy="52" rx="4" ry="2.5" fill="#FB7185" opacity="0.5" />

    {/* Smile */}
    <path d="M 46 54 Q 50 60 54 54" stroke="#9F1239" strokeWidth="2" strokeLinecap="round" fill="#E11D48" />
  </svg>
);

// ==========================================
// 11. 3D READING & LETTERS (MEMBACA)
// ==========================================
export const ReadingLetterIllustration: React.FC<{ className?: string }> = ({
  className = "w-14 h-14 sm:w-16 sm:h-16",
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} shrink-0 select-none pointer-events-none drop-shadow-md`}
  >
    <defs>
      <linearGradient id="readGrad" x1="10" y1="10" x2="70" y2="70" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F59E0B" />
        <stop offset="1" stopColor="#D97706" />
      </linearGradient>
      <linearGradient id="blockB" x1="20" y1="30" x2="60" y2="70" gradientUnits="userSpaceOnUse">
        <stop stopColor="#3B82F6" />
        <stop offset="1" stopColor="#1D4ED8" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="32" fill="#FEF3C7" opacity="0.6" />
    
    {/* Block A (Yellow/Amber) */}
    <rect x="14" y="24" width="28" height="28" rx="8" fill="url(#readGrad)" />
    <text x="22" y="44" fill="#FFFFFF" fontSize="18" fontWeight="900" fontFamily="sans-serif">A</text>
    
    {/* Block B (Blue) */}
    <rect x="36" y="16" width="30" height="30" rx="8" fill="url(#blockB)" />
    <text x="44" y="38" fill="#FFFFFF" fontSize="19" fontWeight="900" fontFamily="sans-serif">B</text>

    {/* Sparkle */}
    <polygon points="68,14 70,18 74,20 70,22 68,26 66,22 62,20 66,18" fill="#F59E0B" />
    
    {/* Mini Open Book at Bottom */}
    <path d="M 22 56 Q 40 50 40 68 Q 40 50 58 56 L 58 64 Q 40 58 40 74 Q 40 58 22 64 Z" fill="#10B981" />
  </svg>
);

// ==========================================
// 12. 3D WORLD & NATURE (PENGETAHUAN)
// ==========================================
export const WorldKnowledgeIllustration: React.FC<{ className?: string }> = ({
  className = "w-14 h-14 sm:w-16 sm:h-16",
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} shrink-0 select-none pointer-events-none drop-shadow-md`}
  >
    <defs>
      <linearGradient id="globeGrad" x1="15" y1="15" x2="65" y2="65" gradientUnits="userSpaceOnUse">
        <stop stopColor="#06B6D4" />
        <stop offset="1" stopColor="#0284C7" />
      </linearGradient>
      <linearGradient id="landGrad" x1="20" y1="20" x2="60" y2="60" gradientUnits="userSpaceOnUse">
        <stop stopColor="#34D399" />
        <stop offset="1" stopColor="#059669" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="32" fill="#E0F2FE" opacity="0.6" />
    
    {/* Globe Base */}
    <circle cx="40" cy="38" r="22" fill="url(#globeGrad)" />
    
    {/* Continents */}
    <path d="M 28 32 C 32 26 40 28 42 34 C 44 40 38 46 32 44 C 26 42 24 38 28 32 Z" fill="url(#landGrad)" />
    <path d="M 46 26 C 52 28 56 34 52 38 C 48 42 44 38 46 26 Z" fill="url(#landGrad)" />
    <path d="M 38 48 C 44 48 48 54 44 58 C 40 60 34 54 38 48 Z" fill="url(#landGrad)" />

    {/* Stand */}
    <path d="M 24 58 Q 40 66 56 58" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" fill="none" />
    <line x1="40" y1="62" x2="40" y2="70" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
    <ellipse cx="40" cy="70" rx="14" ry="4" fill="#B45309" />
  </svg>
);

// ==========================================
// 13. 3D PALETTE & PAINT (KREATIVITAS)
// ==========================================
export const CreativityArtIllustration: React.FC<{ className?: string }> = ({
  className = "w-14 h-14 sm:w-16 sm:h-16",
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} shrink-0 select-none pointer-events-none drop-shadow-md`}
  >
    <defs>
      <linearGradient id="paletteGrad" x1="15" y1="15" x2="65" y2="65" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE047" />
        <stop offset="0.5" stopColor="#FBBF24" />
        <stop offset="1" stopColor="#F59E0B" />
      </linearGradient>
      <linearGradient id="brushGrad" x1="40" y1="10" x2="70" y2="40" gradientUnits="userSpaceOnUse">
        <stop stopColor="#EC4899" />
        <stop offset="1" stopColor="#BE185D" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="32" fill="#FDF2F8" opacity="0.6" />
    
    {/* Wooden Artist Palette */}
    <path
      d="M 20 40 C 14 28 26 16 42 16 C 60 16 68 28 66 44 C 64 58 48 64 36 62 C 28 60 32 50 26 48 C 22 46 16 46 20 40 Z"
      fill="url(#paletteGrad)"
    />
    
    {/* Thumb hole */}
    <circle cx="32" cy="50" r="4" fill="#FFFFFF" />

    {/* Paint blobs */}
    <circle cx="32" cy="26" r="4" fill="#EF4444" />
    <circle cx="44" cy="24" r="4" fill="#3B82F6" />
    <circle cx="56" cy="30" r="4" fill="#10B981" />
    <circle cx="58" cy="44" r="4" fill="#8B5CF6" />

    {/* Paint Brush */}
    <g transform="translate(18, 12) rotate(35)">
      <rect x="30" y="0" width="6" height="32" rx="2" fill="#92400E" />
      <rect x="29" y="30" width="8" height="6" rx="1" fill="#CBD5E1" />
      <path d="M 29 36 C 29 42 37 42 37 36 Z" fill="url(#brushGrad)" />
    </g>
  </svg>
);

// ==========================================
// 14. 3D LOGIC PUZZLE (PUZZLE)
// ==========================================
export const LogicPuzzleIllustration: React.FC<{ className?: string }> = ({
  className = "w-14 h-14 sm:w-16 sm:h-16",
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} shrink-0 select-none pointer-events-none drop-shadow-md`}
  >
    <defs>
      <linearGradient id="puzPurple" x1="15" y1="15" x2="45" y2="45" gradientUnits="userSpaceOnUse">
        <stop stopColor="#A855F7" />
        <stop offset="1" stopColor="#7E22CE" />
      </linearGradient>
      <linearGradient id="puzCyan" x1="35" y1="35" x2="65" y2="65" gradientUnits="userSpaceOnUse">
        <stop stopColor="#06B6D4" />
        <stop offset="1" stopColor="#0891B2" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="32" fill="#FAF5FF" opacity="0.6" />
    
    {/* Interlocking Puzzle Piece 1 (Purple) */}
    <path
      d="M 18 18 H 36 C 36 22 40 24 40 28 C 40 32 36 34 36 38 H 18 V 18 Z"
      fill="url(#puzPurple)"
    />
    
    {/* Interlocking Puzzle Piece 2 (Cyan) */}
    <path
      d="M 38 28 C 38 24 42 22 42 18 H 60 V 38 H 52 C 48 38 46 42 42 42 C 38 42 38 38 38 38 Z"
      fill="url(#puzCyan)"
    />

    {/* Interlocking Puzzle Piece 3 (Amber/Orange) */}
    <path
      d="M 18 40 H 36 V 58 H 18 Z"
      fill="#F59E0B"
    />

    {/* Interlocking Puzzle Piece 4 (Emerald) */}
    <path
      d="M 38 40 H 60 V 58 H 38 Z"
      fill="#10B981"
    />

    {/* Sparkle Brain / Bulb */}
    <circle cx="39" cy="39" r="6" fill="#FDE047" />
    <circle cx="39" cy="39" r="3" fill="#FFFFFF" />
  </svg>
);

// ==========================================
// 15. 3D TARGET / CHALLENGE (TANTANGAN)
// ==========================================
export const ChallengeTargetIllustration: React.FC<{ className?: string }> = ({
  className = "w-14 h-14 sm:w-16 sm:h-16",
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} shrink-0 select-none pointer-events-none drop-shadow-md`}
  >
    <defs>
      <linearGradient id="targetRed" x1="15" y1="15" x2="65" y2="65" gradientUnits="userSpaceOnUse">
        <stop stopColor="#EF4444" />
        <stop offset="1" stopColor="#DC2626" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="32" fill="#FEE2E2" opacity="0.6" />
    
    {/* Outer Ring */}
    <circle cx="40" cy="40" r="26" fill="url(#targetRed)" />
    {/* White Ring */}
    <circle cx="40" cy="40" r="19" fill="#FFFFFF" />
    {/* Inner Red Ring */}
    <circle cx="40" cy="40" r="12" fill="url(#targetRed)" />
    {/* Bullseye Gold */}
    <circle cx="40" cy="40" r="6" fill="#F59E0B" />

    {/* Golden Arrow in Center */}
    <path d="M 40 40 L 62 18" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
    <polygon points="62,18 56,18 62,24" fill="#F59E0B" />
    <polygon points="62,18 64,12 58,14" fill="#D97706" />
  </svg>
);


