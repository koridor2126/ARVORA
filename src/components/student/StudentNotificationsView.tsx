import React from "react";
import { useApp } from "../../context/AppContext";
import {
  Bell,
  CheckCircle2,
  Award,
  FileText,
  Clock,
  Sparkles,
  CheckCheck,
} from "lucide-react";

export const StudentNotificationsView: React.FC = () => {
  const {
    inAppNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
  } = useApp();

  return (
    <div className="space-y-6 pb-24 md:pb-12 max-w-4xl mx-auto select-none">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-800 p-6 sm:p-8 text-white shadow-md">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-xs mb-3">
              <Bell className="w-3.5 h-3.5" />
              <span>Pusat Notifikasi</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Pemberitahuan & Aktivitas Belajar
            </h1>
            <p className="text-sm text-blue-100 mt-1 max-w-xl">
              Pengingat tugas, pengumuman nilai, kuis, dan pencapaian level belajarmu.
            </p>
          </div>

          <button
            onClick={markAllNotificationsAsRead}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-all backdrop-blur-xs cursor-pointer shrink-0"
          >
            <CheckCheck className="w-4 h-4" />
            Tandai Semua Dibaca
          </button>
        </div>
      </div>

      {/* Notifications List */}
      {inAppNotifications.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-[#E7EAF0] p-8">
          <Bell className="w-10 h-10 text-[#9CA3AF] mx-auto mb-2" />
          <h3 className="text-base font-bold text-[#172033]">Tidak ada notifikasi baru</h3>
          <p className="text-xs text-[#667085] mt-1">
            Semua aktivitas belajar terupdate akan langsung masuk ke sini.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {inAppNotifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => markNotificationAsRead(notif.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                notif.read
                  ? "bg-white border-[#E7EAF0]"
                  : "bg-blue-50/50 border-blue-200 ring-1 ring-blue-100"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E7EAF0] flex items-center justify-center text-lg shrink-0 shadow-2xs">
                  {notif.icon || "🔔"}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs sm:text-sm font-bold text-[#172033]">
                      {notif.title}
                    </h4>
                    {!notif.read && (
                      <span className="w-2 h-2 rounded-full bg-[#1557D6] shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-[#667085] leading-relaxed">
                    {notif.message}
                  </p>
                  <span className="text-[10px] text-[#9CA3AF] block pt-1">
                    {notif.timestamp}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
