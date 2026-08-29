import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { SchoolAnnouncement } from "../../types";
import {
  Megaphone,
  Plus,
  Edit3,
  Trash2,
  Pin,
  Search,
  Filter,
  Users,
  Calendar,
  Clock,
  AlertCircle,
} from "lucide-react";
import { AnnouncementEditorModal } from "./AnnouncementEditorModal";

interface PrincipalAnnouncementsViewProps {
  isCreateModalOpenDirectly?: boolean;
  onCloseDirectCreateModal?: () => void;
}

export const PrincipalAnnouncementsView: React.FC<PrincipalAnnouncementsViewProps> = ({
  isCreateModalOpenDirectly,
  onCloseDirectCreateModal,
}) => {
  const {
    currentUser,
    school,
    announcements,
    createAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [filterAudience, setFilterAudience] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(Boolean(isCreateModalOpenDirectly));
  const [editingAnnouncement, setEditingAnnouncement] = useState<SchoolAnnouncement | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // School isolation
  const schoolAnnouncements = announcements.filter(
    (a) => !a.school_id || a.school_id === school.id
  );

  // Filtered
  const filteredAnnouncements = schoolAnnouncements.filter((ann) => {
    const matchSearch =
      searchQuery === "" ||
      ann.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ann.content.toLowerCase().includes(searchQuery.toLowerCase());

    const matchAudience = filterAudience === "all" || ann.target_audience === filterAudience;

    return matchSearch && matchAudience;
  });

  const handleSave = (
    annData: Omit<SchoolAnnouncement, "id" | "created_at" | "updated_at">,
    editId?: string
  ) => {
    if (editId) {
      updateAnnouncement(editId, annData);
    } else {
      createAnnouncement({
        ...annData,
        school_id: school.id,
      });
    }
    setEditingAnnouncement(null);
    setIsModalOpen(false);
    if (onCloseDirectCreateModal) onCloseDirectCreateModal();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0]">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-[#172033] flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-indigo-600" />
            <span>Pengumuman & Warta Resmi Sekolah</span>
          </h1>
          <p className="text-xs text-[#667085] mt-1">
            Siarkan instruksi, surat edaran, dan pengumuman resmi ke seluruh komunitas sekolah
          </p>
        </div>

        <button
          onClick={() => {
            setEditingAnnouncement(null);
            setIsModalOpen(true);
          }}
          className="px-4 py-2.5 rounded-2xl bg-[#1557D6] hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Pengumuman Baru</span>
        </button>
      </div>

      {/* Filters */}
      <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari isi atau judul pengumuman..."
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-[#E7EAF0] text-xs text-[#172033] placeholder:text-[#667085] focus:outline-hidden focus:border-indigo-600 bg-[#F7F9FC]"
            />
          </div>

          <div>
            <select
              value={filterAudience}
              onChange={(e) => setFilterAudience(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#E7EAF0] text-xs text-[#172033] bg-[#F7F9FC] focus:outline-hidden focus:border-indigo-600"
            >
              <option value="all">Semua Sasaran Audiens</option>
              <option value="semua">Semua Warga Sekolah</option>
              <option value="guru">Dewan Guru</option>
              <option value="siswa">Siswa</option>
              <option value="orang_tua">Orang Tua Murid</option>
            </select>
          </div>
        </div>
      </div>

      {/* Announcement List */}
      <div className="space-y-3">
        {filteredAnnouncements.length > 0 ? (
          filteredAnnouncements.map((ann) => (
            <div
              key={ann.id}
              className={`p-5 rounded-3xl border transition-all bg-white shadow-xs ${
                ann.is_pinned
                  ? "border-amber-300 bg-amber-50/20"
                  : "border-[#E7EAF0] hover:border-[#1557D6]/40"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    {ann.is_pinned && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200 flex items-center gap-1">
                        <Pin className="w-3 h-3 fill-amber-700" />
                        <span>Disematkan</span>
                      </span>
                    )}

                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                      Target: {ann.target_audience}
                    </span>

                    {ann.priority === "tinggi" && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                        Prioritas Tinggi
                      </span>
                    )}

                    <span className="text-[11px] text-[#667085]">
                      {ann.published_at
                        ? new Date(ann.published_at).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })
                        : "Baru saja"}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#172033]">{ann.title}</h3>
                  <p className="text-xs text-[#667085] leading-relaxed whitespace-pre-line">
                    {ann.content}
                  </p>

                  <div className="text-[11px] text-[#667085] pt-1">
                    Diterbitkan oleh: <strong className="text-[#172033]">{ann.author_name || "Kepala Sekolah"}</strong>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => {
                      setEditingAnnouncement(ann);
                      setIsModalOpen(true);
                    }}
                    className="p-2 rounded-xl text-[#667085] hover:text-[#1557D6] hover:bg-blue-50 transition-colors"
                    title="Edit Pengumuman"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setConfirmDeleteId(ann.id)}
                    className="p-2 rounded-xl text-[#667085] hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Hapus Pengumuman"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-10 bg-white rounded-3xl border border-[#E7EAF0] text-center space-y-2">
            <Megaphone className="w-10 h-10 text-[#667085] mx-auto opacity-40" />
            <h4 className="text-sm font-bold text-[#172033]">
              Belum ada pengumuman sekolah yang sesuai.
            </h4>
            <p className="text-xs text-[#667085]">
              Klik "Buat Pengumuman Baru" untuk menerbitkan surat edaran atau warta kepada dewan guru, siswa, dan orang tua.
            </p>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white max-w-sm w-full rounded-3xl p-5 border border-[#E7EAF0] shadow-2xl space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#172033]">Hapus Pengumuman?</h3>
              <p className="text-xs text-[#667085] mt-1">
                Pengumuman ini tidak akan lagi tampil di dashboard guru, siswa, dan orang tua.
              </p>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setConfirmDeleteId(null)}
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  deleteAnnouncement(confirmDeleteId);
                  setConfirmDeleteId(null);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Announcement Modal */}
      <AnnouncementEditorModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingAnnouncement(null);
          if (onCloseDirectCreateModal) onCloseDirectCreateModal();
        }}
        announcementToEdit={editingAnnouncement}
        onSave={handleSave}
        currentUser={currentUser}
      />
    </div>
  );
};
