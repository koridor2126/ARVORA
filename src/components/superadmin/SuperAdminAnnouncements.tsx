import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Megaphone,
  Plus,
  Trash2,
  Calendar,
  Users,
  CheckCircle2,
  X,
} from "lucide-react";

export const SuperAdminAnnouncements: React.FC = () => {
  const { announcements, createAnnouncement, showToast, currentUser } = useApp();
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [targetAudience, setTargetAudience] = useState<"all" | "siswa" | "guru" | "orang_tua">("all");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    createAnnouncement({
      author_id: currentUser.id,
      author_name: currentUser.full_name,
      title: title.trim(),
      content: content.trim(),
      target_audience: targetAudience,
    });

    setIsCreateOpen(false);
    setTitle("");
    setContent("");
    showToast("✓ Pengumuman berhasil disiarkan ke ekosistem.");
  };

  return (
    <div className="space-y-6 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
              PENGUMUMAN EKOSISTEM
            </span>
            <span className="text-xs text-slate-500 font-semibold">
              {announcements.length} Siaran Aktif
            </span>
          </div>
          <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
            Siaran Informasi & Maklumat Nasional ARVORA
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Kirim pengumuman resmi ke seluruh siswa, guru, orang tua, dan institusi sekolah.
          </p>
        </div>

        <button
          onClick={() => setIsCreateOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-2xs transition-colors shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Pengumuman Baru</span>
        </button>
      </div>

      {/* ANNOUNCEMENTS LIST */}
      <div className="space-y-3">
        {announcements.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl border border-[#E7EAF0] text-center text-slate-400 text-xs">
            <Megaphone className="w-8 h-8 mx-auto text-slate-300 mb-2" />
            <p className="font-semibold">Belum ada pengumuman ekosistem.</p>
          </div>
        ) : (
          announcements.map((a) => (
            <div
              key={a.id}
              className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-[#1557D6] uppercase">
                    Target: {a.target_audience}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    {new Date(a.created_at).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>

              <h3 className="text-sm font-bold text-slate-900">{a.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{a.content}</p>
            </div>
          ))
        )}
      </div>

      {/* CREATE MODAL */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 font-display">
                Buat Pengumuman Ekosistem
              </h3>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4 mt-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Judul Pengumuman *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Pembaruan Modul Kurikulum & Tryout Nasional"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#1557D6]"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Target Audiens *</label>
                <select
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold"
                >
                  <option value="all">Seluruh Pengguna (Semua Peran)</option>
                  <option value="siswa">Khusus Siswa</option>
                  <option value="guru">Khusus Guru</option>
                  <option value="orang_tua">Khusus Orang Tua</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Isi Pesan Pengumuman *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tulis detail pengumuman resmi..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#1557D6] text-white font-bold shadow-2xs"
                >
                  Siarkan Pengumuman
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
