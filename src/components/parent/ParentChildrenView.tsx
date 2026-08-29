import React, { useState } from "react";
import {
  Users,
  Link2,
  Unlink,
  CheckCircle2,
  BarChart3,
  FileText,
  Award,
  Sparkles,
  School,
  ArrowRight,
  AlertTriangle,
  Flame,
  Plus,
} from "lucide-react";
import { ClassStudent } from "../../types";
import { StudentGirl3DAvatar } from "../student/StudentVisuals";

interface ParentChildrenViewProps {
  linkedStudents: ClassStudent[];
  activeChildId: string;
  onSelectChild: (studentId: string) => void;
  onOpenPairModal: () => void;
  onUnpairChild: (studentId: string) => void;
  onNavigateTab: (tabId: string) => void;
  schoolName: string;
}

export const ParentChildrenView: React.FC<ParentChildrenViewProps> = ({
  linkedStudents,
  activeChildId,
  onSelectChild,
  onOpenPairModal,
  onUnpairChild,
  onNavigateTab,
  schoolName,
}) => {
  const [confirmUnpairId, setConfirmUnpairId] = useState<string | null>(null);

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#1557D6] text-xs font-bold mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>Manajemen Anak Terhubung</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Daftar Akun Anak Saya
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Kelola akun putra/putri Anda yang terhubung dengan ARVORA untuk memantau capaian belajar.
          </p>
        </div>

        <button
          onClick={onOpenPairModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#1557D6] hover:bg-[#1146B0] text-white text-xs font-bold shadow-sm transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Hubungkan Anak Baru</span>
        </button>
      </div>

      {/* Empty State if no child */}
      {linkedStudents.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E7EAF0] shadow-xs text-center flex flex-col items-center justify-center max-w-xl mx-auto space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 text-[#1557D6] flex items-center justify-center">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#172033] mb-1.5">
              Belum Ada Anak yang Terhubung
            </h2>
            <p className="text-xs text-[#667085] leading-relaxed max-w-md">
              Gunakan kode pairing yang tercantum pada profil anak atau tanyakan pada Wali Kelas untuk menghubungkan akun.
            </p>
          </div>
          <button
            onClick={onOpenPairModal}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#1557D6] hover:bg-[#1146B0] text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
          >
            <Link2 className="w-4 h-4" />
            <span>Hubungkan Anak Sekarang</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {linkedStudents.map((child) => {
            const isSelected = child.student_id === activeChildId || child.id === activeChildId;
            const progress = child.average_score
              ? Math.min(100, Math.round(child.average_score))
              : 82;

            return (
              <div
                key={child.id || child.student_id}
                className={`bg-white rounded-3xl p-5 sm:p-6 border transition-all flex flex-col justify-between shadow-xs ${
                  isSelected
                    ? "border-[#1557D6] ring-2 ring-[#1557D6]/20 bg-blue-50/10"
                    : "border-[#E7EAF0] hover:border-blue-200"
                }`}
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-200 overflow-hidden flex items-center justify-center shrink-0 shadow-2xs">
                        <StudentGirl3DAvatar className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-[#172033]">
                            {child.full_name}
                          </h3>
                          {isSelected && (
                            <span className="px-2 py-0.5 rounded-full bg-blue-100 text-[#1557D6] text-[10px] font-bold">
                              Aktif Terpilih
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#667085] flex items-center gap-1.5 mt-0.5">
                          <span className="font-semibold text-[#172033]">{child.class_name || "Kelas VIII"}</span>
                          <span>•</span>
                          <span>NISN: {child.nisn || "3048921"}</span>
                        </p>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 flex items-center gap-1 shrink-0">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Terhubung</span>
                    </span>
                  </div>

                  {/* School & Academic Info */}
                  <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] space-y-2 mb-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#667085]">Sekolah:</span>
                      <span className="font-semibold text-[#172033]">{schoolName || "SMP ARVORA Nusantara"}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#667085]">Kode Pairing:</span>
                      <span className="font-mono font-bold text-[#1557D6] bg-white px-2 py-0.5 rounded border border-[#E7EAF0]">
                        {child.pairing_code || "ARV-8A-4821"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#667085]">Rata-rata Nilai:</span>
                      <span className="font-bold text-emerald-600">{child.average_score || 85} / 100</span>
                    </div>
                  </div>

                  {/* Quick Metrics */}
                  <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                    <div className="p-2.5 rounded-xl bg-white border border-[#E7EAF0]">
                      <div className="text-[10px] text-[#667085]">Progress</div>
                      <div className="text-xs font-bold text-[#172033] mt-0.5">{progress}%</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-[#E7EAF0]">
                      <div className="text-[10px] text-[#667085]">Streak</div>
                      <div className="text-xs font-bold text-rose-600 mt-0.5">7 Hari 🔥</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-[#E7EAF0]">
                      <div className="text-[10px] text-[#667085]">Lencana</div>
                      <div className="text-xs font-bold text-amber-600 mt-0.5">6 Badge 🏆</div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2 pt-3 border-t border-[#E7EAF0]/80">
                  <div className="flex items-center gap-2">
                    {!isSelected ? (
                      <button
                        onClick={() => onSelectChild(child.student_id)}
                        className="flex-1 py-2.5 px-3 rounded-xl bg-[#1557D6] hover:bg-[#1146B0] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer text-center"
                      >
                        Pilih Profil Ini
                      </button>
                    ) : (
                      <button
                        onClick={() => onNavigateTab("beranda")}
                        className="flex-1 py-2.5 px-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#1557D6] text-xs font-bold border border-blue-200 transition-colors cursor-pointer text-center"
                      >
                        Lihat Beranda Anak
                      </button>
                    )}
                    <button
                      onClick={() => {
                        onSelectChild(child.student_id);
                        onNavigateTab("perkembangan");
                      }}
                      className="py-2.5 px-3 rounded-xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#172033] text-xs font-bold border border-[#E7EAF0] transition-colors cursor-pointer"
                      title="Lihat Rapor Akademik"
                    >
                      <BarChart3 className="w-4 h-4" />
                    </button>
                  </div>

                  {confirmUnpairId === child.student_id ? (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs space-y-2">
                      <p className="text-rose-900 font-semibold">
                        Yakin ingin memutuskan tautan dengan {child.full_name}?
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            onUnpairChild(child.student_id);
                            setConfirmUnpairId(null);
                          }}
                          className="flex-1 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold transition-colors cursor-pointer"
                        >
                          Ya, Lepaskan
                        </button>
                        <button
                          onClick={() => setConfirmUnpairId(null)}
                          className="flex-1 py-1.5 rounded-lg bg-white border border-[#E7EAF0] text-[#667085] font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          Batal
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmUnpairId(child.student_id)}
                      className="w-full py-1.5 text-center text-[11px] font-semibold text-[#667085] hover:text-rose-600 transition-colors cursor-pointer"
                    >
                      Lepaskan Tautan Akun
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
