import React, { useState } from "react";
import {
  BookOpen,
  TrendingUp,
  Award,
  Download,
  Calendar,
  CheckCircle2,
  AlertCircle,
  FileText,
  UserCheck,
} from "lucide-react";
import { ClassStudent } from "../../types";

interface ParentAcademicViewProps {
  activeChild: ClassStudent | null;
  onOpenPairModal: () => void;
  schoolName: string;
}

export const ParentAcademicView: React.FC<ParentAcademicViewProps> = ({
  activeChild,
  onOpenPairModal,
  schoolName,
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState<string>("Tengah Semester Ganjil 2026/2027");

  if (!activeChild) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E7EAF0] shadow-xs text-center flex flex-col items-center justify-center max-w-xl mx-auto space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 text-[#1557D6] flex items-center justify-center">
          <BookOpen className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-base font-bold text-[#172033] mb-1.5">
            Belum Ada Data Anak Terhubung
          </h2>
          <p className="text-xs text-[#667085] leading-relaxed max-w-md">
            Silakan hubungkan akun ananda terlebih dahulu untuk melihat rekapitulasi nilai rapor akademik.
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

  const base = activeChild.average_score || 85;

  const academicReports = [
    {
      subject: "Matematika",
      teacher: "Budi Santoso, S.Pd.",
      formatif: Math.round(base - 2),
      tugas: Math.round(base - 1),
      uts: Math.round(base - 4),
      uas: Math.round(base - 2),
      nilaiAkhir: Math.round(base - 2),
      predikat: "A (Sangat Baik)",
      keterangan: "Sangat menguasai konsep aljabar dan geometri, sangat aktif di kelas.",
    },
    {
      subject: "Bahasa Indonesia",
      teacher: "Siti Rahmawati, M.Pd.",
      formatif: Math.round(base + 4),
      tugas: Math.round(base + 5),
      uts: Math.round(base + 3),
      uas: Math.round(base + 5),
      nilaiAkhir: Math.round(base + 4),
      predikat: "A (Sangat Baik)",
      keterangan: "Memiliki daya literasi tinggi dan kemampuan komunikasi lisan sangat tertata.",
    },
    {
      subject: "IPA / Sains",
      teacher: "Ahmad Fauzi, S.Si.",
      formatif: Math.round(base),
      tugas: Math.round(base - 1),
      uts: Math.round(base + 2),
      uas: Math.round(base - 1),
      nilaiAkhir: Math.round(base),
      predikat: "A (Sangat Baik)",
      keterangan: "Sangat teliti dalam kegiatan pengamatan laboratorium dan laporan praktikum.",
    },
    {
      subject: "Bahasa Inggris",
      teacher: "Dewi Lestari, S.Pd.",
      formatif: Math.round(base + 3),
      tugas: Math.round(base + 2),
      uts: Math.round(base + 1),
      uas: Math.round(base + 2),
      nilaiAkhir: Math.round(base + 2),
      predikat: "A (Sangat Baik)",
      keterangan: "Lancar dalam speaking dan penguasaan kosa kata percakapan sehari-hari.",
    },
    {
      subject: "Pendidikan Pancasila",
      teacher: "Nurul Hidayah, S.Pd.",
      formatif: Math.round(base + 4),
      tugas: Math.round(base + 6),
      uts: Math.round(base + 3),
      uas: Math.round(base + 4),
      nilaiAkhir: Math.round(base + 4),
      predikat: "A (Sangat Baik)",
      keterangan: "Menunjukkan sikap toleransi, gotong royong, dan kedisiplinan yang sangat baik.",
    },
    {
      subject: "IPS",
      teacher: "Hendra Wijaya, S.Pd.",
      formatif: Math.round(base + 1),
      tugas: Math.round(base + 2),
      uts: Math.round(base),
      uas: Math.round(base + 1),
      nilaiAkhir: Math.round(base + 1),
      predikat: "A (Sangat Baik)",
      keterangan: "Aktif dalam diskusi studi kasus fenomena sosial dan geografi nasional.",
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#1557D6] text-xs font-bold mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Rekapitulasi Nilai & Rapor</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Laporan Nilai Rapor {activeChild.full_name}
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            {activeChild.class_name} • {schoolName || "SMP ARVORA Nusantara"} • Kurikulum Merdeka
          </p>
        </div>

        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="p-2.5 rounded-xl border border-[#E7EAF0] text-xs font-bold text-[#172033] bg-[#F7F9FC] focus:bg-white transition-colors cursor-pointer"
        >
          <option value="Tengah Semester Ganjil 2026/2027">Tengah Semester Ganjil 2026/2027</option>
          <option value="Akhir Semester Genap 2025/2026">Akhir Semester Genap 2025/2026</option>
        </select>
      </div>

      {/* Catatan Wali Kelas */}
      <div className="bg-white rounded-3xl p-6 border border-blue-100 bg-gradient-to-r from-blue-50/60 to-indigo-50/60 shadow-xs flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
          <UserCheck className="w-6 h-6" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-sm font-bold text-[#172033]">
              Catatan Evaluasi Wali Kelas ({activeChild.class_name})
            </h3>
            <span className="px-2 py-0.5 rounded-md bg-white text-[#1557D6] text-[10px] font-bold border border-blue-200">
              Resmi
            </span>
          </div>
          <p className="text-xs text-[#172033] leading-relaxed italic">
            "Ananda {activeChild.full_name} menunjukkan ketekunan belajar dan kematangan sikap yang sangat membanggakan sepanjang periode ini. Konsistensi dalam menyelesaikan tugas mandiri serta partisipasi aktif di ruang kelas patut dipertahankan."
          </p>
          <div className="text-[11px] text-[#667085] mt-2 font-semibold">
            — Budi Santoso, S.Pd. (Wali Kelas)
          </div>
        </div>
      </div>

      {/* Academic Table */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] shadow-xs overflow-hidden">
        <div className="p-5 border-b border-[#E7EAF0] flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#172033]">
              Tabel Nilai & Asesmen Capaian
            </h2>
            <p className="text-xs text-[#667085]">
              Kriteria Ketercapaian Tujuan Pembelajaran (KKTP = 75)
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
            Rata-rata: {base} / 100
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F7F9FC] border-b border-[#E7EAF0] text-[#667085] font-bold">
                <th className="p-3.5 pl-5">Mata Pelajaran</th>
                <th className="p-3.5 text-center">Formatif</th>
                <th className="p-3.5 text-center">Tugas</th>
                <th className="p-3.5 text-center">STS</th>
                <th className="p-3.5 text-center">SAS</th>
                <th className="p-3.5 text-center">Nilai Akhir</th>
                <th className="p-3.5 text-center">Predikat</th>
                <th className="p-3.5 pr-5">Catatan Capaian Kompetensi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7EAF0]">
              {academicReports.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#F7F9FC]/70 transition-colors">
                  <td className="p-3.5 pl-5 font-bold text-[#172033]">
                    <div>{row.subject}</div>
                    <div className="text-[10px] text-[#667085] font-normal">{row.teacher}</div>
                  </td>
                  <td className="p-3.5 text-center text-[#172033] font-medium">{row.formatif}</td>
                  <td className="p-3.5 text-center text-[#172033] font-medium">{row.tugas}</td>
                  <td className="p-3.5 text-center text-[#172033] font-medium">{row.uts}</td>
                  <td className="p-3.5 text-center text-[#172033] font-medium">{row.uas}</td>
                  <td className="p-3.5 text-center font-black text-[#1557D6]">{row.nilaiAkhir}</td>
                  <td className="p-3.5 text-center">
                    <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 font-bold text-[10px] border border-emerald-200">
                      {row.predikat}
                    </span>
                  </td>
                  <td className="p-3.5 pr-5 text-[#667085] max-w-xs leading-relaxed">
                    {row.keterangan}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
