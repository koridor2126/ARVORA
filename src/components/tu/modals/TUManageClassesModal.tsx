import React, { useState } from "react";
import { useApp } from "../../../context/AppContext";
import { X, School, Plus, Trash2, Users, CheckCircle } from "lucide-react";
import { EcosystemClass } from "../../../types";

interface TUManageClassesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TUManageClassesModal: React.FC<TUManageClassesModalProps> = ({ isOpen, onClose }) => {
  const { school, classes, addClass, deleteClass, staffMembers, students, addAuditLog, currentUser, showToast } = useApp();

  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newClassName, setNewClassName] = useState("");
  const [newGrade, setNewGrade] = useState("Kelas 8");
  const [newHomeroom, setNewHomeroom] = useState("");
  const [academicYear, setAcademicYear] = useState(school.academic_year || "2026/2027 Ganjil");

  if (!isOpen) return null;

  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName.trim()) {
      showToast("Nama kelas/rombel wajib diisi.");
      return;
    }

    const matchedTeacher = staffMembers.find((s) => s.full_name === newHomeroom);

    const newCls: Omit<EcosystemClass, "id" | "created_at" | "updated_at"> = {
      school_id: school.id,
      name: newClassName.trim(),
      grade: newGrade,
      education_level: "smp",
      academic_year: academicYear,
      homeroom_teacher: newHomeroom.trim() || undefined,
      homeroom_teacher_name: newHomeroom.trim() || undefined,
      homeroom_teacher_id: matchedTeacher?.id || undefined,
      student_count: 0,
      class_progress: 0,
      active_students_today: 0,
      active_tasks_count: 0,
      active_quizzes_count: 0,
      average_class_score: 0,
    };

    addClass(newCls);

    addAuditLog({
      actor_name: currentUser.full_name || "Staf Tata Usaha",
      actor_role: "Staf TU",
      action: `Tambah Rombel Kelas Baru: ${newClassName.trim()}`,
      target: `Manajemen Rombel ${school.name}`,
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });

    setIsAddingNew(false);
    setNewClassName("");
    setNewHomeroom("");
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus rombel ${name}?`)) {
      deleteClass(id);
      addAuditLog({
        actor_name: currentUser.full_name || "Staf Tata Usaha",
        actor_role: "Staf TU",
        action: `Hapus Rombel Kelas: ${name}`,
        target: `Manajemen Rombel ${school.name}`,
        ip_address: "127.0.0.1",
        status: "WARNING",
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-2xl rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[#E7EAF0] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-[#1557D6] flex items-center justify-center shrink-0 border border-indigo-100">
              <School className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#172033]">Kelola Rombongan Belajar (Kelas)</h3>
              <p className="text-xs text-[#667085]">Daftar rombel aktif & penetapan wali kelas {school.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#667085] hover:text-[#172033] hover:bg-[#F7F9FC] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
          {/* Action Bar */}
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold text-[#172033]">
              Total {classes.length} Rombel Terdaftar
            </div>
            {!isAddingNew && (
              <button
                onClick={() => setIsAddingNew(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Rombel</span>
              </button>
            )}
          </div>

          {/* New Class Inline Form */}
          {isAddingNew && (
            <form onSubmit={handleCreateClass} className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] space-y-3">
              <div className="text-xs font-bold text-[#172033] flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5 text-[#1557D6]" />
                <span>Buat Rombongan Belajar Baru</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-[#172033] mb-1">Nama Rombel</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Kelas 8-C"
                    value={newClassName}
                    onChange={(e) => setNewClassName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E7EAF0] text-xs bg-white focus:outline-none focus:border-[#1557D6]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#172033] mb-1">Tingkat / Jenjang</label>
                  <select
                    value={newGrade}
                    onChange={(e) => setNewGrade(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E7EAF0] text-xs bg-white focus:outline-none focus:border-[#1557D6]"
                  >
                    <option value="Kelas 7">Kelas 7 (Fase D)</option>
                    <option value="Kelas 8">Kelas 8 (Fase D)</option>
                    <option value="Kelas 9">Kelas 9 (Fase D)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#172033] mb-1">Wali Kelas</label>
                  <select
                    value={newHomeroom}
                    onChange={(e) => setNewHomeroom(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E7EAF0] text-xs bg-white focus:outline-none focus:border-[#1557D6]"
                  >
                    <option value="">-- Pilih Wali Kelas --</option>
                    {staffMembers.map((s) => (
                      <option key={s.id} value={s.full_name}>
                        {s.full_name} ({s.nip || "Pendidik"})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsAddingNew(false)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold text-[#667085] hover:bg-white"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
                >
                  Simpan Rombel
                </button>
              </div>
            </form>
          )}

          {/* Classes Table */}
          {classes.length > 0 ? (
            <div className="divide-y divide-[#E7EAF0] border border-[#E7EAF0] rounded-2xl overflow-hidden">
              {classes.map((cls) => {
                const studentCount = students.filter((s) => s.class_id === cls.id || s.class_name === cls.name).length;
                return (
                  <div
                    key={cls.id}
                    className="p-3.5 flex items-center justify-between hover:bg-[#F7F9FC] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1557D6] flex items-center justify-center font-bold text-xs shrink-0 border border-blue-100">
                        {cls.name.replace(/[^a-zA-Z0-9]/g, "").slice(0, 3)}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#172033] flex items-center gap-2">
                          <span>{cls.name}</span>
                          <span className="text-[10px] font-semibold text-[#667085] bg-[#F7F9FC] px-2 py-0.5 rounded-md border border-[#E7EAF0]">
                            {cls.grade}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#667085] mt-0.5">
                          Wali Kelas: <strong className="text-[#172033]">{cls.homeroom_teacher || cls.homeroom_teacher_name || "Belum Ditentukan"}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right hidden sm:block">
                        <div className="text-xs font-bold text-[#172033] flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-[#1557D6]" />
                          <span>{studentCount} Siswa</span>
                        </div>
                        <div className="text-[10px] text-[#667085]">Kapasitas: 32</div>
                      </div>

                      <button
                        onClick={() => handleDelete(cls.id, cls.name)}
                        className="p-1.5 rounded-lg text-[#667085] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Hapus Rombel"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-10 text-center text-xs text-[#667085] space-y-2 border border-dashed border-[#E7EAF0] rounded-2xl">
              <School className="w-8 h-8 text-[#667085]/40 mx-auto" />
              <p>Belum ada rombongan belajar yang terdaftar.</p>
              <button
                onClick={() => setIsAddingNew(true)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#1557D6] text-white text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
                Tambah Rombel Sekarang
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#E7EAF0] flex justify-end bg-[#F7F9FC]">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#172033] text-white text-xs font-bold hover:bg-[#172033]/90 transition-colors cursor-pointer"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
};
