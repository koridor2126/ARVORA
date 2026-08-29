import React, { useState } from "react";
import {
  BookOpen,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit3,
  Eye,
  FileText,
  Clock,
  CheckCircle2,
  Globe,
  Lock,
} from "lucide-react";
import { TeacherLessonModule, EcosystemClass } from "../../types";

interface TeacherMaterialsViewProps {
  modules: TeacherLessonModule[];
  assignedClasses: EcosystemClass[];
  onOpenCreateMaterialModal: () => void;
  onDeleteModule: (moduleId: string) => void;
  showToast: (msg: string) => void;
}

export const TeacherMaterialsView: React.FC<TeacherMaterialsViewProps> = ({
  modules,
  assignedClasses,
  onOpenCreateMaterialModal,
  onDeleteModule,
  showToast,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClassFilter, setSelectedClassFilter] = useState("all");
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [previewModule, setPreviewModule] = useState<TeacherLessonModule | null>(null);

  const filteredModules = modules.filter((m) => {
    const matchesSearch =
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (m.subject && m.subject.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (m.summary && m.summary.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesClass = selectedClassFilter === "all" || m.class_id === selectedClassFilter;
    const matchesStatus =
      selectedStatusFilter === "all" ||
      (selectedStatusFilter === "published" && m.status !== "draft") ||
      (selectedStatusFilter === "draft" && m.status === "draft");

    return matchesSearch && matchesClass && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#1557D6] text-xs font-bold mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Bank Materi Pembelajaran</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Materi & Modul Ajar
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Susun bahan ajar terstruktur, modul bacaan interaktif, dan panduan belajar untuk siswa.
          </p>
        </div>

        <button
          onClick={onOpenCreateMaterialModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Materi Baru</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#98A2B3] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari materi pembelajaran berdasarkan judul atau topik..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E7EAF0] rounded-2xl text-xs text-[#172033] focus:outline-none focus:border-[#1557D6]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <select
            value={selectedClassFilter}
            onChange={(e) => setSelectedClassFilter(e.target.value)}
            className="px-3 py-2.5 bg-white border border-[#E7EAF0] rounded-2xl text-xs text-[#172033] font-medium focus:outline-none focus:border-[#1557D6]"
          >
            <option value="all">Semua Kelas</option>
            {assignedClasses.map((cls) => (
              <option key={cls.id} value={cls.id}>
                {cls.name}
              </option>
            ))}
          </select>

          <select
            value={selectedStatusFilter}
            onChange={(e) => setSelectedStatusFilter(e.target.value as any)}
            className="px-3 py-2.5 bg-white border border-[#E7EAF0] rounded-2xl text-xs text-[#172033] font-medium focus:outline-none focus:border-[#1557D6]"
          >
            <option value="all">Semua Status</option>
            <option value="published">Terbit (Published)</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Materials Grid / Empty State */}
      {filteredModules.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-[#E7EAF0] text-center max-w-md mx-auto space-y-4">
          <div className="w-14 h-14 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <BookOpen className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#172033]">
              {searchQuery ? "Materi tidak ditemukan" : "Belum ada materi pembelajaran."}
            </h3>
            <p className="text-xs text-[#667085]">
              {searchQuery
                ? "Coba kata kunci pencarian materi yang lain."
                : "Mulai buat bahan ajar digital pertama untuk mempermudah siswa belajar mandiri."}
            </p>
          </div>
          <button
            onClick={onOpenCreateMaterialModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Materi Pertama</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredModules.map((mod) => {
            const isDraft = mod.status === "draft";
            return (
              <div
                key={mod.id}
                className="bg-white rounded-3xl p-5 border border-[#E7EAF0] shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold text-blue-600 uppercase bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                      {mod.subject || "Matematika"}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 ${
                        isDraft
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      }`}
                    >
                      {isDraft ? <Lock className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
                      <span>{isDraft ? "Draft" : "Published"}</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#172033] group-hover:text-[#1557D6] transition-colors line-clamp-1">
                      {mod.title}
                    </h3>
                    <p className="text-[11px] text-[#667085] line-clamp-2 mt-1">
                      {mod.summary || "Rangkuman materi ajar dan panduan konsep."}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 text-[11px] text-[#667085] pt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{mod.read_time_minutes || 15} mnt</span>
                    </span>
                    <span>•</span>
                    <span>Dibaca: {mod.student_read_count || 0} siswa</span>
                  </div>
                </div>

                <div className="pt-3 mt-4 border-t border-[#E7EAF0] flex items-center justify-between">
                  <button
                    onClick={() => setPreviewModule(mod)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1557D6] hover:underline cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Lihat Materi</span>
                  </button>

                  <button
                    onClick={() => onDeleteModule(mod.id)}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
                    title="Hapus Materi"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Preview Material Modal */}
      {previewModule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-2xl max-h-[85vh] rounded-3xl border border-[#E7EAF0] shadow-2xl flex flex-col overflow-hidden">
            <div className="p-6 border-b border-[#E7EAF0] flex items-center justify-between bg-[#F7F9FC]">
              <div>
                <span className="text-[10px] font-bold text-blue-600 uppercase">
                  {previewModule.subject} • {previewModule.status === "draft" ? "Draft" : "Published"}
                </span>
                <h2 className="text-base font-bold text-[#172033] mt-0.5">
                  {previewModule.title}
                </h2>
              </div>
              <button
                onClick={() => setPreviewModule(null)}
                className="w-8 h-8 rounded-full bg-white border border-[#E7EAF0] flex items-center justify-center text-[#667085] hover:text-[#172033]"
              >
                ✕
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs text-[#172033] leading-relaxed">
              <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200">
                <h4 className="font-bold text-blue-900 mb-1">Ringkasan Materi</h4>
                <p className="text-blue-800">{previewModule.summary || "Tidak ada ringkasan."}</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-[#172033]">Isi Pembelajaran</h4>
                <p className="text-[#475467] leading-relaxed whitespace-pre-line">
                  {previewModule.summary
                    ? `${previewModule.summary}\n\n1. Pemahaman Konsep Pokok\n2. Contoh Soal dan Pembahasan Terstruktur\n3. Latihan Mandiri untuk Memperkuat Pemahaman\n4. Refleksi dan Evaluasi Pembelajaran`
                    : "Materi ini dapat dipelajari secara interaktif oleh siswa melalui modul belajar mandiri."}
                </p>
              </div>
            </div>

            <div className="p-4 border-t border-[#E7EAF0] bg-[#F7F9FC] flex justify-end">
              <button
                onClick={() => setPreviewModule(null)}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs"
              >
                Tutup Pratinjau
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
