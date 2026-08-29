import React, { useState } from "react";
import { useApp } from "../../../context/AppContext";
import { X, Megaphone, Send, Pin } from "lucide-react";
import { SchoolAnnouncement } from "../../../types";

interface TUCreateAnnouncementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TUCreateAnnouncementModal: React.FC<TUCreateAnnouncementModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { school, createAnnouncement, addAuditLog, currentUser, showToast } = useApp();

  const [title, setTitle] = useState("");
  const [targetAudience, setTargetAudience] = useState<SchoolAnnouncement["target_audience"]>("all");
  const [priority, setPriority] = useState<"normal" | "important" | "urgent">("normal");
  const [content, setContent] = useState("");
  const [isPinned, setIsPinned] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      showToast("Judul dan isi pengumuman wajib diisi.");
      return;
    }

    setIsSubmitting(true);

    const newAnnouncement: Omit<SchoolAnnouncement, "id" | "created_at" | "updated_at"> = {
      school_id: school.id,
      author_id: currentUser.id,
      author_name: currentUser.full_name || "Tata Usaha Sekolah",
      author_role: "staf_tu",
      target_audience: targetAudience,
      title: title.trim(),
      content: content.trim(),
      priority,
      badge_label: priority === "urgent" ? "Mendesak" : priority === "important" ? "Penting" : "Informasi TU",
      is_pinned: isPinned,
      published_at: "Hari ini",
    };

    createAnnouncement(newAnnouncement);

    addAuditLog({
      actor_name: currentUser.full_name || "Staf Tata Usaha",
      actor_role: "Staf TU",
      action: `Siarkan Pengumuman Resmi: ${title.trim()}`,
      target: `Papan Informasi ${school.name}`,
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });

    setIsSubmitting(false);
    onClose();

    // Reset
    setTitle("");
    setContent("");
    setIsPinned(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[#E7EAF0] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#1557D6] flex items-center justify-center shrink-0 border border-blue-100">
              <Megaphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#172033]">Terbitkan Pengumuman Resmi</h3>
              <p className="text-xs text-[#667085]">Pemberitahuan administrasi & agenda {school.name}</p>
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
              Judul Pengumuman <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Jadwal Pembagian Rapor & Pengambilan Berkas Administrasi"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1.5">
                Target Audiens
              </label>
              <select
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
              >
                <option value="all">Semua Warga Sekolah</option>
                <option value="parents">Orang Tua / Wali Murid</option>
                <option value="students">Seluruh Siswa</option>
                <option value="teachers">Pendidik & Tenaga Kependidikan</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1.5">
                Tingkat Prioritas
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
              >
                <option value="normal">Biasa (Informasi Umum)</option>
                <option value="important">Penting (Wajib Diperhatikan)</option>
                <option value="urgent">Mendesak (Segera Diproses)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#172033] mb-1.5">
              Isi Lengkap Pengumuman <span className="text-rose-500">*</span>
            </label>
            <textarea
              required
              rows={4}
              placeholder="Tuliskan isi pengumuman, tanggal pelaksanaan, serta petunjuk yang jelas..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none transition-colors"
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="pinNotice"
              checked={isPinned}
              onChange={(e) => setIsPinned(e.target.checked)}
              className="rounded border-[#E7EAF0] text-[#1557D6] focus:ring-[#1557D6] w-4 h-4"
            />
            <label htmlFor="pinNotice" className="text-xs font-semibold text-[#172033] cursor-pointer flex items-center gap-1">
              <Pin className="w-3.5 h-3.5 text-[#1557D6]" />
              Sematkan (Pin) di bagian atas Beranda
            </label>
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
              className="px-5 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSubmitting ? "Menerbitkan..." : "Terbitkan Pengumuman"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
