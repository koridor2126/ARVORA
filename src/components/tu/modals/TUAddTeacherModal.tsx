import React, { useState } from "react";
import { useApp } from "../../../context/AppContext";
import { X, UserCheck, ShieldCheck } from "lucide-react";
import { SchoolStaffMember } from "../../../types";

interface TUAddTeacherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TUAddTeacherModal: React.FC<TUAddTeacherModalProps> = ({ isOpen, onClose }) => {
  const { school, addStaffMember, addAuditLog, currentUser, showToast } = useApp();

  const [fullName, setFullName] = useState("");
  const [nip, setNip] = useState("");
  const [roleTitle, setRoleTitle] = useState("Guru Mata Pelajaran");
  const [subject, setSubject] = useState("Matematika");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      showToast("Nama lengkap pendidik/staf wajib diisi.");
      return;
    }

    setIsSubmitting(true);

    const newStaff: Omit<SchoolStaffMember, "id" | "created_at" | "updated_at"> = {
      school_id: school.id,
      user_id: `usr_stf_${Date.now()}`,
      full_name: fullName.trim(),
      name: fullName.trim(),
      nip: nip.trim() || "-",
      role: roleTitle.toLowerCase().includes("guru") ? "guru" : "staf_tu",
      role_title: roleTitle,
      phone: phone.trim() || "-",
      email: email.trim() || undefined,
      subjects: subject.trim() ? [subject.trim()] : ["Umum"],
      status: "active",
    };

    addStaffMember(newStaff);

    addAuditLog({
      actor_name: currentUser.full_name || "Staf Tata Usaha",
      actor_role: "Staf TU",
      action: `Registrasi Pendidik/Staf: ${fullName.trim()} (${roleTitle})`,
      target: `Direktori Guru & Staf - NIP ${nip.trim() || "-"}`,
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });

    setIsSubmitting(false);
    onClose();

    // Reset
    setFullName("");
    setNip("");
    setPhone("");
    setEmail("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[#E7EAF0] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#172033]">Registrasi Guru & Staf</h3>
              <p className="text-xs text-[#667085]">Pencatatan Pendidik / Tenaga Kependidikan {school.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#667085] hover:text-[#172033] hover:bg-[#F7F9FC] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
          <div>
            <label className="block text-xs font-bold text-[#172033] mb-1.5">
              Nama Lengkap & Gelar <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Dra. Hj. Ratna Sari, M.Pd."
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1.5">
                NIP / NUPTK
              </label>
              <input
                type="text"
                placeholder="19820514 200801 2 008"
                value={nip}
                onChange={(e) => setNip(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs font-mono bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1.5">
                Tugas / Jabatan <span className="text-rose-500">*</span>
              </label>
              <select
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
              >
                <option value="Guru Mata Pelajaran">Guru Mata Pelajaran</option>
                <option value="Guru Wali Kelas">Guru Wali Kelas</option>
                <option value="Guru Bimbingan Konseling (BK)">Guru Bimbingan Konseling (BK)</option>
                <option value="Kepala Tata Usaha">Kepala Tata Usaha</option>
                <option value="Staf Tata Usaha">Staf Tata Usaha</option>
                <option value="Operator Dapodik">Operator Dapodik</option>
                <option value="Pustakawan Sekolah">Pustakawan Sekolah</option>
                <option value="Laboran IPA / Komputer">Laboran IPA / Komputer</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1.5">Mata Pelajaran / Keahlian</label>
              <input
                type="text"
                placeholder="Contoh: Matematika, IPA"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1.5">Nomor WhatsApp / HP</label>
              <input
                type="tel"
                placeholder="081298765432"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#172033] mb-1.5">Alamat Email Resmi / Pribadi</label>
            <input
              type="email"
              placeholder="ratnasari@guru.smp.belajar.id"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
            />
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#E7EAF0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC] transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? "Menyimpan..." : "Simpan Data Guru"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
