import React from "react";
import {
  X,
  FileText,
  BookOpen,
  Clock,
  Award,
  GraduationCap,
  Users,
  Bell,
  Sparkles,
  CreditCard,
  User,
  ChevronRight,
  ShieldCheck,
  Home,
  Bot,
  BarChart3,
} from "lucide-react";

interface ParentMoreMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  onSelectTab: (tabId: string) => void;
}

export const ParentMoreMenuModal: React.FC<ParentMoreMenuModalProps> = ({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
}) => {
  if (!isOpen) return null;

  const menuSections = [
    {
      title: "Akademik & Pembelajaran Anak",
      items: [
        {
          id: "tugas_anak",
          label: "Tugas & PR Anak",
          desc: "Pantau batas waktu dan status pengerjaan tugas",
          icon: FileText,
          color: "text-blue-600 bg-blue-50 border-blue-200",
        },
        {
          id: "akademik_anak",
          label: "Laporan Akademik",
          desc: "Rekapitulasi nilai rapor, kuis, dan simulasi ujian",
          icon: BookOpen,
          color: "text-purple-600 bg-purple-50 border-purple-200",
        },
        {
          id: "aktivitas_anak",
          label: "Aktivitas Belajar",
          desc: "Catatan riwayat durasi dan waktu belajar harian",
          icon: Clock,
          color: "text-amber-600 bg-amber-50 border-amber-200",
        },
        {
          id: "prestasi_anak",
          label: "Prestasi & Pencapaian",
          desc: "Koleksi lencana prestasi, streak, dan poin XP",
          icon: Award,
          color: "text-emerald-600 bg-emerald-50 border-emerald-200",
        },
      ],
    },
    {
      title: "Informasi & Komunikasi Sekolah",
      items: [
        {
          id: "sekolah_anak",
          label: "Profil Sekolah",
          desc: "Informasi sekolah, alamat, kontak TU, dan kalender",
          icon: GraduationCap,
          color: "text-indigo-600 bg-indigo-50 border-indigo-200",
        },
        {
          id: "guru_anak",
          label: "Direktori Guru & Wali Kelas",
          desc: "Daftar pengajar dan kontak konsultasi resmi",
          icon: Users,
          color: "text-teal-600 bg-teal-50 border-teal-200",
        },
        {
          id: "pengumuman_anak",
          label: "Pengumuman Sekolah",
          desc: "Surat dinas dan siaran informasi resmi sekolah",
          icon: Bell,
          color: "text-rose-600 bg-rose-50 border-rose-200",
        },
        {
          id: "notifikasi_anak",
          label: "Pusat Notifikasi",
          desc: "Pemberitahuan nilai baru, tugas, dan pengumuman",
          icon: Bell,
          color: "text-blue-600 bg-blue-50 border-blue-200",
        },
      ],
    },
    {
      title: "Akun & Langganan",
      items: [
        {
          id: "langganan_anak",
          label: "Langganan ARVORA",
          desc: "Status paket aktif, masa trial, dan fasilitas premium",
          icon: CreditCard,
          color: "text-violet-600 bg-violet-50 border-violet-200",
        },
        {
          id: "profil",
          label: "Profil & Keamanan",
          desc: "Data orang tua, ganti kata sandi, dan bantuan",
          icon: User,
          color: "text-slate-600 bg-slate-100 border-slate-200",
        },
      ],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#172033]/60 backdrop-blur-xs animate-fade-in select-none">
      <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#E7EAF0] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-200 text-[#1557D6] flex items-center justify-center font-bold text-xs">
              ARV
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#172033]">
                Menu Layanan Orang Tua
              </h3>
              <p className="text-[11px] text-[#667085]">
                Pusat navigasi & monitoring perkembangan anak
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#667085] hover:text-[#172033] hover:bg-[#F7F9FC] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Menu Content */}
        <div className="p-4 sm:p-5 space-y-4 overflow-y-auto flex-1">
          {menuSections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#667085] px-1">
                {section.title}
              </div>
              <div className="space-y-1.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isSelected = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onSelectTab(item.id);
                        onClose();
                      }}
                      className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        isSelected
                          ? "bg-blue-50/90 border-[#1557D6] ring-1 ring-[#1557D6]/30 shadow-2xs"
                          : "bg-[#F7F9FC] border-[#E7EAF0] hover:bg-white hover:border-[#1557D6]/30"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${item.color}`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-[#172033] truncate">
                            {item.label}
                          </div>
                          <div className="text-[10px] text-[#667085] truncate">
                            {item.desc}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#667085] shrink-0 ml-2" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
