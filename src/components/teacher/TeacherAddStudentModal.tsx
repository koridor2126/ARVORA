import React, { useState, useEffect } from "react";
import { X, UserPlus, Users } from "lucide-react";
import { EcosystemClass, ClassStudent } from "../../types";

interface TeacherAddStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  assignedClasses: EcosystemClass[];
  defaultClassId?: string;
  onAddStudent: (student: Partial<ClassStudent>) => void;
  showToast: (msg: string) => void;
}

export const TeacherAddStudentModal: React.FC<TeacherAddStudentModalProps> = ({
  isOpen,
  onClose,
  assignedClasses,
  defaultClassId,
  onAddStudent,
  showToast,
}) => {
  const [selectedClassId, setSelectedClassId] = useState(
    defaultClassId || (assignedClasses.length > 0 ? assignedClasses[0].id : "")
  );
  const [fullName, setFullName] = useState("");
  const [nisn, setNisn] = useState("");
  const [pairingCode, setPairingCode] = useState(
    `ARV-${Math.floor(1000 + Math.random() * 9000)}`
  );

  useEffect(() => {
    if (defaultClassId) {
      setSelectedClassId(defaultClassId);
    } else if (assignedClasses.length > 0 && !selectedClassId) {
      setSelectedClassId(assignedClasses[0].id);
    }
  }, [defaultClassId, assignedClasses]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    const targetClass = assignedClasses.find((c) => c.id === selectedClassId);

    onAddStudent({
      full_name: fullName.trim(),
      nisn: nisn.trim() || `00${Math.floor(10000000 + Math.random() * 90000000)}`,
      class_id: selectedClassId,
      class_name: targetClass ? targetClass.name : "Kelas",
      pairing_code: pairingCode,
      overall_progress: 0,
      average_score: 0,
      tasks_completed_count: 0,
      quizzes_completed_count: 0,
      study_status: "Aktif",
    });

    setFullName("");
    setNisn("");
    onClose();
    showToast(`Siswa "${fullName}" berhasil didaftarkan ke rombel.`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in select-none">
      <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[#E7EAF0] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <UserPlus className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-[#172033]">
              Daftarkan Siswa ke Rombel
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F7F9FC] flex items-center justify-center text-[#667085] hover:text-[#172033]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-bold text-[#172033]">Nama Lengkap Siswa</label>
            <input
              type="text"
              required
              placeholder="Contoh: Ahmad Rizky Pratama"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-blue-600"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#172033]">Nomor Induk Siswa Nasional (NISN)</label>
            <input
              type="text"
              placeholder="Contoh: 0081234567"
              value={nisn}
              onChange={(e) => setNisn(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] font-mono focus:outline-none focus:border-blue-600"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#172033]">Target Rombel Kelas</label>
            <select
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-blue-600"
            >
              {assignedClasses.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  Rombel {cls.name}
                </option>
              ))}
            </select>
          </div>

          <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 flex items-center justify-between">
            <span className="text-[11px] text-[#667085]">Kode Pairing Orang Tua:</span>
            <span className="font-mono font-bold text-blue-700">{pairingCode}</span>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-[#E7EAF0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#F7F9FC] text-[#667085] font-bold text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs"
            >
              Daftarkan Siswa
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
