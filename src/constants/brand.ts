/**
 * ARVORA Brand & Platform Constants
 * BY. ARVIN ERLANGGA
 */

export const APP_NAME = "ARVORA";
export const BRAND_OWNER = "BY. ARVIN ERLANGGA";
export const TAGLINE = "Learn. Grow. Achieve.";

export const BRAND_COLORS = {
  primaryBlue: "#1557D6",
  secondaryViolet: "#6C4CE8",
  accentCyan: "#18B7D9",
  background: "#F7F9FC",
  surface: "#FFFFFF",
  primaryText: "#172033",
  secondaryText: "#667085",
  border: "#E7EAF0",
};

export const ROLES_CONFIG = [
  {
    id: "siswa",
    label: "Siswa",
    description: "Belajar mandiri, akses Mentor AI, dan pantau prestasimu",
    icon: "GraduationCap",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    id: "guru",
    label: "Guru",
    description: "Kelola kelas, buat materi, tugas, dan pantau nilai siswa",
    icon: "BookOpen",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
  },
  {
    id: "orang_tua",
    label: "Orang Tua / Wali",
    description: "Pantau perkembangan akademik, aktivitas, dan nilai anak",
    icon: "Users",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: "kepala_sekolah",
    label: "Kepala Sekolah",
    description: "Pantau kinerja akademik sekolah, tren, dan manajemen institusi",
    icon: "Award",
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    id: "staf_tu",
    label: "Staf TU",
    description: "Kelola administrasi, data master, dokumen, dan kalender",
    icon: "FileText",
    badgeColor: "bg-cyan-50 text-cyan-700 border-cyan-200",
  },
  {
    id: "admin_sekolah",
    label: "Admin Sekolah",
    description: "Konfigurasi sistem sekolah, hak akses, dan manajemen kelas",
    icon: "ShieldCheck",
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  {
    id: "super_admin",
    label: "Super Admin ARVORA",
    description: "Pengawasan ekosistem nasional, langganan, dan analitik AI",
    icon: "Sliders",
    badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
  },
] as const;

export const EDUCATION_LEVELS = [
  {
    id: "paud_tk",
    label: "PAUD / TK",
    shortLabel: "PAUD/TK",
    grades: ["Kelompok Bermain (KB)", "TK A", "TK B"],
    colorTheme: "from-amber-500/10 to-orange-500/10 text-amber-600 border-amber-200",
    description: "Pendidikan Usia Dini: bermain, mengenal angka, huruf, dan motorik",
  },
  {
    id: "sd",
    label: "Sekolah Dasar (SD)",
    shortLabel: "SD",
    grades: ["Kelas 1", "Kelas 2", "Kelas 3", "Kelas 4", "Kelas 5", "Kelas 6"],
    colorTheme: "from-emerald-500/10 to-teal-500/10 text-emerald-600 border-emerald-200",
    description: "Fondasi literasi, numerasi, sains terpadu, dan karakter",
  },
  {
    id: "smp",
    label: "Sekolah Menengah Pertama (SMP)",
    shortLabel: "SMP",
    grades: ["Kelas 7", "Kelas 8", "Kelas 9"],
    colorTheme: "from-blue-500/10 to-indigo-500/10 text-blue-600 border-blue-200",
    description: "Pengembangan pemikiran kritis, aljabar, sains lanjutan, dan literasi",
  },
  {
    id: "sma",
    label: "Sekolah Menengah Atas (SMA / SMK)",
    shortLabel: "SMA",
    grades: ["Kelas 10", "Kelas 11", "Kelas 12"],
    colorTheme: "from-purple-500/10 to-violet-500/10 text-purple-600 border-purple-200",
    description: "Pendalaman sains murni, sosial, peminatan, dan persiapan SNBT/PTN",
  },
] as const;
