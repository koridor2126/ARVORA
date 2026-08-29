import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  School,
  BookOpen,
  Activity,
  Award,
  HeartHandshake,
  Megaphone,
  FileSpreadsheet,
  Sparkles,
  Bell,
  Settings,
  User,
  BarChart3,
  Users,
  GraduationCap,
} from "lucide-react";

interface PrincipalMoreMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  onSelectTab: (tabId: string) => void;
}

export const PrincipalMoreMenuModal: React.FC<PrincipalMoreMenuModalProps> = ({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
}) => {
  if (!isOpen) return null;

  const menuItems = [
    {
      id: "kelas",
      label: "Monitoring Kelas",
      description: "Data rombel, wali kelas & progres",
      icon: School,
      badge: "Rombel",
      color: "text-blue-600 bg-blue-50 border-blue-200",
    },
    {
      id: "akademik",
      label: "Struktur Akademik",
      description: "Tahun ajaran, mapel & jadwal",
      icon: BookOpen,
      badge: "Kurikulum",
      color: "text-purple-600 bg-purple-50 border-purple-200",
    },
    {
      id: "monitoring_pembelajaran",
      label: "Monitoring Pembelajaran",
      description: "Dinamika kelas aktif, tugas & kuis",
      icon: Activity,
      badge: "Aktivitas",
      color: "text-emerald-600 bg-emerald-50 border-emerald-200",
    },
    {
      id: "prestasi_sekolah",
      label: "Prestasi Sekolah",
      description: "Pencapaian siswa & apresiasi positif",
      icon: Award,
      badge: "Prestasi",
      color: "text-amber-600 bg-amber-50 border-amber-200",
    },
    {
      id: "orang_tua_monitoring",
      label: "Orang Tua / Wali",
      description: "Kemitraan & status anak terhubung",
      icon: HeartHandshake,
      badge: "Kemitraan",
      color: "text-rose-600 bg-rose-50 border-rose-200",
    },
    {
      id: "pengumuman",
      label: "Pengumuman Sekolah",
      description: "Kelola & siarkan surat edaran resmi",
      icon: Megaphone,
      badge: "Warta",
      color: "text-indigo-600 bg-indigo-50 border-indigo-200",
    },
    {
      id: "laporan",
      label: "Laporan Eksekutif",
      description: "Rekap data & ekspor PDF / Excel",
      icon: FileSpreadsheet,
      badge: "Ekspor",
      color: "text-teal-600 bg-teal-50 border-teal-200",
    },
    {
      id: "ai_insight",
      label: "AI School Insight",
      description: "Analisis kecerdasan buatan mutu sekolah",
      icon: Sparkles,
      badge: "AI Cerdas",
      color: "text-violet-600 bg-violet-50 border-violet-200",
    },
    {
      id: "notifikasi",
      label: "Notifikasi Sekolah",
      description: "Pemberitahuan resmi & pengajuan",
      icon: Bell,
      badge: "Info",
      color: "text-sky-600 bg-sky-50 border-sky-200",
    },
    {
      id: "pengaturan_sekolah",
      label: "Pengaturan Sekolah",
      description: "Identitas institusi & data pokok",
      icon: Settings,
      badge: "Profil",
      color: "text-slate-600 bg-slate-50 border-slate-200",
    },
    {
      id: "profil",
      label: "Profil Kepala Sekolah",
      description: "Data pimpinan & keamanan akun",
      icon: User,
      badge: "Akun",
      color: "text-emerald-700 bg-emerald-50 border-emerald-200",
    },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#172033]/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.22 }}
          className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-[#E7EAF0] flex items-center justify-between bg-[#F7F9FC]">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1557D6] flex items-center justify-center border border-blue-200">
                <School className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#172033]">
                  Menu Manajemen Eksekutif
                </h3>
                <p className="text-[11px] text-[#667085]">
                  Akses modul pimpinan & monitoring sekolah
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#667085] hover:text-[#172033] hover:bg-[#E7EAF0] transition-colors"
              aria-label="Tutup Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Grid of Menus */}
          <div className="p-4 overflow-y-auto space-y-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isSelected = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectTab(item.id);
                      onClose();
                    }}
                    className={`flex items-start gap-3 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-blue-50/80 border-[#1557D6] shadow-xs"
                        : "bg-white border-[#E7EAF0] hover:border-[#1557D6]/40 hover:bg-[#F7F9FC]"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${item.color}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`text-xs font-bold truncate ${
                            isSelected ? "text-[#1557D6]" : "text-[#172033]"
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-md bg-[#F7F9FC] text-[#667085] border border-[#E7EAF0]">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-[10px] text-[#667085] line-clamp-1 mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer Quick Links */}
          <div className="p-3 bg-[#F7F9FC] border-t border-[#E7EAF0] flex items-center justify-between text-[11px] text-[#667085]">
            <span>ARVORA Ekosistem Sekolah</span>
            <span className="font-semibold text-[#172033]">School Executive Portal</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
