import React from "react";
import { useApp } from "../../context/AppContext";
import {
  Brain,
  Award,
  TrendingUp,
  Flame,
  Calendar,
  Users,
  Bell,
  Sparkles,
  Crown,
  User,
  X,
  ChevronRight,
  Target,
  FileText,
} from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const StudentMoreMenuModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { setActiveTab } = useApp();

  if (!isOpen) return null;

  const menuItems = [
    {
      id: "kuis",
      label: "Kuis & Simulasi Ujian",
      desc: "Uji pemahaman dan latihan SAS",
      icon: Brain,
      color: "bg-indigo-50 text-indigo-600 border-indigo-200",
    },
    {
      id: "nilai",
      label: "Buku Nilai & Rapor",
      desc: "Rekapitulasi evaluasi & skor tugas",
      icon: Award,
      color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    },
    {
      id: "progress",
      label: "Progress Belajar",
      desc: "Analitik penguasaan bab & kurikulum",
      icon: TrendingUp,
      color: "bg-blue-50 text-[#1557D6] border-blue-200",
    },
    {
      id: "target",
      label: "Target & Streak",
      desc: "Jaga konsistensi belajar harian",
      icon: Flame,
      color: "bg-amber-50 text-amber-600 border-amber-200",
    },
    {
      id: "jadwal",
      label: "Jadwal Pelajaran",
      desc: "Jadwal harian kelas & tatap muka",
      icon: Calendar,
      color: "bg-sky-50 text-sky-600 border-sky-200",
    },
    {
      id: "kelas_saya",
      label: "Kelas Saya",
      desc: "Wali kelas & direktori guru pengampu",
      icon: Users,
      color: "bg-purple-50 text-purple-600 border-purple-200",
    },
    {
      id: "pengumuman",
      label: "Pengumuman Sekolah",
      desc: "Warta dan edaran resmi dewan guru",
      icon: Bell,
      color: "bg-orange-50 text-orange-600 border-orange-200",
    },
    {
      id: "langganan",
      label: "Status Langganan",
      desc: "Detail akun dan paket ARVORA",
      icon: Crown,
      color: "bg-amber-50 text-amber-600 border-amber-200",
    },
    {
      id: "profil",
      label: "Profil & Pengaturan",
      desc: "Ubah data akun & preferensi",
      icon: User,
      color: "bg-slate-100 text-slate-700 border-slate-200",
    },
  ];

  const handleNavigate = (tabId: string) => {
    setActiveTab(tabId);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#172033]/60 backdrop-blur-xs select-none">
      <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col animate-in fade-in slide-in-from-bottom sm:zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-5 border-b border-[#E7EAF0] flex items-center justify-between bg-[#F7F9FC]">
          <div>
            <h3 className="text-base font-extrabold text-[#172033]">
              Menu Belajar Lainnya
            </h3>
            <p className="text-xs text-[#667085]">
              Ruang Belajar Mandiri ARVORA
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#667085] hover:bg-[#E7EAF0] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Menu Grid / List */}
        <div className="p-5 overflow-y-auto space-y-2.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className="w-full p-3.5 rounded-2xl border border-[#E7EAF0] hover:border-blue-300 hover:bg-blue-50/30 transition-all flex items-center justify-between gap-3 text-left cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${item.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#172033] group-hover:text-[#1557D6] transition-colors">
                      {item.label}
                    </h4>
                    <p className="text-[11px] text-[#667085] line-clamp-1">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <ChevronRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#1557D6] transition-colors" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
