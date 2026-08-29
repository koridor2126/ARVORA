import React, { useState } from "react";
import {
  Megaphone,
  Plus,
  Trash2,
  Send,
  Calendar,
  AlertCircle,
  Users,
  CheckCircle2,
  X,
} from "lucide-react";
import { SchoolAnnouncement, EcosystemClass } from "../../types";

interface TeacherAnnouncementsViewProps {
  announcements: SchoolAnnouncement[];
  assignedClasses: EcosystemClass[];
  onCreateAnnouncement: (announcement: Partial<SchoolAnnouncement>) => void;
  onDeleteAnnouncement: (announcementId: string) => void;
  showToast: (msg: string) => void;
}

export const TeacherAnnouncementsView: React.FC<TeacherAnnouncementsViewProps> = ({
  announcements,
  assignedClasses,
  onCreateAnnouncement,
  onDeleteAnnouncement,
  showToast,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [titleInput, setTitleInput] = useState("");
  const [contentInput, setContentInput] = useState("");
  const [targetClassInput, setTargetClassInput] = useState(
    assignedClasses.length > 0 ? assignedClasses[0].name : "Semua Kelas yang Diampu"
  );
  const [priorityInput, setPriorityInput] = useState<"normal" | "important" | "urgent">("normal");

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput.trim() || !contentInput.trim()) return;

    onCreateAnnouncement({
      title: titleInput,
      content: contentInput,
      target_role: "siswa_dan_orang_tua",
      author_role: "guru",
      is_pinned: priorityInput === "urgent",
      created_at: new Date().toISOString(),
    });

    setTitleInput("");
    setContentInput("");
    setIsModalOpen(false);
    showToast("Pengumuman kelas berhasil dipublikasikan.");
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold mb-2">
            <Megaphone className="w-3.5 h-3.5" />
            <span>Papan Informasi Kelas</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Pengumuman & Edaran Kelas
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Sampaikan info jadwal ulangan, persiapan alat belajar, dan kegiatan kelas kepada siswa dan orang tua.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Pengumuman Baru</span>
        </button>
      </div>

      {/* Announcements list / Empty state */}
      {announcements.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-[#E7EAF0] text-center max-w-md mx-auto space-y-3">
          <div className="w-14 h-14 rounded-3xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
            <Megaphone className="w-7 h-7" />
          </div>
          <h3 className="text-sm font-bold text-[#172033]">
            Belum ada pengumuman kelas.
          </h3>
          <p className="text-xs text-[#667085]">
            Buat edaran pertama untuk menginformasikan agenda kelas atau materi penting.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {announcements.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-5 border border-[#E7EAF0] shadow-xs hover:border-blue-300 transition-all space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-blue-600 uppercase bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                      Info Kelas
                    </span>
                    <span className="text-[10px] text-[#667085]">
                      {new Date(item.created_at || Date.now()).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#172033] mt-1.5">
                    {item.title}
                  </h3>
                </div>

                <button
                  onClick={() => onDeleteAnnouncement(item.id)}
                  className="p-1.5 rounded-lg text-[#98A2B3] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                  title="Hapus Pengumuman"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-[#475467] leading-relaxed whitespace-pre-line">
                {item.content}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Create Announcement Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-lg rounded-3xl border border-[#E7EAF0] shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E7EAF0] pb-3">
              <h2 className="text-base font-bold text-[#172033]">
                Buat Pengumuman Kelas Baru
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F7F9FC] flex items-center justify-center text-[#667085]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-[#172033]">Judul Pengumuman</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Persiapan Asesmen Tengah Semester"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#172033]">Target Penerima</label>
                <select
                  value={targetClassInput}
                  onChange={(e) => setTargetClassInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-blue-600"
                >
                  <option value="Semua Kelas">Semua Kelas yang Diampu</option>
                  {assignedClasses.map((c) => (
                    <option key={c.id} value={c.name}>
                      Rombel {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#172033]">Isi Pengumuman</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tuliskan detail informasi yang ingin disampaikan..."
                  value={contentInput}
                  onChange={(e) => setContentInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-blue-600 resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#F7F9FC] text-[#667085] font-bold text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-xs"
                >
                  Publikasikan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
