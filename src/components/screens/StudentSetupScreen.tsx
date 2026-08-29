import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { EDUCATION_LEVELS } from "../../constants/brand";
import { EducationLevel } from "../../types";
import { ArvoraLogo } from "../common/ArvoraLogo";
import {
  GraduationCap,
  School as SchoolIcon,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Target,
  Sparkles,
} from "lucide-react";

interface StudentSetupScreenProps {
  onComplete?: () => void;
}

export const StudentSetupScreen: React.FC<StudentSetupScreenProps> = ({
  onComplete,
}) => {
  const { currentUser, setEducationLevel, updateStudentProfile, setCurrentScreen, showToast } = useApp();

  const [selectedLevel, setSelectedLevel] = useState<EducationLevel>("smp");
  const [selectedGrade, setSelectedGrade] = useState<string>("Kelas 8");
  const [schoolName, setSchoolName] = useState<string>("SMP Negeri 1 Nusantara");
  const [targetMinutes, setTargetMinutes] = useState<number>(60);

  // Active level config
  const activeLevelConfig = EDUCATION_LEVELS.find((l) => l.id === selectedLevel)!;

  const handleLevelChange = (level: EducationLevel) => {
    setSelectedLevel(level);
    const config = EDUCATION_LEVELS.find((l) => l.id === level)!;
    // Default to middle grade of that level
    setSelectedGrade(config.grades[Math.floor(config.grades.length / 2)] || config.grades[0]);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setEducationLevel(selectedLevel, selectedGrade);
    updateStudentProfile({
      school_name: schoolName,
      study_target_minutes: targetMinutes,
    });
    showToast(`Profil belajar ${selectedLevel.toUpperCase()} berhasil disiapkan!`);
    if (typeof onComplete === "function") {
      onComplete();
    } else {
      setCurrentScreen("main");
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] py-8 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="flex justify-center mb-4">
          <ArvoraLogo size="md" showSubtitle={true} />
        </div>

        <div className="bg-white py-6 px-6 shadow-sm border border-[#E7EAF0] rounded-2xl sm:px-8">
          {/* Header */}
          <div className="flex items-center gap-3 pb-4 border-b border-[#E7EAF0]">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1557D6] flex items-center justify-center border border-blue-200 shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#172033]">
                Setup Profil Belajar Siswa
              </h2>
              <p className="text-xs text-[#667085]">
                Hai {currentUser.full_name}, sesuaikan materi dengan jenjang pendidikanmu.
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="mt-5 space-y-5">
            {/* STEP 1: PILIH JENJANG PENDIDIKAN */}
            <div>
              <label className="block text-xs font-bold text-[#172033] mb-2 flex items-center justify-between">
                <span>1. Pilih Jenjang Pendidikan</span>
                <span className="text-[10px] font-normal text-[#667085]">
                  Materi akan disaring ketat
                </span>
              </label>

              <div className="grid grid-cols-2 gap-2.5">
                {EDUCATION_LEVELS.map((lvl) => {
                  const isSelected = selectedLevel === lvl.id;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => handleLevelChange(lvl.id as EducationLevel)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        isSelected
                          ? "border-[#1557D6] bg-blue-50/70 ring-2 ring-[#1557D6]/20 shadow-xs"
                          : "border-[#E7EAF0] bg-[#F7F9FC] hover:bg-white hover:border-[#CBD5E1]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-[#172033]">
                          {lvl.shortLabel}
                        </span>
                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-[#1557D6]" />
                        )}
                      </div>
                      <p className="text-[10px] text-[#667085] leading-snug line-clamp-2">
                        {lvl.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: PILIH KELAS / TINGKAT */}
            <div>
              <label className="block text-xs font-bold text-[#172033] mb-2">
                2. Pilih Kelas / Tingkat ({activeLevelConfig.shortLabel})
              </label>
              <div className="flex flex-wrap gap-2">
                {activeLevelConfig.grades.map((grade) => {
                  const isGradeSelected = selectedGrade === grade;
                  return (
                    <button
                      key={grade}
                      type="button"
                      onClick={() => setSelectedGrade(grade)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                        isGradeSelected
                          ? "bg-[#1557D6] text-white border-[#1557D6] shadow-xs"
                          : "bg-white text-[#172033] border-[#E7EAF0] hover:bg-[#F7F9FC]"
                      }`}
                    >
                      {grade}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 3: ASAL SEKOLAH */}
            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1">
                3. Nama Sekolah / Institusi (Opsional)
              </label>
              <div className="relative rounded-xl shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#667085]">
                  <SchoolIcon className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  placeholder="Contoh: SMPN 1 Jakarta / SD Teladan"
                  className="block w-full pl-9 pr-3 py-2.5 text-xs text-[#172033] bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1557D6] focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* STEP 4: TARGET WAKTU BELAJAR HARIAN */}
            <div>
              <label className="block text-xs font-bold text-[#172033] mb-2 flex items-center justify-between">
                <span>4. Target Belajar Harian</span>
                <span className="text-xs font-bold text-[#1557D6]">
                  {targetMinutes} Menit / Hari
                </span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[30, 45, 60].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setTargetMinutes(mins)}
                    className={`py-2 rounded-xl text-xs font-semibold border text-center transition-all ${
                      targetMinutes === mins
                        ? "bg-purple-50 text-[#6C4CE8] border-purple-300 font-bold shadow-xs"
                        : "bg-white text-[#667085] border-[#E7EAF0] hover:bg-[#F7F9FC]"
                    }`}
                  >
                    ⏱️ {mins} Menit
                  </button>
                ))}
              </div>
            </div>

            {/* CONFIRMATION BUTTON */}
            <div className="pt-3">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white font-bold text-xs shadow-sm hover:shadow active:scale-[0.99] transition-all"
              >
                <span>Mulai Belajar Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
