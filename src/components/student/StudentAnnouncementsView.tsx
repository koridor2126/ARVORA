import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { SchoolAnnouncement } from "../../types";
import {
  Bell,
  Pin,
  Calendar,
  User,
  Sparkles,
  ChevronRight,
  Search,
  X,
} from "lucide-react";

export const StudentAnnouncementsView: React.FC = () => {
  const { announcements } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<SchoolAnnouncement | null>(null);

  // Filter announcements for students / all
  const filteredAnnouncements = announcements.filter((ann) => {
    const aud = ann.target_audience;
    const isForStudent =
      aud === "all" ||
      aud === "semua" ||
      aud === "students" ||
      aud === "siswa" ||
      aud === "specific_class";

    if (!isForStudent) return false;

    const q = (searchQuery || "").toLowerCase();
    return (
      (ann.title || "").toLowerCase().includes(q) ||
      (ann.content || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-600 to-orange-700 p-6 sm:p-8 text-white shadow-md">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-xs mb-3">
              <Bell className="w-3.5 h-3.5" />
              <span>Warta Sekolah</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Papan Pengumuman Resmi
            </h1>
            <p className="text-sm text-amber-100 mt-1 max-w-xl">
              Informasi terkini kegiatan akademik, agenda ujian, edaran libur, dan pengumuman dewan guru.
            </p>
          </div>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari judul atau isi pengumuman..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E7EAF0] rounded-xl text-xs text-[#172033] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#1557D6]/20 focus:border-[#1557D6]"
        />
      </div>

      {/* Announcements List */}
      {filteredAnnouncements.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#E7EAF0] p-8">
          <Bell className="w-10 h-10 text-[#9CA3AF] mx-auto mb-2" />
          <h3 className="text-base font-bold text-[#172033]">Belum ada pengumuman baru</h3>
          <p className="text-xs text-[#667085] mt-1 max-w-sm mx-auto">
            Semua informasi terbaru dari kepala sekolah dan dewan guru akan disiarkan di halaman ini.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredAnnouncements.map((ann) => (
            <div
              key={ann.id}
              onClick={() => setSelectedAnnouncement(ann)}
              className="bg-white rounded-2xl border border-[#E7EAF0] p-5 hover:border-amber-300 hover:shadow-md transition-all cursor-pointer space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {ann.is_pinned && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-red-100 text-red-700">
                      <Pin className="w-3 h-3" />
                      Disematkan
                    </span>
                  )}
                  {ann.priority === "urgent" || ann.priority === "tinggi" ? (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800">
                      Penting
                    </span>
                  ) : null}
                  <span className="text-xs text-[#667085] flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {ann.author_name}
                  </span>
                </div>

                <span className="text-[11px] text-[#667085] flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {ann.published_at || new Date(ann.created_at).toLocaleDateString("id-ID")}
                </span>
              </div>

              <h3 className="text-base font-bold text-[#172033] hover:text-[#1557D6] transition-colors">
                {ann.title}
              </h3>

              <p className="text-xs text-[#667085] line-clamp-2 leading-relaxed">
                {ann.content}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Announcement Detail Modal */}
      {selectedAnnouncement && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-xl rounded-2xl border border-[#E7EAF0] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-150">
            <div className="p-5 border-b border-[#E7EAF0] flex items-center justify-between bg-[#F7F9FC]">
              <div>
                <span className="text-xs text-[#667085]">
                  Dari: {selectedAnnouncement.author_name}
                </span>
                <h3 className="text-lg font-bold text-[#172033] mt-0.5">
                  {selectedAnnouncement.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedAnnouncement(null)}
                className="p-1.5 rounded-lg text-[#667085] hover:bg-[#E7EAF0] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <p className="text-xs sm:text-sm text-[#344054] leading-relaxed whitespace-pre-line">
                {selectedAnnouncement.content}
              </p>

              <div className="pt-4 border-t border-[#E7EAF0] text-xs text-[#667085] flex items-center justify-between">
                <span>Diterbitkan: {new Date(selectedAnnouncement.created_at).toLocaleDateString("id-ID")}</span>
                <span className="font-semibold text-[#1557D6]">Kurikulum ARVORA</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
