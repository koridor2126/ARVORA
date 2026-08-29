import React, { useState } from "react";
import {
  CheckSquare,
  Calendar,
  Save,
  CheckCircle2,
  Clock,
  AlertCircle,
  Users,
} from "lucide-react";
import { ClassStudent, EcosystemClass } from "../../types";

interface TeacherAttendanceViewProps {
  students: ClassStudent[];
  assignedClasses: EcosystemClass[];
  showToast: (msg: string) => void;
}

export const TeacherAttendanceView: React.FC<TeacherAttendanceViewProps> = ({
  students,
  assignedClasses,
  showToast,
}) => {
  const [selectedClassId, setSelectedClassId] = useState<string>(
    assignedClasses.length > 0 ? assignedClasses[0].id : ""
  );
  const [attendanceDate, setAttendanceDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const classStudents = students.filter((s) => s.class_id === selectedClassId);

  // Status map: studentId -> 'Hadir' | 'Izin' | 'Sakit' | 'Alpa'
  const [attendanceStatus, setAttendanceStatus] = useState<Record<string, "Hadir" | "Izin" | "Sakit" | "Alpa">>({});

  const getStatus = (studentId: string) => attendanceStatus[studentId] || "Hadir";

  const handleStatusChange = (studentId: string, status: "Hadir" | "Izin" | "Sakit" | "Alpa") => {
    setAttendanceStatus((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleSaveAttendance = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(`Presensi kehadiran tanggal ${attendanceDate} berhasil disimpan.`);
  };

  const hadirCount = classStudents.filter((s) => getStatus(s.id) === "Hadir").length;
  const izinCount = classStudents.filter((s) => getStatus(s.id) === "Izin").length;
  const sakitCount = classStudents.filter((s) => getStatus(s.id) === "Sakit").length;
  const alpaCount = classStudents.filter((s) => getStatus(s.id) === "Alpa").length;

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold mb-2">
            <CheckSquare className="w-3.5 h-3.5" />
            <span>Presensi Harian Rombel</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Pencatatan Kehadiran Siswa
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Catat kehadiran peserta didik per sesi tatap muka dan pantau persentase kehadiran kelas.
          </p>
        </div>

        {classStudents.length > 0 && (
          <button
            onClick={handleSaveAttendance}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer shrink-0"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Presensi Hari Ini</span>
          </button>
        )}
      </div>

      {/* Class and Date Selectors */}
      <div className="flex flex-col sm:flex-row gap-3">
        <select
          value={selectedClassId}
          onChange={(e) => setSelectedClassId(e.target.value)}
          className="flex-1 px-4 py-2.5 bg-white border border-[#E7EAF0] rounded-2xl text-xs font-bold text-[#172033] focus:outline-none focus:border-teal-600"
        >
          {assignedClasses.map((cls) => (
            <option key={cls.id} value={cls.id}>
              Rombel {cls.name} ({cls.subject || "Matematika"})
            </option>
          ))}
        </select>

        <input
          type="date"
          value={attendanceDate}
          onChange={(e) => setAttendanceDate(e.target.value)}
          className="px-4 py-2.5 bg-white border border-[#E7EAF0] rounded-2xl text-xs font-bold text-[#172033] focus:outline-none focus:border-teal-600"
        />
      </div>

      {/* Summary KPI */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-center">
          <p className="text-[10px] font-bold uppercase">Hadir</p>
          <p className="text-xl font-bold mt-0.5">{hadirCount}</p>
        </div>
        <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-800 text-center">
          <p className="text-[10px] font-bold uppercase">Izin</p>
          <p className="text-xl font-bold mt-0.5">{izinCount}</p>
        </div>
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-center">
          <p className="text-[10px] font-bold uppercase">Sakit</p>
          <p className="text-xl font-bold mt-0.5">{sakitCount}</p>
        </div>
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-center">
          <p className="text-[10px] font-bold uppercase">Alpa / Tanpa Ket.</p>
          <p className="text-xl font-bold mt-0.5">{alpaCount}</p>
        </div>
      </div>

      {/* Student Attendance List / Empty State */}
      {classStudents.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-[#E7EAF0] text-center max-w-md mx-auto space-y-3">
          <div className="w-14 h-14 rounded-3xl bg-teal-50 text-teal-600 flex items-center justify-center mx-auto">
            <Users className="w-7 h-7" />
          </div>
          <h3 className="text-sm font-bold text-[#172033]">
            Belum ada siswa di kelas ini.
          </h3>
          <p className="text-xs text-[#667085]">
            Daftarkan siswa terlebih dahulu ke rombel kelas yang bersangkutan.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-3">
          {classStudents.map((s, idx) => {
            const currentStat = getStatus(s.id);
            return (
              <div
                key={s.id}
                className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 text-center text-xs font-bold text-[#98A2B3]">
                    {idx + 1}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center text-xs font-bold">
                    {s.full_name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#172033]">{s.full_name}</h4>
                    <p className="text-[10px] text-[#667085]">NISN: {s.nisn || "-"}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 self-end sm:self-center">
                  {(["Hadir", "Izin", "Sakit", "Alpa"] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => handleStatusChange(s.id, st)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        currentStat === st
                          ? st === "Hadir"
                            ? "bg-emerald-600 text-white shadow-xs"
                            : st === "Izin"
                            ? "bg-blue-600 text-white shadow-xs"
                            : st === "Sakit"
                            ? "bg-amber-500 text-white shadow-xs"
                            : "bg-rose-600 text-white shadow-xs"
                          : "bg-white border border-[#E7EAF0] text-[#667085] hover:bg-slate-100"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
