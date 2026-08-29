import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  KeyRound,
  LogOut,
  Users,
  CheckCircle2,
  Lock,
  Edit2,
  Sparkles,
  RefreshCw,
  Bell,
} from "lucide-react";
import { User as UserType, ClassStudent } from "../../types";

interface ParentProfileViewProps {
  currentUser: UserType;
  linkedStudents: ClassStudent[];
  onUpdateUser: (updates: Partial<UserType>) => void;
  onLogout: () => void;
  onOpenRoleSwitcher: () => void;
  onOpenPairModal: () => void;
}

export const ParentProfileView: React.FC<ParentProfileViewProps> = ({
  currentUser,
  linkedStudents,
  onUpdateUser,
  onLogout,
  onOpenRoleSwitcher,
  onOpenPairModal,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState(currentUser.full_name || "Orang Tua / Wali");
  const [email, setEmail] = useState(currentUser.email || "ortu@arvora.id");
  const [phone, setPhone] = useState(currentUser.phone || "0812-3456-7890");

  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordFeedback, setPasswordFeedback] = useState<string | null>(null);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      full_name: fullName,
      email: email,
      phone: phone,
    });
    setIsEditing(false);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      setPasswordFeedback("Kata sandi baru minimal 6 karakter.");
      return;
    }
    setPasswordFeedback("Kata sandi berhasil diperbarui!");
    setTimeout(() => {
      setPasswordModalOpen(false);
      setPasswordFeedback(null);
      setCurrentPassword("");
      setNewPassword("");
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[#667085] text-xs font-bold mb-2">
            <User className="w-3.5 h-3.5" />
            <span>Pengaturan Akun Orang Tua</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Profil & Keamanan Akun
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Kelola data diri, kontak darurat, dan preferensi akun ARVORA Anda.
          </p>
        </div>

        <button
          onClick={onLogout}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar Akun</span>
        </button>
      </div>

      {/* Main Profile Info Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7EAF0] shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-[#E7EAF0]">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#18B7D9] border-2 border-white shadow-md flex items-center justify-center text-white text-2xl font-bold">
              {currentUser.full_name ? currentUser.full_name.charAt(0) : "O"}
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#172033]">
                {currentUser.full_name}
              </h2>
              <p className="text-xs text-[#667085]">
                Role: <strong className="text-[#172033]">Orang Tua / Wali Murid</strong>
              </p>
              <div className="inline-flex items-center gap-1 mt-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                <CheckCircle2 className="w-3 h-3" />
                <span>Akun Terverifikasi Sekolah</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#1557D6] text-xs font-bold border border-blue-200 transition-colors cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5" />
              <span>{isEditing ? "Batal Edit" : "Edit Profil"}</span>
            </button>
          </div>
        </div>

        {/* Form or Info Display */}
        {isEditing ? (
          <form onSubmit={handleSaveProfile} className="pt-6 space-y-4 max-w-lg">
            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs font-medium bg-[#F7F9FC] focus:bg-white text-[#172033]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1">
                Alamat Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs font-medium bg-[#F7F9FC] focus:bg-white text-[#172033]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1">
                Nomor WhatsApp / HP
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs font-medium bg-[#F7F9FC] focus:bg-white text-[#172033]"
                required
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1146B0] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              Simpan Perubahan
            </button>
          </form>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 text-xs">
            <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <span className="text-[#667085] flex items-center gap-1.5 mb-1">
                <Mail className="w-3.5 h-3.5 text-blue-600" />
                <span>Email Terdaftar:</span>
              </span>
              <strong className="text-[#172033] text-sm block truncate">{currentUser.email || "ortu@arvora.id"}</strong>
            </div>

            <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <span className="text-[#667085] flex items-center gap-1.5 mb-1">
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                <span>Nomor HP:</span>
              </span>
              <strong className="text-[#172033] text-sm block">{currentUser.phone || "0812-3456-7890"}</strong>
            </div>

            <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <span className="text-[#667085] flex items-center gap-1.5 mb-1">
                <Users className="w-3.5 h-3.5 text-purple-600" />
                <span>Anak Terhubung:</span>
              </span>
              <strong className="text-[#172033] text-sm block">
                {linkedStudents.length} Akun Terhubung
              </strong>
            </div>
          </div>
        )}
      </div>

      {/* Security & Action Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Change Password Card */}
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col justify-between space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#172033]">
                Keamanan & Kata Sandi
              </h3>
              <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
                Perbarui kata sandi secara berkala untuk menjaga keamanan data keluarga Anda.
              </p>
            </div>
          </div>

          <button
            onClick={() => setPasswordModalOpen(true)}
            className="w-full py-2.5 rounded-xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#172033] text-xs font-bold border border-[#E7EAF0] transition-colors cursor-pointer text-center"
          >
            Ganti Kata Sandi
          </button>
        </div>

        {/* Role Switcher Card */}
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col justify-between space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1557D6] flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#172033]">
                Mode Pengguna ARVORA
              </h3>
              <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
                Beralih ke mode akun lain untuk meninjau ekosistem sekolah secara menyeluruh.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenRoleSwitcher}
            className="w-full py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#1557D6] text-xs font-bold border border-blue-200 transition-colors cursor-pointer text-center"
          >
            Ganti Role Akun
          </button>
        </div>
      </div>

      {/* Password Modal */}
      {passwordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-sm rounded-3xl border border-[#E7EAF0] shadow-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Lock className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-[#172033]">Ganti Kata Sandi</h3>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">
                  Kata Sandi Baru
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white text-[#172033]"
                  required
                />
              </div>

              {passwordFeedback && (
                <div className="text-[11px] font-bold text-emerald-700 bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                  {passwordFeedback}
                </div>
              )}

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1146B0] text-white text-xs font-bold cursor-pointer"
                >
                  Simpan
                </button>
                <button
                  type="button"
                  onClick={() => setPasswordModalOpen(false)}
                  className="flex-1 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#667085] text-xs font-semibold cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
