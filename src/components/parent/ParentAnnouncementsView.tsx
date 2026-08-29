import React, { useState } from "react";
import {
  Bell,
  Calendar,
  AlertCircle,
  Pin,
  Search,
  Filter,
  CheckCircle2,
  FileText,
} from "lucide-react";
import { SchoolAnnouncement, ClassStudent } from "../../types";

interface ParentAnnouncementsViewProps {
  announcements: SchoolAnnouncement[];
  activeChild: ClassStudent | null;
}

export const ParentAnnouncementsView: React.FC<ParentAnnouncementsViewProps> = ({
  announcements,
  activeChild,
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  const relevantAnnouncements = announcements.filter((ann) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        ann.title.toLowerCase().includes(q) ||
        ann.content.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold mb-2">
            <Bell className="w-3.5 h-3.5" />
            <span>Papan Pengumuman Resmi</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Pengumuman & Surat Edaran Sekolah
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Informasi kegiatan sekolah, kalender libur, dan edaran wali kelas.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#667085]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari pengumuman..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E7EAF0] text-xs font-medium bg-[#F7F9FC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-[#172033]"
          />
        </div>
      </div>

      {/* Announcements List */}
      {relevantAnnouncements.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 border border-[#E7EAF0] text-center max-w-md mx-auto space-y-2">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
          <h3 className="text-sm font-bold text-[#172033]">
            Belum Ada Pengumuman Baru
          </h3>
          <p className="text-xs text-[#667085]">
            Semua informasi sekolah dan edaran terbaru akan tampil di halaman ini.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {relevantAnnouncements.map((ann) => (
            <div
              key={ann.id}
              className={`bg-white rounded-3xl p-6 border shadow-xs space-y-3 ${
                ann.is_pinned
                  ? "border-blue-300 ring-2 ring-blue-500/10 bg-blue-50/15"
                  : "border-[#E7EAF0]"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  {ann.is_pinned && (
                    <span className="px-2.5 py-0.5 rounded-md bg-blue-600 text-white text-[10px] font-bold flex items-center gap-1">
                      <Pin className="w-3 h-3" />
                      <span>Disematkan</span>
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-[#667085] text-[10px] font-bold">
                    Oleh: {ann.author_name || "Pihak Sekolah"}
                  </span>
                </div>
                <span className="text-[11px] text-[#667085]">
                  {new Date(ann.created_at).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>

              <h2 className="text-base font-bold text-[#172033]">
                {ann.title}
              </h2>

              <p className="text-xs text-[#172033] leading-relaxed whitespace-pre-line">
                {ann.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
