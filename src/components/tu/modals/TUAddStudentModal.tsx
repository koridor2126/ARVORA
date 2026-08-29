import React, { useState } from "react";
import { useApp } from "../../../context/AppContext";
import { X, UserPlus, GraduationCap, CheckCircle } from "lucide-react";
import { ClassStudent } from "../../../types";

interface TUAddStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TUAddStudentModal: React.FC<TUAddStudentModalProps> = ({ isOpen, onClose }) => {
  const { school, classes, addStudentToClass, addAuditLog, currentUser, showToast } = useApp();

  const [fullName, setFullName] = useState("");
  const [nisn, setNisn] = useState("");
  const [selectedClassId, setSelectedClassId] = useState(classes[0]?.id || "");
  const [parentName, setParentName] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [gender, setGender] = useState<"L" | "P">("L");
  const [birthPlaceDate, setBirthPlaceDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !nisn.trim()) {
      showToast("Nama lengkap dan NISN wajib diisi.");
      return;
    }

    setIsSubmitting(true);

    const matchedClass = classes.find((c) => c.id === selectedClassId) || classes[0] || {
      id: "cls_default",
      name: "Kelas 8-A",
    };

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const pairingCode = `ARV-${matchedClass.name.replace(/[^a-zA-Z0-9]/g, "").slice(0, 4).toUpperCase()}-${randomSuffix}`;

    const newStudent: Omit<ClassStudent, "id" | "created_at" | "updated_at"> = {
      student_id: `std_${Date.now()}`,
      user_id: `usr_${Date.now()}`,
      school_id: school.id,
      full_name: fullName.trim(),
      nisn: nisn.trim(),
      class_id: matchedClass.id,
      class_name: matchedClass.name,
      pairing_code: pairingCode,
      attendance_rate: 100,
      overall_progress: 0,
      average_score: 0,
      streak_days: 0,
      xp: 100,
      study_status: "Aktif Belajar",
      last_active: "Baru terdaftar",
      parent_linked: false,
      parent_name: parentName.trim() || undefined,
      parent_phone: parentPhone.trim() || undefined,
      study_minutes_today: 0,
      tasks_completed_count: 0,
      quizzes_completed_count: 0,
      exams_completed_count: 0,
      subject_performance: [],
      strong_topics: [],
      weak_topics: [],
      teacher_notes: birthPlaceDate ? `TTL: ${birthPlaceDate} | JK: ${gender === "L" ? "Laki-laki" : "Perempuan"}` : undefined,
    };

    addStudentToClass(newStudent);

    addAuditLog({
      actor_name: currentUser.full_name || "Staf Tata Usaha",
      actor_role: "Staf TU",
      action: `Registrasi Siswa Baru: ${fullName.trim()} (${matchedClass.name})`,
      target: `Buku Induk Siswa - NISN ${nisn.trim()}`,
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });

    setIsSubmitting(false);
    onClose();
    // Reset form
    setFullName("");
    setNisn("");
    setParentName("");
    setParentPhone("");
    setBirthPlaceDate("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-[#E7EAF0] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#1557D6] flex items-center justify-center shrink-0 border border-blue-100">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#172033]">Registrasi Siswa Baru</h3>
              <p className="text-xs text-[#667085]">Pencatatan resmi ke Buku Induk Siswa {school.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#667085] hover:text-[#172033] hover:bg-[#F7F9FC] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
          <div>
            <label className="block text-xs font-bold text-[#172033] mb-1.5">
              Nama Lengkap Siswa <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Muhammad Aditya Rahman"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1.5">
                NISN (10 Digit) <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                maxLength={10}
                placeholder="0098765432"
                value={nisn}
                onChange={(e) => setNisn(e.target.value.replace(/\D/g, ""))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs font-mono bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1.5">
                Rombongan Belajar (Kelas) <span className="text-rose-500">*</span>
              </label>
              <select
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
              >
                {classes.length > 0 ? (
                  classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.grade})
                    </option>
                  ))
                ) : (
                  <option value="cls_default">Kelas 8-A (Utama)</option>
                )}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1.5">Jenis Kelamin</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setGender("L")}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    gender === "L"
                      ? "bg-[#1557D6] text-white border-[#1557D6]"
                      : "bg-[#F7F9FC] text-[#667085] border-[#E7EAF0] hover:bg-white"
                  }`}
                >
                  Laki-Laki
                </button>
                <button
                  type="button"
                  onClick={() => setGender("P")}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    gender === "P"
                      ? "bg-[#1557D6] text-white border-[#1557D6]"
                      : "bg-[#F7F9FC] text-[#667085] border-[#E7EAF0] hover:bg-white"
                  }`}
                >
                  Perempuan
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1.5">Tempat & Tanggal Lahir</label>
              <input
                type="text"
                placeholder="Jakarta, 15 Mei 2012"
                value={birthPlaceDate}
                onChange={(e) => setBirthPlaceDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-[#E7EAF0]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#667085] block mb-3">
              Informasi Orang Tua / Wali
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5">Nama Orang Tua / Wali</label>
                <input
                  type="text"
                  placeholder="Contoh: Hendra Rahman, S.T."
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5">No. Telepon / WhatsApp</label>
                <input
                  type="tel"
                  placeholder="081234567890"
                  value={parentPhone}
                  onChange={(e) => setParentPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          <div className="p-3 bg-blue-50/60 rounded-2xl border border-blue-100 flex items-start gap-2.5 text-xs text-[#1557D6]">
            <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="leading-relaxed text-[11px]">
              Sistem akan otomatis menghasilkan <strong>Kode Pairing Ortu</strong> unik untuk menghubungkan wali murid dengan laporan perkembangan siswa.
            </p>
          </div>

          {/* Modal Footer */}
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
              className="px-5 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? "Menyimpan..." : "Simpan Siswa"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
