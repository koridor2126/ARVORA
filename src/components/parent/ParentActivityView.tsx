import React, { useState } from "react";
import {
  Clock,
  Calendar,
  BookOpen,
  Bot,
  FileText,
  Flame,
  Award,
  CheckCircle2,
  TrendingUp,
  Filter,
} from "lucide-react";
import { ClassStudent } from "../../types";

interface ParentActivityViewProps {
  activeChild: ClassStudent | null;
  onOpenPairModal: () => void;
}

export const ParentActivityView: React.FC<ParentActivityViewProps> = ({
  activeChild,
  onOpenPairModal,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>("semua");

  if (!activeChild) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E7EAF0] shadow-xs text-center flex flex-col items-center justify-center max-w-xl mx-auto space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 text-[#1557D6] flex items-center justify-center">
          <Clock className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-base font-bold text-[#172033] mb-1.5">
            Belum Ada Data Anak Terhubung
          </h2>
          <p className="text-xs text-[#667085] leading-relaxed max-w-md">
            Silakan hubungkan akun ananda terlebih dahulu untuk melihat catatan log aktivitas belajar.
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

  const weeklyStreakDays = [
    { day: "Sen", date: "24 Aug", minutes: 50, active: true },
    { day: "Sel", date: "25 Aug", minutes: 45, active: true },
    { day: "Rab", date: "26 Aug", minutes: 60, active: true },
    { day: "Kam", date: "27 Aug", minutes: 40, active: true },
    { day: "Jum", date: "28 Aug", minutes: 55, active: true },
    { day: "Sab", date: "29 Aug", minutes: 35, active: true },
    { day: "Min", date: "30 Aug", minutes: 45, active: true },
  ];

  const activityLogs = [
    {
      id: "1",
      date: "Hari Ini, 14:20 WIB",
      type: "latihan",
      subject: "Matematika",
      title: "Latihan Mandiri: Teorema Pythagoras & Segitiga",
      duration: "25 menit",
      score: "10/10 Soal Benar",
      icon: BookOpen,
      color: "bg-blue-50 text-blue-600 border-blue-200",
    },
    {
      id: "2",
      date: "Hari Ini, 10:15 WIB",
      type: "materi",
      subject: "Bahasa Indonesia",
      title: "Membaca Modul: Struktur Teks Laporan Hasil Observasi",
      duration: "20 menit",
      score: "Selesai 100%",
      icon: BookOpen,
      color: "bg-purple-50 text-purple-600 border-purple-200",
    },
    {
      id: "3",
      date: "Kemarin, 19:30 WIB",
      type: "ai",
      subject: "IPA / Sains",
      title: "Tanya Jawab Mentor AI: Proses Fotosintesis Terang & Gelap",
      duration: "15 menit",
      score: "4 Pertanyaan Terjawab",
      icon: Bot,
      color: "bg-indigo-50 text-indigo-600 border-indigo-200",
    },
    {
      id: "4",
      date: "27 Aug, 16:45 WIB",
      type: "tugas",
      subject: "Bahasa Inggris",
      title: "Mengunggah Draft Tugas: Recount Text Holiday Experience",
      duration: "30 menit",
      score: "Terkirim ke Guru",
      icon: FileText,
      color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    },
    {
      id: "5",
      date: "26 Aug, 20:10 WIB",
      type: "latihan",
      subject: "IPA / Sains",
      title: "Kuis Harian: Hukum Newton I, II, dan III",
      duration: "20 menit",
      score: "Nilai 90",
      icon: Award,
      color: "bg-amber-50 text-amber-600 border-amber-200",
    },
  ];

  const filteredLogs = activityLogs.filter((log) => {
    if (activeFilter === "semua") return true;
    return log.type === activeFilter;
  });

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold mb-2">
          <Clock className="w-3.5 h-3.5" />
          <span>Riwayat & Konsistensi Belajar</span>
        </div>
        <h1 className="text-xl font-bold text-[#172033]">
          Aktivitas Belajar Ananda {activeChild.full_name}
        </h1>
        <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
          Pantau durasi belajar mandiri, frekuensi latihan, dan konsistensi harian ananda.
        </p>
      </div>

      {/* Weekly Streak Card */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#172033]">
                Konsistensi Belajar Mingguan (7 Hari Berturut-turut)
              </h2>
              <p className="text-[11px] text-[#667085]">
                Rata-rata 47 menit setiap hari
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold">
            🔥 Streak Aktif
          </span>
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-2 pt-2">
          {weeklyStreakDays.map((item, idx) => (
            <div
              key={idx}
              className="p-3 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] text-center flex flex-col items-center justify-between gap-1.5"
            >
              <span className="text-[10px] font-bold text-[#667085]">{item.day}</span>
              <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-[#172033]">{item.minutes}m</span>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto">
        {[
          { id: "semua", label: "Semua Aktivitas" },
          { id: "latihan", label: "Latihan & Kuis" },
          { id: "materi", label: "Membaca Materi" },
          { id: "ai", label: "Mentor AI" },
          { id: "tugas", label: "Pengumpulan Tugas" },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setActiveFilter(f.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              activeFilter === f.id
                ? "bg-[#1557D6] text-white shadow-2xs"
                : "bg-white border border-[#E7EAF0] text-[#667085] hover:bg-[#F7F9FC] hover:text-[#172033]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Activity Timeline List */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E7EAF0] shadow-xs space-y-4">
        <h2 className="text-sm font-bold text-[#172033]">
          Log Riwayat Pembelajaran
        </h2>

        <div className="space-y-3">
          {filteredLogs.map((log) => {
            const Icon = log.icon;
            return (
              <div
                key={log.id}
                className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] hover:bg-white hover:border-blue-200 transition-all flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${log.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded-md bg-blue-100 text-[#1557D6] text-[10px] font-bold">
                        {log.subject}
                      </span>
                      <span className="text-[10px] text-[#667085]">{log.date}</span>
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#172033]">
                      {log.title}
                    </div>
                    <div className="text-[11px] text-[#667085] mt-0.5">
                      Durasi belajar: <strong>{log.duration}</strong> • Hasil: <strong className="text-emerald-700">{log.score}</strong>
                    </div>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 shrink-0">
                  Tuntas
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
