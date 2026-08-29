import React, { useState } from "react";
import { motion } from "motion/react";
import { ArvoraLogo } from "../common/ArvoraLogo";
import { ROLES_CONFIG } from "../../constants/brand";
import { UserRole } from "../../types";
import { useApp } from "../../context/AppContext";
import {
  Mail,
  Lock,
  User,
  CheckCircle2,
  Gift,
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  BookOpen,
  Users,
  Award,
  FileText,
  Sliders,
} from "lucide-react";

interface AuthScreenProps {
  initialMode?: "login" | "register";
  onSuccess?: (isStudentSetupRequired: boolean) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  initialMode = "register",
  onSuccess,
}) => {
  const { setRole, setCurrentUser, setCurrentScreen, setIsLoggedIn, showToast } = useApp();
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [selectedRole, setSelectedRole] = useState<UserRole>("siswa");

  // Form states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSuccess = (isStudentSetupRequired: boolean) => {
    setIsLoggedIn(true);
    if (typeof onSuccess === "function") {
      onSuccess(isStudentSetupRequired);
    } else {
      if (isStudentSetupRequired) {
        setCurrentScreen("setup_student");
      } else {
        setCurrentScreen("main");
      }
    }
  };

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
        return User;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (mode === "register") {
      if (!fullName.trim()) {
        setErrorMsg("Silakan masukkan nama lengkap.");
        return;
      }
      if (!email.trim() || !email.includes("@")) {
        setErrorMsg("Silakan masukkan alamat email yang valid.");
        return;
      }
      if (password.length < 6) {
        setErrorMsg("Kata sandi minimal 6 karakter.");
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg("Konfirmasi kata sandi tidak cocok.");
        return;
      }

      setRole(selectedRole);
      setCurrentUser({
        id: `user_${Date.now()}`,
        full_name: fullName.trim(),
        email: email.trim(),
        role: selectedRole,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        status: "active",
      });

      showToast(`🎉 Pendaftaran Berhasil! Selamat datang di ARVORA.`);
      // If student, go to student setup screen, otherwise go straight to dashboard
      handleSuccess(selectedRole === "siswa");
    } else {
      // Login mode
      if (!email.trim()) {
        setErrorMsg("Silakan masukkan email Anda.");
        return;
      }
      if (!password) {
        setErrorMsg("Silakan masukkan kata sandi.");
        return;
      }

      setRole(selectedRole);
      showToast(`Berhasil masuk sebagai ${selectedRole.toUpperCase()}`);
      handleSuccess(false);
    }
  };

  const handleQuickDemoRole = (role: UserRole, demoName: string, demoEmail: string) => {
    setSelectedRole(role);
    setFullName(demoName);
    setEmail(demoEmail);
    setPassword("password123");
    setConfirmPassword("password123");
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Brand Header */}
        <div className="flex justify-center mb-4">
          <ArvoraLogo size="lg" showSubtitle={true} />
        </div>

        {/* 3-Day Trial Banner */}
        <div className="mb-4 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border border-blue-200/80 rounded-2xl p-3.5 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#1557D6] text-white flex items-center justify-center shrink-0 shadow-xs">
            <Gift className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-[#1557D6] uppercase tracking-wider">
                🎁 PREMIUM TRIAL 3 HARI
              </span>
              <span className="text-[10px] font-semibold bg-blue-100 text-blue-800 px-1.5 py-0.2 rounded-full">
                Gratis
              </span>
            </div>
            <p className="text-[11px] text-[#667085] mt-0.5">
              Akses penuh Mentor AI, bank materi lengkap, dan analitik tanpa kartu kredit.
            </p>
          </div>
        </div>

        {/* Tab Switcher: Masuk vs Daftar */}
        <div className="bg-[#E7EAF0]/70 p-1 rounded-xl flex mb-6">
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setErrorMsg(null);
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              mode === "register"
                ? "bg-white text-[#1557D6] shadow-xs"
                : "text-[#667085] hover:text-[#172033]"
            }`}
          >
            Daftar Akun Baru
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setErrorMsg(null);
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              mode === "login"
                ? "bg-white text-[#1557D6] shadow-xs"
                : "text-[#667085] hover:text-[#172033]"
            }`}
          >
            Masuk ke Akun
          </button>
        </div>

        {/* Main Form Container */}
        <div className="bg-white py-6 px-6 shadow-sm border border-[#E7EAF0] rounded-2xl sm:px-8">
          <h2 className="text-lg font-bold text-[#172033] mb-1">
            {mode === "register" ? "Buat Akun Ekosistem ARVORA" : "Masuk ke ARVORA"}
          </h2>
          <p className="text-xs text-[#667085] mb-5">
            {mode === "register"
              ? "Pilih peran Anda untuk mendapatkan pengalaman yang dipersonalisasi."
              : "Masukkan email dan kata sandi untuk melanjutkan pembelajaran."}
          </p>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* ROLE SELECTION (Section 8: Daftar sebagai Siswa, Guru, Orang Tua/Wali, Kepala Sekolah, Staf TU, Admin Sekolah) */}
            <div>
              <label className="block text-xs font-bold text-[#172033] mb-2">
                {mode === "register" ? "Daftar sebagai peran:" : "Masuk sebagai peran:"}
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                {ROLES_CONFIG.filter((r) => r.id !== "super_admin").map((role) => {
                  const Icon = getRoleIcon(role.id);
                  const isSelected = selectedRole === role.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id as UserRole)}
                      className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all ${
                        isSelected
                          ? "border-[#1557D6] bg-blue-50/60 ring-2 ring-[#1557D6]/20 shadow-xs"
                          : "border-[#E7EAF0] bg-[#F7F9FC]/60 hover:bg-white hover:border-[#CBD5E1]"
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected
                            ? "bg-[#1557D6] text-white"
                            : "bg-white text-[#667085] border border-[#E7EAF0]"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-bold text-[#172033] truncate">
                          {role.label}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* FULL NAME (Register only) */}
            {mode === "register" && (
              <div>
                <label className="block text-xs font-semibold text-[#172033] mb-1">
                  Nama Lengkap
                </label>
                <div className="relative rounded-xl shadow-xs">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#667085]">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Contoh: Aisyah Putri Rahmadani"
                    className="block w-full pl-9 pr-3 py-2.5 text-xs text-[#172033] bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1557D6] focus:border-transparent transition-all placeholder:text-[#94A3B8]"
                  />
                </div>
              </div>
            )}

            {/* EMAIL */}
            <div>
              <label className="block text-xs font-semibold text-[#172033] mb-1">
                Alamat Email
              </label>
              <div className="relative rounded-xl shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#667085]">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="block w-full pl-9 pr-3 py-2.5 text-xs text-[#172033] bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1557D6] focus:border-transparent transition-all placeholder:text-[#94A3B8]"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-xs font-semibold text-[#172033] mb-1">
                Kata Sandi
              </label>
              <div className="relative rounded-xl shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#667085]">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="block w-full pl-9 pr-3 py-2.5 text-xs text-[#172033] bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1557D6] focus:border-transparent transition-all placeholder:text-[#94A3B8]"
                />
              </div>
            </div>

            {/* CONFIRM PASSWORD (Register only) */}
            {mode === "register" && (
              <div>
                <label className="block text-xs font-semibold text-[#172033] mb-1">
                  Konfirmasi Kata Sandi
                </label>
                <div className="relative rounded-xl shadow-xs">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#667085]">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Ulangi kata sandi Anda"
                    className="block w-full pl-9 pr-3 py-2.5 text-xs text-[#172033] bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1557D6] focus:border-transparent transition-all placeholder:text-[#94A3B8]"
                  />
                </div>
              </div>
            )}

            {/* SUBMIT BUTTON */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white font-bold text-xs shadow-sm hover:shadow active:scale-[0.99] transition-all"
              >
                <span>{mode === "register" ? "Daftar & Mulai Belajar" : "Masuk Sekarang"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Quick Demo Pre-fill for Reviewer convenience */}
          <div className="mt-6 pt-5 border-t border-[#E7EAF0]">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#667085] mb-2 flex items-center justify-between">
              <span>Akun Uji Coba Cepat (1-Klik):</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => handleQuickDemoRole("siswa", "Aisyah Putri", "aisyah.smp@arvora.id")}
                className="px-2 py-1.5 rounded-lg border border-[#E7EAF0] bg-[#F7F9FC] hover:bg-blue-50 hover:border-blue-200 text-[10px] font-medium text-[#172033] transition-colors"
              >
                🎓 Siswa SMP
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoRole("guru", "Budi Santoso, S.Pd.", "budi.guru@arvora.id")}
                className="px-2 py-1.5 rounded-lg border border-[#E7EAF0] bg-[#F7F9FC] hover:bg-purple-50 hover:border-purple-200 text-[10px] font-medium text-[#172033] transition-colors"
              >
                👨‍🏫 Guru
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoRole("orang_tua", "Hendra Wijaya", "hendra.ortu@arvora.id")}
                className="px-2 py-1.5 rounded-lg border border-[#E7EAF0] bg-[#F7F9FC] hover:bg-emerald-50 hover:border-emerald-200 text-[10px] font-medium text-[#172033] transition-colors"
              >
                👨‍👩‍👧 Orang Tua
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
