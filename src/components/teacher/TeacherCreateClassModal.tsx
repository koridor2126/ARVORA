import React, { useState } from "react";
import { X, Layers, Plus } from "lucide-react";
import { EcosystemClass } from "../../types";

interface TeacherCreateClassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateClass: (cls: Partial<EcosystemClass>) => void;
  teacherSubject: string;
  showToast: (msg: string) => void;
}

export const TeacherCreateClassModal: React.FC<TeacherCreateClassModalProps> = ({
  isOpen,
  onClose,
  onCreateClass,
  teacherSubject,
  showToast,
}) => {
  const [className, setClassName] = useState("");
  const [grade, setGrade] = useState("Kelas 8");
  const [subject, setSubject] = useState(teacherSubject || "Matematika");
  const [academicYear, setAcademicYear] = useState("2026/2027 Ganjil");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!className.trim()) return;

    onCreateClass({
      name: className.trim(),
      grade,
      subject,
      academic_year: academicYear,
      student_count: 0,
      class_progress: 0,
      average_score: 0,
    });

    setClassName("");
    onClose();
    showToast(`Rombel ${className} berhasil didaftarkan.`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in select-none">
      <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[#E7EAF0] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-[#172033]">
              Daftarkan Rombel Kelas Baru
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
            <label className="font-bold text-[#172033]">Nama Rombel / Kelas</label>
            <input
              type="text"
              required
              placeholder="Contoh: VIII-A, IX-B, 3-C..."
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-blue-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-bold text-[#172033]">Tingkat / Jenjang</label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-blue-600"
              >
                <option value="Kelas 7">Kelas 7 (Fase D)</option>
                <option value="Kelas 8">Kelas 8 (Fase D)</option>
                <option value="Kelas 9">Kelas 9 (Fase D)</option>
                <option value="Kelas 1">Kelas 1 (Fase A)</option>
                <option value="Kelas 2">Kelas 2 (Fase A)</option>
                <option value="Kelas 3">Kelas 3 (Fase B)</option>
                <option value="Kelas 4">Kelas 4 (Fase B)</option>
                <option value="Kelas 5">Kelas 5 (Fase C)</option>
                <option value="Kelas 6">Kelas 6 (Fase C)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-[#172033]">Mata Pelajaran</label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#172033]">Tahun Ajaran</label>
            <input
              type="text"
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-blue-600"
            />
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
              Buat Rombel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
