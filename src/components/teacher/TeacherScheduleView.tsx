import React, { useState } from "react";
import {
  Calendar,
  Clock,
  Plus,
  Layers,
  MapPin,
  CheckCircle2,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import { EcosystemClass } from "../../types";

interface TeacherScheduleViewProps {
  assignedClasses: EcosystemClass[];
  teacherSubject: string;
  onOpenClassWorkspace: (classId: string) => void;
  showToast: (msg: string) => void;
}

export const TeacherScheduleView: React.FC<TeacherScheduleViewProps> = ({
  assignedClasses,
  teacherSubject,
  onOpenClassWorkspace,
  showToast,
}) => {
  const [selectedDay, setSelectedDay] = useState("Senin");

  const daysOfWeek = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];

  // Generate dynamic schedules for each day based on assigned classes
  const schedulesByDay: Record<string, any[]> = {
    Senin: assignedClasses.slice(0, 2).map((cls, idx) => ({
      id: `sch_sen_${cls.id}`,
      time: idx === 0 ? "07:30 - 09:00" : "09:30 - 11:00",
      classId: cls.id,
      className: cls.name,
      subject: teacherSubject || cls.subject || "Matematika",
      room: `Ruang Kelas ${cls.name}`,
      topic: "Pertemuan Tatap Muka Kurikulum Merdeka",
      status: "Selesai",
    })),
    Selasa: assignedClasses.slice(1, 3).map((cls, idx) => ({
      id: `sch_sel_${cls.id}`,
      time: idx === 0 ? "08:00 - 09:30" : "10:00 - 11:30",
      classId: cls.id,
      className: cls.name,
      subject: teacherSubject || cls.subject || "Matematika",
      room: `Ruang Kelas ${cls.name}`,
      topic: "Eksplorasi Konsep & Latihan Soal",
      status: "Aktif",
    })),
    Rabu: assignedClasses.slice(0, 1).map((cls) => ({
      id: `sch_rab_${cls.id}`,
      time: "08:00 - 09:30",
      classId: cls.id,
      className: cls.name,
      subject: teacherSubject || cls.subject || "Matematika",
      room: `Ruang Kelas ${cls.name}`,
      topic: "Asesmen Formatif & Diskusi Kelompok",
      status: "Mendatang",
    })),
    Kamis: assignedClasses.slice(2, 4).map((cls, idx) => ({
      id: `sch_kam_${cls.id}`,
      time: idx === 0 ? "07:30 - 09:00" : "10:00 - 11:30",
      classId: cls.id,
      className: cls.name,
      subject: teacherSubject || cls.subject || "Matematika",
      room: `Ruang Kelas ${cls.name}`,
      topic: "Pendampingan Remedial & Pengayaan",
      status: "Mendatang",
    })),
    Jumat: assignedClasses.slice(0, 1).map((cls) => ({
      id: `sch_jum_${cls.id}`,
      time: "07:30 - 09:00",
      classId: cls.id,
      className: cls.name,
      subject: teacherSubject || cls.subject || "Matematika",
      room: `Ruang Kelas ${cls.name}`,
      topic: "Refleksi Mingguan & Kuis Ceria",
      status: "Mendatang",
    })),
  };

  const currentDaySchedules = schedulesByDay[selectedDay] || [];

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#1557D6] text-xs font-bold mb-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>Jadwal Mengajar Mingguan</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Agenda & Jadwal Tatap Muka
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Jadwal mengajar dan sesi pembelajaran kelas yang ditugaskan kepada Anda.
          </p>
        </div>
      </div>

      {/* Day Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {daysOfWeek.map((day) => {
          const count = (schedulesByDay[day] || []).length;
          const isActive = selectedDay === day;
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                isActive
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-white border border-[#E7EAF0] text-[#667085] hover:bg-[#F7F9FC] hover:text-[#172033]"
              }`}
            >
              <span>{day}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  isActive ? "bg-white/20 text-white" : "bg-[#F7F9FC] text-[#667085]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Schedule Items / Empty State */}
      {currentDaySchedules.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-[#E7EAF0] text-center max-w-md mx-auto space-y-3">
          <div className="w-14 h-14 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <Clock className="w-7 h-7" />
          </div>
          <h3 className="text-sm font-bold text-[#172033]">
            Tidak ada jadwal mengajar pada hari {selectedDay}.
          </h3>
          <p className="text-xs text-[#667085]">
            Gunakan waktu luang untuk memeriksa tugas masuk atau menyusun modul ajar baru bersama Mentor AI.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {currentDaySchedules.map((sch) => (
            <div
              key={sch.id}
              className="bg-white rounded-3xl p-5 border border-[#E7EAF0] shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="px-3.5 py-2 rounded-2xl bg-blue-50 border border-blue-200 text-blue-700 font-bold text-xs flex flex-col items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 mb-1 text-blue-600" />
                  <span>{sch.time}</span>
                </div>

                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-blue-600 uppercase bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                      Rombel {sch.className}
                    </span>
                    <span className="text-[11px] text-[#667085] flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#98A2B3]" />
                      <span>{sch.room}</span>
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[#172033]">
                    {sch.subject} — {sch.topic}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
                <button
                  onClick={() => onOpenClassWorkspace(sch.classId)}
                  className="px-3.5 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-600 text-[#1557D6] hover:text-white text-xs font-bold transition-all cursor-pointer"
                >
                  Buka Ruang Kelas
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
