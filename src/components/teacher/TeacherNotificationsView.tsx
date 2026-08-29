import React from "react";
import {
  Bell,
  CheckCircle2,
  FileCheck,
  Brain,
  Megaphone,
  Clock,
  Trash2,
} from "lucide-react";
import { StudentSubmission } from "../../types";

interface TeacherNotificationsViewProps {
  submissions: StudentSubmission[];
  showToast: (msg: string) => void;
}

export const TeacherNotificationsView: React.FC<TeacherNotificationsViewProps> = ({
  submissions,
  showToast,
}) => {
  const pendingSubmissions = submissions.filter((s) => s.status === "Belum Dinilai");

  const notificationItems = [
    ...pendingSubmissions.map((sub) => ({
      id: `notif_sub_${sub.id}`,
      title: "Pengumpulan Tugas Baru Masuk",
      desc: `${sub.student_name} telah mengumpulkan tugas di kelas ${sub.class_name}.`,
      time: "Baru saja",
      type: "submission",
      icon: FileCheck,
      color: "text-blue-600 bg-blue-50",
    })),
    {
      id: "notif_system_1",
      title: "Kurikulum & Bank Soal Terupdate",
      desc: "Bank soal Kurikulum Merdeka Fase D telah diperbarui dengan referensi asesmen nasional.",
      time: "Hari ini",
      type: "system",
      icon: Brain,
      color: "text-purple-600 bg-purple-50",
    },
    {
      id: "notif_system_2",
      title: "Pengingat Jadwal Mengajar",
      desc: "Sesi tatap muka kelas rombel binaan Anda dijadwalkan tepat waktu.",
      time: "Kemarin",
      type: "schedule",
      icon: Clock,
      color: "text-emerald-600 bg-emerald-50",
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold mb-2">
            <Bell className="w-3.5 h-3.5" />
            <span>Pusat Notifikasi Edukatif</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Pemberitahuan & Aktivitas Kelas
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Semua notifikasi pengumpulan tugas siswa, pengumuman sekolah, dan jadwal ajar Anda.
          </p>
        </div>

        <button
          onClick={() => showToast("Semua notifikasi telah ditandai dibaca.")}
          className="text-xs font-bold text-[#1557D6] hover:underline cursor-pointer"
        >
          Tandai Semua Dibaca
        </button>
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        {notificationItems.map((n) => {
          const Icon = n.icon;
          return (
            <div
              key={n.id}
              className="bg-white rounded-3xl p-5 border border-[#E7EAF0] shadow-xs hover:border-blue-300 transition-all flex items-start gap-4"
            >
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${n.color}`}
              >
                <Icon className="w-5 h-5" />
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-bold text-[#172033]">
                    {n.title}
                  </h3>
                  <span className="text-[10px] text-[#98A2B3] shrink-0">{n.time}</span>
                </div>
                <p className="text-xs text-[#667085] leading-relaxed">{n.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
