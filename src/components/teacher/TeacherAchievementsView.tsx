import React, { useState } from "react";
import {
  Award,
  Star,
  Plus,
  Users,
  Search,
  Sparkles,
  CheckCircle2,
  X,
} from "lucide-react";
import { ClassStudent, EcosystemClass } from "../../types";

interface TeacherAchievementsViewProps {
  students: ClassStudent[];
  assignedClasses: EcosystemClass[];
  showToast: (msg: string) => void;
}

export const TeacherAchievementsView: React.FC<TeacherAchievementsViewProps> = ({
  students,
  assignedClasses,
  showToast,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState(
    students.length > 0 ? students[0].id : ""
  );
  const [badgeTitle, setBadgeTitle] = useState("Bintang Ketekunan Belajar");
  const [badgeDesc, setBadgeDesc] = useState("Menunjukkan dedikasi tinggi dalam menyelesaikan tugas tepat waktu.");

  const [awardedList, setAwardedList] = useState<{ id: string; studentName: string; className: string; title: string; desc: string; date: string }[]>([
    {
      id: "aw_1",
      studentName: students.length > 0 ? students[0].full_name : "Siswa Teladan",
      className: students.length > 0 ? students[0].class_name : "Kelas VIII",
      title: "⭐ Bintang Pemecah Masalah",
      desc: "Menyelesaikan tantangan konsep matematika dengan akurasi sempurna.",
      date: "Hari ini",
    },
  ]);

  const handleAwardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const st = students.find((s) => s.id === selectedStudentId);
    if (!st) return;

    setAwardedList((prev) => [
      {
        id: `aw_${Date.now()}`,
        studentName: st.full_name,
        className: st.class_name,
        title: `⭐ ${badgeTitle}`,
        desc: badgeDesc,
        date: "Baru saja",
      },
      ...prev,
    ]);

    setIsModalOpen(false);
    showToast(`Apresiasi penghargaan berhasil diberikan kepada ${st.full_name}.`);
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold mb-2">
            <Award className="w-3.5 h-3.5" />
            <span>Pemberian Apresiasi & Motivasi</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Prestasi & Bintang Penghargaan Siswa
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Beri penghargaan lencana bintang kepada siswa yang menunjukkan ketekunan dan kemajuan belajar luar biasa.
          </p>
        </div>

        {students.length > 0 && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md transition-all cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Beri Apresiasi Baru</span>
          </button>
        )}
      </div>

      {/* Awards Grid / Empty State */}
      {awardedList.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-[#E7EAF0] text-center max-w-md mx-auto space-y-3">
          <div className="w-14 h-14 rounded-3xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
            <Award className="w-7 h-7" />
          </div>
          <h3 className="text-sm font-bold text-[#172033]">
            Belum ada apresiasi yang diberikan.
          </h3>
          <p className="text-xs text-[#667085]">
            Apresiasi usaha positif peserta didik untuk menumbuhkan motivasi intrinsik belajar mereka.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {awardedList.map((aw) => (
            <div
              key={aw.id}
              className="bg-white rounded-3xl p-5 border border-[#E7EAF0] shadow-xs hover:border-amber-300 transition-all space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Star className="w-5 h-5 fill-amber-500" />
                </div>
                <span className="text-[10px] text-[#667085]">{aw.date}</span>
              </div>

              <div>
                <span className="text-[10px] font-bold text-amber-700 uppercase bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                  {aw.className}
                </span>
                <h3 className="text-sm font-bold text-[#172033] mt-1.5">
                  {aw.title}
                </h3>
                <p className="text-xs font-semibold text-blue-600 mt-0.5">
                  Penerima: {aw.studentName}
                </p>
                <p className="text-[11px] text-[#667085] mt-1 line-clamp-2">
                  {aw.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Give Award Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E7EAF0] pb-3">
              <h2 className="text-base font-bold text-[#172033]">
                Beri Apresiasi Bintang Siswa
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F7F9FC] flex items-center justify-center text-[#667085]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAwardSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-[#172033]">Pilih Siswa</label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-amber-500"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.full_name} ({s.class_name})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#172033]">Nama Apresiasi / Lencana</label>
                <input
                  type="text"
                  required
                  value={badgeTitle}
                  onChange={(e) => setBadgeTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#172033]">Alasan & Pujian Edukatif</label>
                <textarea
                  rows={3}
                  required
                  value={badgeDesc}
                  onChange={(e) => setBadgeDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-amber-500 resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#F7F9FC] text-[#667085] font-bold text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-xs"
                >
                  Kirim Penghargaan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
