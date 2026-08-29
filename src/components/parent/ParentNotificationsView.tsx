import React, { useState } from "react";
import {
  Bell,
  CheckCircle2,
  FileText,
  Award,
  BookOpen,
  Sparkles,
  CheckCheck,
} from "lucide-react";
import { ClassStudent } from "../../types";

interface ParentNotificationsViewProps {
  activeChild: ClassStudent | null;
}

interface ParentNoticeItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  icon: string;
  read: boolean;
}

export const ParentNotificationsView: React.FC<ParentNotificationsViewProps> = ({
  activeChild,
}) => {
  const childName = activeChild ? activeChild.full_name : "Ananda";

  const [notices, setNotices] = useState<ParentNoticeItem[]>([
    {
      id: "n1",
      title: "Nilai Tugas Matematika Telah Dirilis",
      message: `Bapak Budi Santoso telah menilai tugas 'Teorema Pythagoras' milik ${childName} dengan nilai 88/100.`,
      timestamp: "10 menit lalu",
      icon: "📐",
      read: false,
    },
    {
      id: "n2",
      title: "Streak Belajar 7 Hari Tercapai!",
      message: `Selamat! ${childName} berhasil mempertahankan konsistensi belajar mandiri 7 hari berturut-turut di ARVORA.`,
      timestamp: "Hari Ini, 08:30 WIB",
      icon: "🔥",
      read: false,
    },
    {
      id: "n3",
      title: "Pengumuman Jadwal Asesmen Sumatif",
      message: "Jadwal resmi Asesmen Sumatif Tengah Semester Ganjil 2026/2027 telah diunggah oleh pihak kurikulum sekolah.",
      timestamp: "Kemarin, 14:00 WIB",
      icon: "📢",
      read: true,
    },
    {
      id: "n4",
      title: "Catatan Pembinaan Wali Kelas",
      message: `Wali kelas memberikan catatan positif mengenai keaktifan dan etika belajar ${childName} di kelas.`,
      timestamp: "2 hari lalu",
      icon: "📝",
      read: true,
    },
  ]);

  const handleMarkAll = () => {
    setNotices((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleToggle = (id: string) => {
    setNotices((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#1557D6] text-xs font-bold mb-2">
            <Bell className="w-3.5 h-3.5" />
            <span>Pemberitahuan & Notifikasi</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Pusat Notifikasi Orang Tua
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Pembaruan tugas baru, nilai yang telah dinilai, dan catatan pengajar.
          </p>
        </div>

        <button
          onClick={handleMarkAll}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#667085] hover:text-[#172033] text-xs font-bold border border-[#E7EAF0] transition-colors cursor-pointer"
        >
          <CheckCheck className="w-4 h-4" />
          <span>Tandai Semua Dibaca</span>
        </button>
      </div>

      {/* Notifications List */}
      {notices.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 border border-[#E7EAF0] text-center max-w-md mx-auto space-y-2">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
          <h3 className="text-sm font-bold text-[#172033]">
            Tidak Ada Notifikasi Baru
          </h3>
          <p className="text-xs text-[#667085]">
            Semua pembaruan aktivitas anak akan langsung muncul di halaman ini.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notices.map((notif) => (
            <div
              key={notif.id}
              onClick={() => handleToggle(notif.id)}
              className={`p-4 sm:p-5 rounded-3xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                notif.read
                  ? "bg-white border-[#E7EAF0]"
                  : "bg-blue-50/40 border-blue-200 ring-1 ring-blue-500/15"
              }`}
            >
              <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 text-base">
                {notif.icon}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h3 className="text-xs sm:text-sm font-bold text-[#172033] truncate">
                    {notif.title}
                  </h3>
                  <span className="text-[10px] text-[#667085] shrink-0">
                    {notif.timestamp}
                  </span>
                </div>
                <p className="text-xs text-[#667085] leading-relaxed">
                  {notif.message}
                </p>
              </div>

              {!notif.read && (
                <div className="w-2.5 h-2.5 rounded-full bg-[#1557D6] shrink-0 mt-2" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
