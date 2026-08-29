import React, { useState, useEffect } from "react";
import { X, FileText, Plus } from "lucide-react";
import { EcosystemClass, Assignment } from "../../types";

interface TeacherCreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  assignedClasses: EcosystemClass[];
  teacherSubject: string;
  defaultClassId?: string;
  onCreateAssignment: (task: Partial<Assignment>) => void;
  showToast: (msg: string) => void;
}

export const TeacherCreateTaskModal: React.FC<TeacherCreateTaskModalProps> = ({
  isOpen,
  onClose,
  assignedClasses,
  teacherSubject,
  defaultClassId,
  onCreateAssignment,
  showToast,
}) => {
  const [selectedClassId, setSelectedClassId] = useState(
    defaultClassId || (assignedClasses.length > 0 ? assignedClasses[0].id : "")
  );
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState(teacherSubject || "Matematika");
  const [deadline, setDeadline] = useState(
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  );
  const [description, setDescription] = useState("");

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
    if (!title.trim()) return;

    const targetClass = assignedClasses.find((c) => c.id === selectedClassId);

    onCreateAssignment({
      title: title.trim(),
      class_id: selectedClassId,
      class_name: targetClass ? targetClass.name : "Kelas",
      subject: subject || (targetClass ? targetClass.subject : "Matematika"),
      deadline,
      description: description.trim(),
      status: "Aktif",
      submitted_count: 0,
      total_students: targetClass ? targetClass.student_count : 0,
    });

    setTitle("");
    setDescription("");
    onClose();
    showToast(`Tugas "${title}" berhasil diterbitkan.`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in select-none">
      <div className="bg-white w-full max-w-lg rounded-3xl border border-[#E7EAF0] shadow-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[#E7EAF0] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-[#172033]">
              Buat Tugas Pembelajaran Baru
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
            <label className="font-bold text-[#172033]">Judul Tugas / Asesmen</label>
            <input
              type="text"
              required
              placeholder="Contoh: Latihan Pola Bilangan & Barisan Aritmatika"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-blue-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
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
            <label className="font-bold text-[#172033]">Batas Waktu Pengumpulan (Deadline)</label>
            <input
              type="date"
              required
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-blue-600"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#172033]">Petunjuk & Instruksi Pengerjaan</label>
            <textarea
              rows={4}
              placeholder="Jelaskan langkah pengerjaan tugas, buku rujukan, atau format pengerjaan..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-blue-600 resize-none"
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
              Terbitkan Tugas
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
