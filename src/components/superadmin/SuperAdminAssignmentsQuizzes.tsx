import React from "react";
import { useApp } from "../../context/AppContext";
import {
  FileCheck,
  BookOpen,
  CheckCircle2,
  Calendar,
  Layers,
  Award,
} from "lucide-react";

export const SuperAdminAssignmentsQuizzes: React.FC = () => {
  const { assignments, quizzesExams } = useApp();

  return (
    <div className="space-y-6 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
            TUGAS & KUIS EKOSISTEM
          </span>
          <span className="text-xs text-slate-500 font-semibold">
            Bank Soal & Asesmen Nasional
          </span>
        </div>
        <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
          Pengawasan Asesmen, Tugas & Ujian Ekosistem
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Monitoring distribusi bank soal kuis, kepatuhan kurikulum, dan rekapitulasi penilaian.
        </p>
      </div>

      {/* METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-xs font-bold text-slate-500 uppercase">Total Tugas Terdistribusi</div>
          <div className="text-3xl font-extrabold text-slate-900 mt-2 font-display">{assignments.length}</div>
          <div className="text-[11px] text-slate-500 mt-1">Tugas kurikulum aktif di seluruh kelas</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-xs font-bold text-slate-500 uppercase">Total Kuis & Tryout</div>
          <div className="text-3xl font-extrabold text-purple-700 mt-2 font-display">{quizzesExams.length}</div>
          <div className="text-[11px] text-slate-500 mt-1">Bank soal evaluasi terstandarisasi</div>
        </div>
      </div>

      {/* ASSIGNMENTS LIST */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] shadow-xs p-5 space-y-3">
        <h3 className="text-sm font-bold text-slate-900 font-display">Daftar Asesmen Aktif</h3>
        {assignments.length === 0 ? (
          <div className="py-8 text-center text-slate-400 text-xs">Belum ada data tugas.</div>
        ) : (
          <div className="divide-y divide-slate-100 text-xs">
            {assignments.map((a) => (
              <div key={a.id} className="py-3 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900">{a.title}</div>
                  <div className="text-[11px] text-slate-500">{a.subject} • Kelas {a.class_name}</div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#1557D6]">
                  Tenggat: {a.due_date}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
