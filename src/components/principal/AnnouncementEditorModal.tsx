import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SchoolAnnouncement, User } from "../../types";
import { X, Megaphone, Check, Users, Pin, ShieldCheck } from "lucide-react";

interface AnnouncementEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  announcementToEdit?: SchoolAnnouncement | null;
  onSave: (ann: Omit<SchoolAnnouncement, "id" | "created_at" | "updated_at">, editId?: string) => void;
  currentUser: User;
}

export const AnnouncementEditorModal: React.FC<AnnouncementEditorModalProps> = ({
  isOpen,
  onClose,
  announcementToEdit,
  onSave,
  currentUser,
}) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [targetAudience, setTargetAudience] = useState<"semua" | "guru" | "siswa" | "orang_tua">("semua");
  const [priority, setPriority] = useState<"rendah" | "sedang" | "tinggi">("sedang");
  const [isPinned, setIsPinned] = useState(false);

  useEffect(() => {
    if (announcementToEdit) {
      setTitle(announcementToEdit.title || "");
      setContent(announcementToEdit.content || "");
      setTargetAudience(announcementToEdit.target_audience || "semua");
      setPriority(announcementToEdit.priority || "sedang");
      setIsPinned(Boolean(announcementToEdit.is_pinned));
    } else {
      setTitle("");
      setContent("");
      setTargetAudience("semua");
      setPriority("sedang");
      setIsPinned(false);
    }
  }, [announcementToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    onSave(
      {
        title: title.trim(),
        content: content.trim(),
        author_id: currentUser.id,
        author_name: currentUser.full_name,
        author_role: "Kepala Sekolah",
        target_audience: targetAudience,
        priority,
        is_pinned: isPinned,
        published_at: new Date().toISOString(),
      },
      announcementToEdit ? announcementToEdit.id : undefined
    );
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#172033]/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="bg-white w-full max-w-lg rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-[#E7EAF0] bg-gradient-to-r from-blue-50/60 via-white to-purple-50/40 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#1557D6] text-white flex items-center justify-center font-bold shadow-xs">
                <Megaphone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#172033]">
                  {announcementToEdit ? "Edit Pengumuman Sekolah" : "Buat Pengumuman Sekolah"}
                </h3>
                <p className="text-xs text-[#667085]">
                  Siarkan instruksi atau warta resmi pimpinan sekolah
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-[#667085] hover:text-[#172033] hover:bg-[#E7EAF0] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1.5">
                Judul Pengumuman <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Rapat Koordinasi Kurikulum & Evaluasi Tengah Semester"
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] bg-white text-xs text-[#172033] placeholder:text-[#667085] focus:outline-hidden focus:border-[#1557D6] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5">
                  Sasaran / Audiens <span className="text-rose-500">*</span>
                </label>
                <select
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] bg-white text-xs text-[#172033] focus:outline-hidden focus:border-[#1557D6]"
                >
                  <option value="semua">Semua Warga Sekolah</option>
                  <option value="guru">Dewan Guru & Pendidik</option>
                  <option value="siswa">Seluruh Siswa</option>
                  <option value="orang_tua">Orang Tua / Wali Murid</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5">
                  Tingkat Prioritas
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] bg-white text-xs text-[#172033] focus:outline-hidden focus:border-[#1557D6]"
                >
                  <option value="sedang">Biasa (Normal)</option>
                  <option value="tinggi">Penting / Mendesak</option>
                  <option value="rendah">Informasi Santai</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1.5">
                Isi Pengumuman / Pesan <span className="text-rose-500">*</span>
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Tuliskan detail pengumuman atau instruksi resmi di sini..."
                rows={4}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] bg-white text-xs text-[#172033] placeholder:text-[#667085] focus:outline-hidden focus:border-[#1557D6] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="pinCheckbox"
                checked={isPinned}
                onChange={(e) => setIsPinned(e.target.checked)}
                className="w-4 h-4 text-[#1557D6] rounded-sm border-[#E7EAF0] focus:ring-[#1557D6]"
              />
              <label htmlFor="pinCheckbox" className="text-xs font-semibold text-[#172033] cursor-pointer">
                Sematkan di bagian atas (Pinned Announcement)
              </label>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-[#E7EAF0] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-[#E7EAF0] text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-blue-700 shadow-xs flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>{announcementToEdit ? "Simpan Perubahan" : "Terbitkan Pengumuman"}</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
