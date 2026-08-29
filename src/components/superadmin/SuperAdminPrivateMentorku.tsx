import React from "react";
import { Lock, Sparkles, Video, Users, Calendar } from "lucide-react";

export const SuperAdminPrivateMentorku: React.FC = () => {
  return (
    <div className="space-y-6 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
            FITUR MENDATANG (COMING SOON)
          </span>
          <span className="text-xs text-slate-500 font-semibold">
            Modul Bimbingan Belajar 1-on-1
          </span>
        </div>
        <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
          Private Online (Mentorku)
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Layanan bimbingan belajar privat eksklusif 1-on-1 langsung bersama tutor ahli ARVORA.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-[#E7EAF0] shadow-xs p-12 text-center max-w-xl mx-auto space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-purple-500 to-indigo-500 text-white flex items-center justify-center mx-auto shadow-md">
          <Sparkles className="w-8 h-8" />
        </div>

        <h3 className="text-lg font-bold text-slate-900 font-display">
          Segera Hadir: Private Online Mentoring
        </h3>

        <p className="text-xs text-slate-600 leading-relaxed">
          Fitur ini akan menghubungkan siswa langsung dengan mentor bersertifikasi melalui sesi video tatap muka interaktif, penjadwalan fleksibel, dan modul bimbingan terpersonalisasi.
        </p>

        <div className="pt-4 flex justify-center gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Video className="w-4 h-4 text-purple-600" />
            <span>Interactive Video</span>
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4 text-[#1557D6]" />
            <span>1-on-1 Session</span>
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4 text-emerald-600" />
            <span>Smart Scheduling</span>
          </span>
        </div>
      </div>
    </div>
  );
};
