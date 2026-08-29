import React, { useState } from "react";
import {
  FileText,
  CheckCircle2,
  Clock,
  Calendar,
  AlertCircle,
  Search,
  Filter,
  BookOpen,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { ClassStudent, Assignment } from "../../types";

interface ParentTasksViewProps {
  activeChild: ClassStudent | null;
  assignments: Assignment[];
  onOpenPairModal: () => void;
  onNavigateTab: (tabId: string) => void;
}

export const ParentTasksView: React.FC<ParentTasksViewProps> = ({
  activeChild,
  assignments,
  onOpenPairModal,
  onNavigateTab,
}) => {
  const [filterStatus, setFilterStatus] = useState<"semua" | "aktif" | "selesai">("semua");
  const [searchQuery, setSearchQuery] = useState("");

  if (!activeChild) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E7EAF0] shadow-xs text-center flex flex-col items-center justify-center max-w-xl mx-auto space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 text-[#1557D6] flex items-center justify-center">
          <FileText className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-base font-bold text-[#172033] mb-1.5">
            Belum Ada Data Anak Terhubung
          </h2>
          <p className="text-xs text-[#667085] leading-relaxed max-w-md">
            Silakan hubungkan akun ananda terlebih dahulu untuk melihat daftar tugas dan pekerjaan rumah.
          </p>
        </div>
        <button
          onClick={onOpenPairModal}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#1557D6] hover:bg-[#1146B0] text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
        >
          <span>Hubungkan Anak Sekarang</span>
        </button>
      </div>
    );
  }

  const childAssignments = assignments.filter(
    (a) =>
      a.class_id === activeChild.class_id ||
      a.class_name?.toLowerCase() === activeChild.class_name.toLowerCase()
  );

  const filtered = childAssignments.filter((task) => {
    if (filterStatus === "aktif" && task.status !== "Aktif") return false;
    if (filterStatus === "selesai" && task.status !== "Selesai") return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        task.title.toLowerCase().includes(q) ||
        task.subject.toLowerCase().includes(q) ||
        (task.description && task.description.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const activeCount = childAssignments.filter((a) => a.status === "Aktif").length;
  const completedCount = childAssignments.filter((a) => a.status === "Selesai").length;

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#1557D6] text-xs font-bold mb-2">
            <FileText className="w-3.5 h-3.5" />
            <span>Pusat Tugas & PR Anak</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Tugas & PR Ananda {activeChild.full_name}
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Daftar tugas resmi yang diberikan oleh bapak/ibu guru kelas {activeChild.class_name}.
          </p>
        </div>

        {/* Quick Summary Pill */}
        <div className="flex items-center gap-2">
          <div className="px-3.5 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">
            {activeCount} Perlu Dikerjakan
          </div>
          <div className="px-3.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
            {completedCount} Selesai
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-2xl p-4 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Status Filter Buttons */}
        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto">
          {[
            { id: "semua", label: `Semua (${childAssignments.length})` },
            { id: "aktif", label: `Perlu Dikerjakan (${activeCount})` },
            { id: "selesai", label: `Sudah Selesai (${completedCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterStatus(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                filterStatus === tab.id
                  ? "bg-[#1557D6] text-white shadow-2xs"
                  : "bg-[#F7F9FC] text-[#667085] hover:bg-[#E7EAF0] hover:text-[#172033]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#667085]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari tugas atau mapel..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E7EAF0] text-xs font-medium bg-[#F7F9FC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-[#172033]"
          />
        </div>
      </div>

      {/* Tasks List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 border border-[#E7EAF0] text-center max-w-md mx-auto space-y-2">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
          <h3 className="text-sm font-bold text-[#172033]">
            Tidak Ada Tugas Ditemukan
          </h3>
          <p className="text-xs text-[#667085]">
            {searchQuery
              ? "Tidak ada tugas yang cocok dengan kata kunci pencarian Anda."
              : "Semua tugas pada kategori ini telah selesai atau belum ada tugas baru."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((task) => {
            const isCompleted = task.status === "Selesai";
            return (
              <div
                key={task.id}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E7EAF0] shadow-xs flex flex-col justify-between hover:border-blue-200 transition-all space-y-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#1557D6] text-xs font-bold border border-blue-100">
                      {task.subject}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 ${
                        isCompleted
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {isCompleted ? "✓ Sudah Selesai" : "⏳ Perlu Dikerjakan"}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-[#172033] mb-1">
                    {task.title}
                  </h3>

                  {task.description && (
                    <p className="text-xs text-[#667085] leading-relaxed line-clamp-3 mb-3">
                      {task.description}
                    </p>
                  )}

                  <div className="p-3 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0] text-[11px] space-y-1">
                    <div className="flex items-center justify-between text-[#667085]">
                      <span>Batas Pengumpulan:</span>
                      <strong className="text-[#172033]">
                        {task.due_date ? new Date(task.due_date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "Minggu ini"}
                      </strong>
                    </div>
                    <div className="flex items-center justify-between text-[#667085]">
                      <span>Guru Pengampu:</span>
                      <strong className="text-[#172033]">{task.teacher_name || "Guru Mata Pelajaran"}</strong>
                    </div>
                    {isCompleted && (
                      <div className="flex items-center justify-between text-emerald-700 font-bold pt-1 border-t border-[#E7EAF0]">
                        <span>Nilai Tugas:</span>
                        <span>88 / 100</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[10px] text-[#667085]">
                    Kelas: {task.class_name || activeChild.class_name}
                  </span>
                  <button
                    onClick={() => onNavigateTab("mentor_ai_parent")}
                    className="text-xs font-bold text-purple-700 hover:text-purple-900 flex items-center gap-1 cursor-pointer"
                  >
                    <span>💡 Tips Dampingi Tugas</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
