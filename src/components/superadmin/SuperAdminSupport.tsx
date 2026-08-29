import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  HelpCircle,
  MessageSquare,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus,
  X,
} from "lucide-react";

export const SuperAdminSupport: React.FC = () => {
  const { supportTickets, updateSupportTicket, showToast } = useApp();

  return (
    <div className="space-y-6 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
            PUSAT BANTUAN & TIKET
          </span>
          <span className="text-xs text-slate-500 font-semibold">
            Support Desk Ekosistem
          </span>
        </div>
        <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
          Layanan Pelanggan & Tiket Kendala Pengguna
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Tindak lanjuti pertanyaan kendala teknis dan administrasi akun siswa/guru secara cepat.
        </p>
      </div>

      {/* TICKETS LIST */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] shadow-xs overflow-hidden">
        {supportTickets.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs">
            <HelpCircle className="w-8 h-8 mx-auto text-slate-300 mb-2" />
            <p className="font-semibold">Belum ada tiket bantuan masuk.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {supportTickets.map((t) => (
              <div key={t.id} className="p-4 hover:bg-slate-50 flex items-center justify-between gap-4 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{t.subject}</span>
                    <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
                      t.status === "OPEN" ? "bg-amber-50 text-amber-700" :
                      t.status === "IN_PROGRESS" ? "bg-blue-50 text-blue-700" :
                      "bg-emerald-50 text-emerald-700"
                    }`}>
                      {t.status}
                    </span>
                  </div>
                  <div className="text-slate-500 mt-0.5">{t.message}</div>
                  <div className="text-[10px] text-slate-400 font-mono mt-1">
                    Oleh: {t.user_name} ({t.user_email})
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {t.status !== "RESOLVED" && (
                    <button
                      onClick={() => {
                        updateSupportTicket(t.id, { status: "RESOLVED" });
                        showToast("Tiket ditandai selesai.");
                      }}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                    >
                      Selesaikan
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
