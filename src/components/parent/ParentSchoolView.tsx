import React from "react";
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Building,
  Calendar,
  UserCheck,
  ShieldCheck,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { School, ClassStudent } from "../../types";

interface ParentSchoolViewProps {
  school: School;
  activeChild: ClassStudent | null;
}

export const ParentSchoolView: React.FC<ParentSchoolViewProps> = ({
  school,
  activeChild,
}) => {
  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold mb-2">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Informasi Lembaga Sekolah</span>
        </div>
        <h1 className="text-xl font-bold text-[#172033]">
          {school.name || "SMP ARVORA Nusantara"}
        </h1>
        <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
          Profil resmi sekolah tempat putra/putri Anda menempuh pendidikan.
        </p>
      </div>

      {/* School Main Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Identitas Sekolah */}
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1557D6] flex items-center justify-center">
              <Building className="w-5 h-5" />
            </div>
            <h2 className="text-sm font-bold text-[#172033]">
              Identitas & Akreditasi
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#F7F9FC]">
              <span className="text-[#667085]">NPSN Sekolah:</span>
              <strong className="text-[#172033] font-mono">{school.npsn || "20104821"}</strong>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#F7F9FC]">
              <span className="text-[#667085]">Status Akreditasi:</span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                Akreditasi A (Unggul)
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#F7F9FC]">
              <span className="text-[#667085]">Kurikulum yang Diterapkan:</span>
              <strong className="text-[#172033]">Kurikulum Merdeka Mandiri Berbagi</strong>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#F7F9FC]">
              <span className="text-[#667085]">Kepala Sekolah:</span>
              <strong className="text-[#172033]">Dr. Ir. H. Bambang Soediro, M.Pd.</strong>
            </div>
          </div>
        </div>

        {/* Informasi Kontak & Lokasi */}
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <h2 className="text-sm font-bold text-[#172033]">
              Alamat & Layanan Kontak
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-[#F7F9FC] space-y-1">
              <span className="text-[#667085] block">Alamat Kampus:</span>
              <strong className="text-[#172033] block leading-relaxed">
                {school.address || "Jl. Pendidikan Nasional No. 45, Kebayoran Baru, Jakarta Selatan"}
              </strong>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#F7F9FC]">
              <span className="text-[#667085]">Telepon Layanan TU:</span>
              <strong className="text-[#172033]">{school.phone || "(021) 7892-3456"}</strong>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#F7F9FC]">
              <span className="text-[#667085]">Email Resmi:</span>
              <strong className="text-[#172033]">{school.email || "info@smp-arvora.sch.id"}</strong>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#F7F9FC]">
              <span className="text-[#667085]">Jam Layanan Orang Tua:</span>
              <strong className="text-[#172033]">Senin - Jumat, 07.30 - 15.30 WIB</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Rombel & Kelas Ananda */}
      {activeChild && (
        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#172033]">
                Informasi Rombel & Wali Kelas Ananda
              </h2>
              <p className="text-[11px] text-[#667085]">
                {activeChild.full_name} terdaftar pada data pokok pendidikan (Dapodik)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <span className="text-[#667085] block mb-1">Kelas Aktif:</span>
              <strong className="text-base text-[#172033]">{activeChild.class_name || "Kelas VIII-A"}</strong>
            </div>
            <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <span className="text-[#667085] block mb-1">Wali Kelas:</span>
              <strong className="text-base text-[#172033]">Budi Santoso, S.Pd.</strong>
            </div>
            <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <span className="text-[#667085] block mb-1">Tahun Ajaran & Semester:</span>
              <strong className="text-base text-[#172033]">2026/2027 • Ganjil</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
