import React from "react";
import { useApp } from "../../context/AppContext";
import {
  Bell,
  CheckCircle2,
  Trash2,
  Clock,
  Sparkles,
} from "lucide-react";

export const SuperAdminNotifications: React.FC = () => {
  const { inAppNotifications, markAllNotificationsAsRead, showToast } = useApp();

  return (
    <div className="space-y-6 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
              NOTIFIKASI SISTEM
            </span>
            <span className="text-xs text-slate-500 font-semibold">
              In-App Dispatch Center
            </span>
          </div>
          <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
            Log Notifikasi & Pemberitahuan Real-Time
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Daftar notifikasi aktivitas penting seperti verifikasi transfer dan progres belajar.
          </p>
        </div>

        <button
          onClick={() => {
            markAllNotificationsAsRead();
            showToast("Semua notifikasi ditandai telah dibaca.");
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors shrink-0 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Tandai Semua Dibaca</span>
        </button>
      </div>

      {/* NOTIFICATIONS LIST */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] shadow-xs divide-y divide-slate-100 overflow-hidden">
        {inAppNotifications.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs">
            <Bell className="w-8 h-8 mx-auto text-slate-300 mb-2" />
            <p className="font-semibold">Belum ada notifikasi sistem.</p>
          </div>
        ) : (
          inAppNotifications.map((n) => (
            <div key={n.id} className="p-4 hover:bg-slate-50 transition-colors flex items-start gap-3">
              <span className="text-xl">{n.icon || "🔔"}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-bold text-slate-900 truncate">{n.title}</h4>
                  <span className="text-[10px] text-slate-400 font-mono shrink-0">{n.timestamp}</span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{n.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
