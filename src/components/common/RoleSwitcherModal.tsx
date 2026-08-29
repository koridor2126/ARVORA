import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../../context/AppContext";
import { ROLES_CONFIG, EDUCATION_LEVELS } from "../../constants/brand";
import { UserRole, EducationLevel } from "../../types";
import {
  X,
  GraduationCap,
  BookOpen,
  Users,
  Award,
  FileText,
  ShieldCheck,
  Sliders,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export const RoleSwitcherModal: React.FC = () => {
  const {
    isRoleSwitcherOpen,
    setIsRoleSwitcherOpen,
    currentRole,
    setRole,
    studentProfile,
    setEducationLevel,
    showToast,
  } = useApp();

  if (!isRoleSwitcherOpen) return null;

  const getRoleIcon = (roleId: string) => {
    switch (roleId) {
      case "siswa":
        return GraduationCap;
      case "guru":
        return BookOpen;
      case "orang_tua":
        return Users;
      case "kepala_sekolah":
        return Award;
      case "staf_tu":
        return FileText;
      case "admin_sekolah":
        return ShieldCheck;
      case "super_admin":
        return Sliders;
      default:
        return Users;
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/50 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          className="bg-white w-full max-w-lg rounded-2xl border border-[#E7EAF0] shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-4 border-b border-[#E7EAF0] flex items-center justify-between bg-[#F7F9FC]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#1557D6] flex items-center justify-center border border-blue-200">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#172033]">
                  Uji Coba Peran Ekosistem ARVORA
                </h3>
                <p className="text-[11px] text-[#667085]">
                  Pilih peran dan jenjang untuk meninjau dashboard & struktur data.
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsRoleSwitcherOpen(false)}
              className="p-1 rounded-lg text-[#667085] hover:bg-[#E7EAF0]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 overflow-y-auto space-y-5">
            {/* 1. ROLE SELECTOR */}
            <div>
              <label className="block text-xs font-bold text-[#172033] mb-2">
                1. Pilih Peran Pengguna (7 Role Ekosistem)
              </label>
              <div className="space-y-1.5">
                {ROLES_CONFIG.map((role) => {
                  const Icon = getRoleIcon(role.id);
                  const isSelected = currentRole === role.id;
                  return (
                    <button
                      key={role.id}
                      onClick={() => {
                        setRole(role.id as UserRole);
                        if (role.id !== "siswa") {
                          setIsRoleSwitcherOpen(false);
                        }
                      }}
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all ${
                        isSelected
                          ? "border-[#1557D6] bg-blue-50/70 ring-1 ring-[#1557D6]/30 shadow-2xs"
                          : "border-[#E7EAF0] bg-white hover:bg-[#F7F9FC]"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected
                            ? "bg-[#1557D6] text-white"
                            : "bg-[#F7F9FC] text-[#667085] border border-[#E7EAF0]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#172033]">
                            {role.label}
                          </span>
                          {isSelected && (
                            <CheckCircle2 className="w-4 h-4 text-[#1557D6]" />
                          )}
                        </div>
                        <p className="text-[10px] text-[#667085] truncate">
                          {role.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. EDUCATION LEVEL SELECTOR (Visible when Siswa is active) */}
            {currentRole === "siswa" && (
              <div className="pt-3 border-t border-[#E7EAF0]">
                <label className="block text-xs font-bold text-[#172033] mb-2 flex items-center justify-between">
                  <span>2. Uji Coba Jenjang & Kelas Siswa</span>
                  <span className="text-[10px] text-[#1557D6] font-semibold">
                    Aturan Pemisahan Konten
                  </span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {EDUCATION_LEVELS.map((lvl) => {
                    const isLvlSelected = studentProfile.education_level === lvl.id;
                    return (
                      <button
                        key={lvl.id}
                        onClick={() => {
                          const defaultGrade =
                            lvl.grades[Math.floor(lvl.grades.length / 2)] || lvl.grades[0];
                          setEducationLevel(lvl.id as EducationLevel, defaultGrade);
                          setIsRoleSwitcherOpen(false);
                        }}
                        className={`p-2.5 rounded-xl border text-left transition-all ${
                          isLvlSelected
                            ? "border-[#1557D6] bg-blue-50/70 shadow-2xs font-bold"
                            : "border-[#E7EAF0] bg-white hover:bg-[#F7F9FC]"
                        }`}
                      >
                        <div className="text-xs font-bold text-[#172033]">
                          {lvl.shortLabel}
                        </div>
                        <div className="text-[10px] text-[#667085] mt-0.5">
                          {lvl.grades.join(", ")}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-3 bg-[#F7F9FC] border-t border-[#E7EAF0] text-right">
            <button
              onClick={() => setIsRoleSwitcherOpen(false)}
              className="px-4 py-1.5 rounded-lg bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
            >
              Selesai
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
