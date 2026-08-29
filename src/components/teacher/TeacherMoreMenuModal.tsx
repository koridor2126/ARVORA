import React from "react";
import {
  X,
  Brain,
  BarChart3,
  Users,
  TrendingUp,
  Bot,
  Calendar,
  Megaphone,
  MessageSquare,
  Award,
  CheckSquare,
  FileSpreadsheet,
  Bell,
  CreditCard,
  User,
  ChevronRight,
  BookOpen,
  FileText,
  Sparkles,
} from "lucide-react";

interface TeacherMoreMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tabId: string) => void;
  activeTab: string;
}

export const TeacherMoreMenuModal: React.FC<TeacherMoreMenuModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  activeTab,
}) => {
  if (!isOpen) return null;

  const menuSections = [
    {
      title: "Akademik & Penilaian",
      items: [
        {
          id: "kuis_guru",
          label: "Kuis & Ujian",
          desc: "Bank kuis, latihan soal, dan penilaian otomatis",
          icon: Brain,
          color: "text-purple-600 bg-purple-50",
        },
        {
          id: "nilai_guru",
          label: "Buku Nilai",
          desc: "Rekap nilai tugas, kuis, dan rata-rata capaian",
          icon: BarChart3,
          color: "text-blue-600 bg-blue-50",
        },
        {
          id: "progress_guru",
          label: "Progress Pembelajaran",
          desc: "Analisis ketuntasan materi & capaian kelas",
          icon: TrendingUp,
          color: "text-emerald-600 bg-emerald-50",
        },
      ],
    },
    {
      title: "Manajemen Kelas & Siswa",
      items: [
        {
          id: "siswa_guru",
          label: "Daftar Siswa",
          desc: "Profil siswa, riwayat belajar, dan catatan guru",
          icon: Users,
          color: "text-indigo-600 bg-indigo-50",
        },
        {
          id: "kehadiran_guru",
          label: "Presensi / Kehadiran",
          desc: "Catat kehadiran harian kelas yang diajar",
          icon: CheckSquare,
          color: "text-teal-600 bg-teal-50",
        },
        {
          id: "prestasi_guru",
          label: "Prestasi & Apresiasi",
          desc: "Beri apresiasi bintang dan capaian siswa",
          icon: Award,
          color: "text-amber-600 bg-amber-50",
        },
      ],
    },
    {
      title: "Asisten & Komunikasi",
      items: [
        {
          id: "mentor_ai_guru",
          label: "Mentor AI Guru",
          desc: "Asisten pembuat soal, RPP, dan rubrik ajar",
          icon: Bot,
          color: "text-purple-600 bg-purple-100 text-purple-700",
          highlight: true,
        },
        {
          id: "jadwal_guru",
          label: "Jadwal Mengajar",
          desc: "Jadwal harian dan mingguan tatap muka",
          icon: Calendar,
          color: "text-blue-600 bg-blue-50",
        },
        {
          id: "pengumuman_guru",
          label: "Pengumuman Kelas",
          desc: "Informasi edaran untuk siswa & orang tua",
          icon: Megaphone,
          color: "text-rose-600 bg-rose-50",
        },
        {
          id: "komunikasi_guru",
          label: "Komunikasi Terarah",
          desc: "Konsultasi belajar siswa & pendampingan ortu",
          icon: MessageSquare,
          color: "text-cyan-600 bg-cyan-50",
        },
      ],
    },
    {
      title: "Laporan & Administrasi",
      items: [
        {
          id: "laporan_guru",
          label: "Laporan Pembelajaran",
          desc: "Export & unduh rekap nilai serta capaian kelas",
          icon: FileSpreadsheet,
          color: "text-emerald-600 bg-emerald-50",
        },
        {
          id: "notifikasi_guru",
          label: "Pusat Notifikasi",
          desc: "Pemberitahuan tugas masuk & kuis selesai",
          icon: Bell,
          color: "text-amber-600 bg-amber-50",
        },
        {
          id: "langganan_guru",
          label: "Paket & Lisensi Guru",
          desc: "Status ARVORA Educator & fitur premium",
          icon: CreditCard,
          color: "text-blue-600 bg-blue-50",
        },
        {
          id: "profil",
          label: "Profil & Akun Pendidik",
          desc: "Kelola data NIP, mapel, dan keamanan akun",
          icon: User,
          color: "text-slate-600 bg-slate-100",
        },
      ],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-xl max-h-[88vh] rounded-t-3xl sm:rounded-3xl border border-[#E7EAF0] shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-[#E7EAF0] flex items-center justify-between bg-[#F7F9FC]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1557D6]">
              Teacher Workspace
            </span>
            <h2 className="text-base font-bold text-[#172033]">
              Menu Lengkap Pendidik
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-[#E7EAF0] flex items-center justify-center text-[#667085] hover:text-[#172033] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Menu Content */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-5">
          {menuSections.map((section, idx) => (
            <div key={idx} className="space-y-2">
              <h3 className="text-[11px] font-bold text-[#667085] uppercase tracking-wider px-1">
                {section.title}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isSelected = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id);
                        onClose();
                      }}
                      className={`p-3 rounded-2xl border text-left transition-all flex items-start gap-3 group cursor-pointer ${
                        isSelected
                          ? "bg-blue-50/60 border-[#1557D6] ring-1 ring-[#1557D6]"
                          : item.highlight
                          ? "bg-purple-50/40 border-purple-200 hover:border-purple-300"
                          : "bg-white border-[#E7EAF0] hover:border-slate-300 hover:bg-[#F7F9FC]"
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-xs font-bold text-[#172033] truncate">
                            {item.label}
                          </h4>
                          {item.highlight && (
                            <span className="px-1.5 py-0.5 rounded-full bg-purple-600 text-white text-[9px] font-bold">
                              AI
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#667085] line-clamp-1 mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#98A2B3] group-hover:text-[#172033] group-hover:translate-x-0.5 transition-all shrink-0 mt-2" />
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
