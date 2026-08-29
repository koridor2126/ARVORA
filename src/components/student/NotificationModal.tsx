import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { X, Bell, CheckCheck, Sparkles, Trophy, Calendar, Award } from "lucide-react";

export const NotificationModal: React.FC = () => {
  const {
    isNotificationModalOpen,
    setIsNotificationModalOpen,
    inAppNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    setActiveTab,
  } = useApp();

  const [activeFilter, setActiveFilter] = useState<"all" | "unread">("all");

  if (!isNotificationModalOpen) return null;

  const filteredNotifs = inAppNotifications.filter((n) => {
    if (activeFilter === "unread") return !n.read;
    return true;
  });

  const getNotifIcon = (type: string, fallback: string) => {
    switch (type) {
      case "level_up":
        return <Trophy className="w-5 h-5 text-amber-500" />;
      case "badge":
        return <Award className="w-5 h-5 text-purple-500" />;
      case "challenge":
        return <Sparkles className="w-5 h-5 text-blue-500" />;
      case "reminder":
        return <Calendar className="w-5 h-5 text-emerald-500" />;
      default:
        return <span className="text-lg">{fallback}</span>;
    }
  };

  const handleNotificationClick = (notifId: string, type: string) => {
    markNotificationAsRead(notifId);
    if (type === "badge") {
      setIsNotificationModalOpen(false);
      setActiveTab("prestasi");
    } else if (type === "challenge") {
      setIsNotificationModalOpen(false);
      setActiveTab("belajar");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold">Pusat Notifikasi</h3>
              <p className="text-[11px] text-white/80">Pemberitahuan aktivitas & pencapaian</p>
            </div>
          </div>
          <button
            onClick={() => setIsNotificationModalOpen(false)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filters and Actions */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeFilter === "all"
                  ? "bg-blue-600 text-white shadow-2xs"
                  : "bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              Semua ({inAppNotifications.length})
            </button>
            <button
              onClick={() => setActiveFilter("unread")}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeFilter === "unread"
                  ? "bg-blue-600 text-white shadow-2xs"
                  : "bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              Belum Dibaca ({inAppNotifications.filter((n) => !n.read).length})
            </button>
          </div>

          <button
            onClick={markAllNotificationsAsRead}
            className="text-[11px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            <span>Tandai Semua</span>
          </button>
        </div>

        {/* List */}
        <div className="p-4 overflow-y-auto space-y-2.5 flex-1">
          {filteredNotifs.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <Bell className="w-10 h-10 mx-auto text-slate-300 mb-2 opacity-50" />
              <p className="text-xs font-semibold">Tidak ada notifikasi saat ini</p>
            </div>
          ) : (
            filteredNotifs.map((notif) => (
              <div
                key={notif.id}
                onClick={() => handleNotificationClick(notif.id, notif.type)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 relative ${
                  !notif.read
                    ? "bg-blue-50/50 border-blue-200 hover:bg-blue-50"
                    : "bg-white border-slate-100 hover:bg-slate-50 opacity-80"
                }`}
              >
                <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-center shrink-0 shadow-2xs">
                  {getNotifIcon(notif.type, notif.icon)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <h4
                      className={`text-xs font-bold truncate ${
                        !notif.read ? "text-slate-900 font-extrabold" : "text-slate-700"
                      }`}
                    >
                      {notif.title}
                    </h4>
                    <span className="text-[10px] text-slate-400 shrink-0">
                      {notif.timestamp}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {notif.message}
                  </p>
                </div>

                {!notif.read && (
                  <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0 self-center" />
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
          <button
            onClick={() => setIsNotificationModalOpen(false)}
            className="w-full py-2 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
