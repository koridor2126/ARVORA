import React, { useState } from "react";
import {
  TrendingUp,
  BarChart3,
  BookOpen,
  Award,
  Download,
  Calendar,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Sparkles,
  ArrowUpRight,
  ChevronRight,
  Filter,
} from "lucide-react";
import { ClassStudent } from "../../types";

interface ParentProgressViewProps {
  activeChild: ClassStudent | null;
  onOpenPairModal: () => void;
  onNavigateTab: (tabId: string) => void;
  schoolName: string;
}

export const ParentProgressView: React.FC<ParentProgressViewProps> = ({
  activeChild,
  onOpenPairModal,
  onNavigateTab,
  schoolName,
}) => {
  const [selectedSemester, setSelectedSemester] = useState<string>("Ganjil 2026/2027");
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  if (!activeChild) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E7EAF0] shadow-xs text-center flex flex-col items-center justify-center max-w-xl mx-auto space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 text-[#1557D6] flex items-center justify-center">
          <BarChart3 className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-base font-bold text-[#172033] mb-1.5">
            Belum Ada Data Anak Terhubung
          </h2>
          <p className="text-xs text-[#667085] leading-relaxed max-w-md">
            Silakan hubungkan akun ananda terlebih dahulu untuk melihat perkembangan akademik dan rapor nilai.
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

  const baseScore = activeChild.average_score || 85;

  const subjectProgress = [
    {
      code: "MTK",
      name: "Matematika",
      teacher: "Budi Santoso, S.Pd.",
      score: Math.min(100, Math.round(baseScore - 3)),
      kkm: 75,
      progress: 82,
      trend: "+4.2%",
      category: "Kuat",
      topics: ["Teorema Pythagoras", "Sistem Persamaan Linier", "Lingkaran & Garis Singgung"],
      strengths: "Memahami pemodelan rumus aljabar secara sangat baik",
      guidance: "Tingkatkan ketelitian saat mengerjakan soal cerita panjang",
    },
    {
      code: "BIN",
      name: "Bahasa Indonesia",
      teacher: "Siti Rahmawati, M.Pd.",
      score: Math.min(100, Math.round(baseScore + 5)),
      kkm: 75,
      progress: 90,
      trend: "+5.1%",
      category: "Sangat Kuat",
      topics: ["Teks Laporan Hasil Observasi", "Teks Eksplanasi", "Resensi Buku Fiksi"],
      strengths: "Kemampuan analisis struktur bahasa dan kosa kata sangat kaya",
      guidance: "Pertahankan konsistensi latihan menulis artikel ilmiah populer",
    },
    {
      code: "IPA",
      name: "Ilmu Pengetahuan Alam (IPA)",
      teacher: "Ahmad Fauzi, S.Si.",
      score: Math.min(100, Math.round(baseScore - 1)),
      kkm: 75,
      progress: 85,
      trend: "+2.8%",
      category: "Kuat",
      topics: ["Sistem Pencernaan Manusia", "Hukum Newton", "Ekosistem & Bioteknologi"],
      strengths: "Sangat antusias pada pengamatan eksperimen praktikum",
      guidance: "Perlu penguatan pada konsep perhitungan daya dan kalor",
    },
    {
      code: "BIG",
      name: "Bahasa Inggris",
      teacher: "Dewi Lestari, S.Pd.",
      score: Math.min(100, Math.round(baseScore + 2)),
      kkm: 75,
      progress: 88,
      trend: "+3.5%",
      category: "Kuat",
      topics: ["Recount Text", "Simple Past & Present Perfect", "Oral Presentation"],
      strengths: "Pelafalan (pronunciation) dan pemahaman teks bacaan sangat lancar",
      guidance: "Tingkatkan penguasaan grammar irregular verbs",
    },
    {
      code: "IPS",
      name: "Ilmu Pengetahuan Sosial (IPS)",
      teacher: "Hendra Wijaya, S.Pd.",
      score: Math.min(100, Math.round(baseScore + 1)),
      kkm: 75,
      progress: 86,
      trend: "+1.9%",
      category: "Kuat",
      topics: ["Keragaman Sosial Budaya", "Kondisi Geografis Nusantara", "Kegiatan Ekonomi"],
      strengths: "Daya ingat terhadap peristiwa sejarah dan geografi sangat baik",
      guidance: "Ajak diskusi berita ekonomi aktual keluarga secara sederhana",
    },
    {
      code: "PKN",
      name: "Pendidikan Pancasila",
      teacher: "Nurul Hidayah, S.Pd.",
      score: Math.min(100, Math.round(baseScore + 4)),
      kkm: 75,
      progress: 92,
      trend: "+4.0%",
      category: "Sangat Kuat",
      topics: ["Penerapan Sila Pancasila", "Norma & Keadilan", "Bhinneka Tunggal Ika"],
      strengths: "Penerapan etika, empati, dan musyawarah sangat teladan",
      guidance: "Pertahankan budi pekerti luhur di lingkungan rumah dan sekolah",
    },
  ];

  const handleDownloadReport = () => {
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
    }, 4000);
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold mb-2">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Laporan Perkembangan Akademik</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Perkembangan Belajar {activeChild.full_name}
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            {activeChild.class_name} • {schoolName || "SMP ARVORA Nusantara"} • Kurikulum Merdeka
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
            className="p-2.5 rounded-xl border border-[#E7EAF0] text-xs font-bold text-[#172033] bg-[#F7F9FC] focus:bg-white transition-colors cursor-pointer"
          >
            <option value="Ganjil 2026/2027">Semester Ganjil 2026/2027</option>
            <option value="Genap 2025/2026">Semester Genap 2025/2026</option>
          </select>

          <button
            onClick={handleDownloadReport}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1146B0] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Unduh Rapor PDF</span>
          </button>
        </div>
      </div>

      {downloadSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Rapor digital ananda {activeChild.full_name} ({selectedSemester}) siap diunduh.</span>
          </div>
          <span className="text-[11px] text-emerald-700 underline cursor-pointer">Buka Berkas</span>
        </div>
      )}

      {/* Summary Score Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-md">
          <div className="text-xs font-semibold text-blue-100 mb-1">
            Rata-rata Nilai Keseluruhan
          </div>
          <div className="text-3xl sm:text-4xl font-black mb-2">
            {baseScore} <span className="text-sm font-semibold opacity-80">/ 100</span>
          </div>
          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 text-xs font-bold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Meningkat +3.4% dari bulan lalu</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs">
          <div className="text-xs font-bold text-[#667085] mb-1">
            Status Kelulusan KKTP
          </div>
          <div className="text-2xl font-black text-emerald-600 mb-2">
            100% Tuntas
          </div>
          <p className="text-xs text-[#667085] leading-relaxed">
            Semua 6 mata pelajaran berada di atas Kriteria Ketercapaian Tujuan Pembelajaran (KKTP = 75).
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs">
          <div className="text-xs font-bold text-[#667085] mb-1">
            Evaluasi Karakter Pancasila
          </div>
          <div className="text-2xl font-black text-purple-600 mb-2">
            Sangat Berkembang
          </div>
          <p className="text-xs text-[#667085] leading-relaxed">
            Menunjukkan kemandirian belajar, gotong royong, dan nalar kritis yang konsisten.
          </p>
        </div>
      </div>

      {/* Subject Performance List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-base font-bold text-[#172033]">
            Rincian Capaian Per Mata Pelajaran
          </h2>
          <span className="text-xs text-[#667085]">
            6 Mata Pelajaran Utama
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {subjectProgress.map((subj, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E7EAF0] shadow-xs space-y-4"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded-md bg-blue-100 text-[#1557D6] text-[10px] font-bold">
                      {subj.code}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-[#172033]">
                      {subj.name}
                    </h3>
                  </div>
                  <p className="text-[11px] text-[#667085]">
                    Pengajar: {subj.teacher}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xl font-black text-[#172033]">
                    {subj.score} <span className="text-xs text-[#667085]">/ 100</span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600">
                    {subj.trend}
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#667085]">Ketuntasan Materi</span>
                  <span className="font-bold text-[#172033]">{subj.progress}%</span>
                </div>
                <div className="w-full bg-[#E7EAF0] h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#1557D6] h-full rounded-full"
                    style={{ width: `${subj.progress}%` }}
                  />
                </div>
              </div>

              {/* Pedagogical Guidance for Parents */}
              <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] text-xs space-y-2">
                <div>
                  <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide block">
                    ✨ Area Penguasaan Tinggi:
                  </span>
                  <p className="text-[11px] text-[#172033] mt-0.5 leading-relaxed">
                    {subj.strengths}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wide block">
                    💡 Rekomendasi Pendampingan Orang Tua:
                  </span>
                  <p className="text-[11px] text-[#667085] mt-0.5 leading-relaxed">
                    {subj.guidance}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
