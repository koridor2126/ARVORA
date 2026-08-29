import React from "react";
import {
  Users,
  Mail,
  Phone,
  BookOpen,
  Calendar,
  Clock,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { ClassStudent } from "../../types";

interface ParentTeachersViewProps {
  activeChild: ClassStudent | null;
}

export const ParentTeachersView: React.FC<ParentTeachersViewProps> = ({
  activeChild,
}) => {
  const teachers = [
    {
      id: "t1",
      name: "Budi Santoso, S.Pd.",
      nip: "19820415 200801 1 005",
      subject: "Matematika",
      role: "Wali Kelas VIII-A & Guru Matematika",
      isHomeroom: true,
      consultation: "Senin & Kamis (13.00 - 15.00 WIB)",
      phone: "+62 812-3456-7801",
      email: "budi.santoso@smp-arvora.sch.id",
    },
    {
      id: "t2",
      name: "Siti Rahmawati, M.Pd.",
      nip: "19850620 201001 2 012",
      subject: "Bahasa Indonesia",
      role: "Guru Bahasa Indonesia",
      isHomeroom: false,
      consultation: "Selasa (10.00 - 12.00 WIB)",
      phone: "+62 813-9876-5432",
      email: "siti.rahmawati@smp-arvora.sch.id",
    },
    {
      id: "t3",
      name: "Ahmad Fauzi, S.Si.",
      nip: "19900311 201502 1 008",
      subject: "Ilmu Pengetahuan Alam (IPA)",
      role: "Guru IPA & Koordinator Lab",
      isHomeroom: false,
      consultation: "Rabu (13.00 - 15.00 WIB)",
      phone: "+62 821-4567-8901",
      email: "ahmad.fauzi@smp-arvora.sch.id",
    },
    {
      id: "t4",
      name: "Dewi Lestari, S.Pd.",
      nip: "19920825 201803 2 004",
      subject: "Bahasa Inggris",
      role: "Guru Bahasa Inggris",
      isHomeroom: false,
      consultation: "Jumat (08.30 - 10.30 WIB)",
      phone: "+62 856-7890-1234",
      email: "dewi.lestari@smp-arvora.sch.id",
    },
    {
      id: "t5",
      name: "Nurul Hidayah, S.Pd.",
      nip: "19871104 201201 2 009",
      subject: "Pendidikan Pancasila & BK",
      role: "Guru BK / Konseling Siswa",
      isHomeroom: false,
      consultation: "Setiap Hari Kerja (Dengan Janji)",
      phone: "+62 818-0987-6543",
      email: "nurul.hidayah@smp-arvora.sch.id",
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold mb-2">
          <Users className="w-3.5 h-3.5" />
          <span>Direktori Pengajar & Wali Kelas</span>
        </div>
        <h1 className="text-xl font-bold text-[#172033]">
          Daftar Guru Pengajar {activeChild ? activeChild.class_name : "Kelas"}
        </h1>
        <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
          Jadwal konsultasi perkembangan belajar anak bersama bapak/ibu pendidik sekolah.
        </p>
      </div>

      {/* Teachers List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {teachers.map((t) => (
          <div
            key={t.id}
            className={`bg-white rounded-3xl p-5 sm:p-6 border shadow-xs flex flex-col justify-between space-y-4 ${
              t.isHomeroom
                ? "border-blue-300 ring-2 ring-blue-500/15 bg-gradient-to-br from-white to-blue-50/20"
                : "border-[#E7EAF0]"
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#1557D6] text-[10px] font-bold border border-blue-100">
                  {t.subject}
                </span>
                {t.isHomeroom && (
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold shadow-2xs">
                    ★ Wali Kelas
                  </span>
                )}
              </div>

              <h3 className="text-base font-bold text-[#172033]">
                {t.name}
              </h3>
              <p className="text-xs text-[#667085] font-mono mt-0.5">
                NIP: {t.nip}
              </p>
              <p className="text-xs text-[#172033] font-medium mt-1">
                {t.role}
              </p>
            </div>

            {/* Contact & Consultation Schedule */}
            <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] text-xs space-y-2">
              <div className="flex items-center gap-2 text-[#667085]">
                <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Konsultasi: <strong className="text-[#172033]">{t.consultation}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-[#667085]">
                <Mail className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span className="truncate">{t.email}</span>
              </div>
              <div className="flex items-center gap-2 text-[#667085]">
                <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{t.phone}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
