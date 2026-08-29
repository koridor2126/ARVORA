import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  School as SchoolIcon,
  BookOpen,
  Layers,
  Save,
  Shield,
  LogOut,
  KeyRound,
  CheckCircle2,
  GraduationCap,
} from "lucide-react";
import { User as UserType, TeacherProfile, School, EcosystemClass } from "../../types";

interface TeacherProfileViewProps {
  currentUser: UserType;
  teacherProfile: TeacherProfile;
  school: School;
  assignedClasses: EcosystemClass[];
  onUpdateTeacherProfile: (data: Partial<TeacherProfile & { full_name: string; email: string }>) => void;
  onLogout: () => void;
  showToast: (msg: string) => void;
}

export const TeacherProfileView: React.FC<TeacherProfileViewProps> = ({
  currentUser,
  teacherProfile,
  school,
  assignedClasses,
  onUpdateTeacherProfile,
  onLogout,
  showToast,
}) => {
  const [fullNameInput, setFullNameInput] = useState(currentUser.full_name || "Pendidik ARVORA");
  const [emailInput, setEmailInput] = useState(currentUser.email || "guru@arvora.id");
  const [nipInput, setNipInput] = useState(teacherProfile.nip || "198501152010011005");
  const [phoneInput, setPhoneInput] = useState(teacherProfile.phone || "081234567890");
  const [subjectInput, setSubjectInput] = useState(teacherProfile.subject || "Matematika");

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateTeacherProfile({
      full_name: fullNameInput,
      email: emailInput,
      nip: nipInput,
      phone: phoneInput,
      subject: subjectInput,
    });
    showToast("Profil pendidik berhasil diperbarui.");
  };

  return (
    <div className="space-y-6 animate-fade-in select-none max-w-4xl mx-auto">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="w-16 h-16 rounded-3xl bg-blue-600 text-white flex items-center justify-center text-2xl font-bold shrink-0 shadow-md">
          {fullNameInput.charAt(0)}
        </div>

        <div className="space-y-1 min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-blue-600 uppercase bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
              Pendidik Terverifikasi
            </span>
            <span className="text-[11px] text-[#667085] font-mono">NIP: {nipInput}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#172033] truncate">
            {fullNameInput}
          </h1>
          <p className="text-xs text-[#667085]">
            Guru Mata Pelajaran {subjectInput} • {school.name}
          </p>
        </div>

        <button
          onClick={onLogout}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs border border-rose-200 transition-colors cursor-pointer shrink-0"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar Akun</span>
        </button>
      </div>

      {/* Profile Form */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7EAF0] shadow-xs space-y-6">
        <div className="border-b border-[#E7EAF0] pb-4">
          <h2 className="text-base font-bold text-[#172033]">
            Data Pokok & Informasi Akun
          </h2>
          <p className="text-xs text-[#667085] mt-0.5">
            Perbarui data diri, kontak, dan spesialisasi mata pelajaran Anda.
          </p>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#172033]">Nama Lengkap & Gelar</label>
              <input
                type="text"
                required
                value={fullNameInput}
                onChange={(e) => setFullNameInput(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] font-medium focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#172033]">NIP / NUPTK</label>
              <input
                type="text"
                value={nipInput}
                onChange={(e) => setNipInput(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] font-mono focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#172033]">Email Resmi</label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] font-medium focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#172033]">Nomor WhatsApp / HP</label>
              <input
                type="tel"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] font-medium focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#172033]">Mata Pelajaran Utama</label>
              <input
                type="text"
                value={subjectInput}
                onChange={(e) => setSubjectInput(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] font-medium focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#172033]">Asal Sekolah / Satuan Pendidikan</label>
              <input
                type="text"
                disabled
                value={school.name}
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#667085] cursor-not-allowed"
              />
            </div>
          </div>

          {/* Assigned Classes List */}
          <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] space-y-2">
            <h3 className="text-xs font-bold text-[#172033] flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600" />
              <span>Kelas yang Ditugaskan ({assignedClasses.length})</span>
            </h3>
            <div className="flex flex-wrap gap-2 pt-1">
              {assignedClasses.length === 0 ? (
                <p className="text-[11px] text-[#667085]">Belum ada rombel kelas yang terdaftar.</p>
              ) : (
                assignedClasses.map((c) => (
                  <span
                    key={c.id}
                    className="px-3 py-1 bg-white border border-[#E7EAF0] rounded-xl text-xs font-bold text-[#172033]"
                  >
                    Rombel {c.name} ({c.grade || "Kelas 8"})
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Perubahan Profil</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
