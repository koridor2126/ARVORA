import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { EducationLevel, Subject } from "../../types";
import {
  GraduationCap,
  BookOpen,
  Layers,
  FileQuestion,
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  Sparkles,
} from "lucide-react";
import { INITIAL_SUBJECTS } from "../../data/mockData";

export const SuperAdminEducationManager: React.FC = () => {
  const { showToast } = useApp();
  const [activeLevel, setActiveLevel] = useState<EducationLevel>("smp");

  const levelTabs: { id: EducationLevel; label: string; range: string; desc: string }[] = [
    { id: "paud_tk", label: "PAUD / TK", range: "Usia 4 - 6 Tahun", desc: "Fondasi bermain sambil belajar, motorik & kognitif dasar" },
    { id: "sd", label: "SD / MI", range: "Kelas 1 - 6", desc: "Literasi, numerasi, pembiasaan karakter & ilmu pengetahuan dasar" },
    { id: "smp", label: "SMP / MTs", range: "Kelas 7 - 9", desc: "Konsep mendalam IPA, IPS, Matematika & Bahasa" },
    { id: "sma", label: "SMA / SMK", range: "Kelas 10 - 12", desc: "Peminatan Sains, Sosial, Kejuruan & persiapan PTN/Karir" },
  ];

  const subjectsForLevel = INITIAL_SUBJECTS.filter(
    (s) => s.education_level === activeLevel
  );

  return (
    <div className="space-y-6 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
              MANAJEMEN PENDIDIKAN
            </span>
            <span className="text-xs text-slate-500 font-semibold">
              Kurikulum Nasional Terisolasi
            </span>
          </div>
          <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
            Struktur Jenjang, Mata Pelajaran & Modul Belajar
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Pastikan materi PAUD, SD, SMP, dan SMA terisolasi murni sesuai standar Kurikulum Merdeka.
          </p>
        </div>

        <button
          onClick={() => showToast("✓ Modul pembuatan mata pelajaran baru aktif.")}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-2xs transition-colors shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Mata Pelajaran</span>
        </button>
      </div>

      {/* LEVEL SELECTOR TABS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {levelTabs.map((tab) => {
          const isActive = activeLevel === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveLevel(tab.id)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                isActive
                  ? "bg-gradient-to-br from-blue-50 to-indigo-50 border-[#1557D6] ring-2 ring-[#1557D6]/20 shadow-xs"
                  : "bg-white border-[#E7EAF0] hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs font-extrabold ${isActive ? "text-[#1557D6]" : "text-slate-900"}`}>
                  {tab.label}
                </span>
                <GraduationCap className={`w-4 h-4 ${isActive ? "text-[#1557D6]" : "text-slate-400"}`} />
              </div>
              <div className="text-[11px] font-semibold text-slate-500 mt-1">{tab.range}</div>
              <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{tab.desc}</div>
            </button>
          );
        })}
      </div>

      {/* SUBJECTS & MODULES CATALOG */}
      <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 font-display">
              Daftar Mata Pelajaran Jenjang {activeLevel.toUpperCase()}
            </h3>
            <p className="text-xs text-slate-500">
              {subjectsForLevel.length} Mata Pelajaran terdaftar dalam kurikulum ini
            </p>
          </div>
        </div>

        {subjectsForLevel.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-xs border border-dashed border-slate-200 rounded-2xl">
            Belum ada mata pelajaran untuk jenjang ini.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {subjectsForLevel.map((subject) => (
              <div
                key={subject.id}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-xs transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="w-5 h-5 text-[#1557D6]" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{subject.name}</h4>
                      <span className="text-[10px] text-slate-500 font-mono">{subject.id}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-[#1557D6] uppercase">
                    {subject.grade}
                  </span>
                </div>

                <p className="text-[11px] text-slate-600 line-clamp-2">
                  {subject.description}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px]">
                  <span className="text-slate-500 font-semibold">
                    {subject.total_chapters || 0} Bab Materi
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => showToast(`Edit materi ${subject.name}`)}
                      className="p-1 rounded-md text-blue-600 hover:bg-blue-50"
                      title="Edit Materi"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
