import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Calendar,
  Clock,
  User,
  BookOpen,
  MapPin,
  Sparkles,
  ChevronRight,
} from "lucide-react";

interface ScheduleItem {
  id: string;
  timeSlot: string;
  subject: string;
  teacherName: string;
  room: string;
  status: "ongoing" | "upcoming" | "finished";
}

const SCHEDULE_DATA: Record<string, ScheduleItem[]> = {
  Senin: [
    {
      id: "sch_1",
      timeSlot: "07:00 - 08:30",
      subject: "Matematika",
      teacherName: "Budi Santoso, S.Pd.",
      room: "Ruang Kelas 8-A",
      status: "finished",
    },
    {
      id: "sch_2",
      timeSlot: "08:30 - 10:00",
      subject: "Bahasa Indonesia",
      teacherName: "Siti Rahmawati, M.Pd.",
      room: "Ruang Kelas 8-A",
      status: "ongoing",
    },
    {
      id: "sch_3",
      timeSlot: "10:30 - 12:00",
      subject: "Ilmu Pengetahuan Alam (IPA)",
      teacherName: "Dr. Hendra Wijaya",
      room: "Lab Sains Terpadu",
      status: "upcoming",
    },
  ],
  Selasa: [
    {
      id: "sch_4",
      timeSlot: "07:00 - 08:30",
      subject: "Bahasa Inggris",
      teacherName: "Dewi Lestari, S.Pd.",
      room: "Ruang Kelas 8-A",
      status: "upcoming",
    },
    {
      id: "sch_5",
      timeSlot: "08:30 - 10:00",
      subject: "Ilmu Pengetahuan Sosial (IPS)",
      teacherName: "Ahmad Fauzi, M.Pd.",
      room: "Ruang Kelas 8-A",
      status: "upcoming",
    },
    {
      id: "sch_6",
      timeSlot: "10:30 - 12:00",
      subject: "Informatika & Komputasi",
      teacherName: "Rian Pratama, S.Kom.",
      room: "Lab Komputer 1",
      status: "upcoming",
    },
  ],
  Rabu: [
    {
      id: "sch_7",
      timeSlot: "07:00 - 08:30",
      subject: "Pendidikan Pancasila",
      teacherName: "Nurul Hidayah, S.Pd.",
      room: "Ruang Kelas 8-A",
      status: "upcoming",
    },
    {
      id: "sch_8",
      timeSlot: "08:30 - 10:00",
      subject: "Matematika",
      teacherName: "Budi Santoso, S.Pd.",
      room: "Ruang Kelas 8-A",
      status: "upcoming",
    },
    {
      id: "sch_9",
      timeSlot: "10:30 - 12:00",
      subject: "Pendidikan Agama & Budi Pekerti",
      teacherName: "Ust. M. Ridwan, S.Ag.",
      room: "Musholla / Kelas",
      status: "upcoming",
    },
  ],
  Kamis: [
    {
      id: "sch_10",
      timeSlot: "07:00 - 08:30",
      subject: "Ilmu Pengetahuan Alam (IPA)",
      teacherName: "Dr. Hendra Wijaya",
      room: "Lab Sains",
      status: "upcoming",
    },
    {
      id: "sch_11",
      timeSlot: "08:30 - 10:00",
      subject: "Seni Budaya & Prakarya",
      teacherName: "Kartika Sari, S.Sn.",
      room: "Ruang Kesenian",
      status: "upcoming",
    },
  ],
  Jumat: [
    {
      id: "sch_12",
      timeSlot: "07:00 - 08:30",
      subject: "Pendidikan Jasmani (PJOK)",
      teacherName: "Bambang Pamungkas, S.Pd.",
      room: "Lapangan Olahraga",
      status: "upcoming",
    },
    {
      id: "sch_13",
      timeSlot: "08:30 - 10:00",
      subject: "Bimbingan Konseling (BK)",
      teacherName: "Sri Wahyuni, M.Psi.",
      room: "Ruang BK",
      status: "upcoming",
    },
  ],
};

export const StudentScheduleView: React.FC = () => {
  const { studentProfile, school } = useApp();
  const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
  const [selectedDay, setSelectedDay] = useState("Senin");

  const todaySchedule = SCHEDULE_DATA[selectedDay] || [];

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-700 to-sky-800 p-6 sm:p-8 text-white shadow-md">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-xs mb-3">
              <Calendar className="w-3.5 h-3.5" />
              <span>Jadwal Pelajaran Resmi</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Jadwal Kelas & Sesi Tatap Muka
            </h1>
            <p className="text-sm text-blue-100 mt-1 max-w-xl">
              {school.name} • Tahun Ajaran {school.academic_year || "2026/2027 Ganjil"}
            </p>
          </div>
        </div>
      </div>

      {/* Day Selector Buttons */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedDay === day
                ? "bg-[#1557D6] text-white shadow-xs"
                : "bg-white text-[#4B5563] hover:bg-slate-100 border border-[#E7EAF0]"
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Schedule Items */}
      <div className="space-y-3.5">
        {todaySchedule.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-[#E7EAF0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-blue-300 transition-all shadow-2xs"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg text-[11px] font-black bg-blue-50 text-blue-700 border border-blue-200">
                  {item.timeSlot}
                </span>
                {item.status === "ongoing" && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800 animate-pulse">
                    ● Sedang Berlangsung
                  </span>
                )}
              </div>

              <h3 className="text-base font-bold text-[#172033]">
                {item.subject}
              </h3>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#667085]">
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-[#1557D6]" />
                  {item.teacherName}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  {item.room}
                </span>
              </div>
            </div>

            <div className="shrink-0 flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-2 sm:pt-0 border-[#F2F4F7]">
              <span className="text-xs font-semibold text-[#667085]">
                {item.status === "finished" ? "Selesai" : item.status === "ongoing" ? "Aktif" : "Mendatang"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
