import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Sliders,
  Save,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Shield,
} from "lucide-react";
import { DEFAULT_PLATFORM_SETTINGS } from "../../data/productionData";

export const SuperAdminSystemSettings: React.FC = () => {
  const { platformSettings, updatePlatformSettings, showToast } = useApp();

  const [platformName, setPlatformName] = useState(platformSettings.platform_name || platformSettings.app_name || "ARVORA");
  const [founderName, setFounderName] = useState(platformSettings.founder_name || "Arvin Erlangga");
  const [tagline, setTagline] = useState(platformSettings.tagline || "Platform Ekosistem Pendidikan Digital Modern");
  const [contactEmail, setContactEmail] = useState(platformSettings.contact_email || "id.koridorbandung@gmail.com");
  const [contactPhone, setContactPhone] = useState(platformSettings.contact_phone || platformSettings.contact_whatsapp || "6281234567890");
  const [freeTrialDays, setFreeTrialDays] = useState(platformSettings.free_trial_days ?? platformSettings.trial_duration_days ?? 3);
  const [maintenanceMode, setMaintenanceMode] = useState(platformSettings.maintenance_mode ?? false);
  const [enableRegistration, setEnableRegistration] = useState(platformSettings.enable_registration ?? platformSettings.allow_self_registration ?? true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updatePlatformSettings({
      app_name: platformName,
      platform_name: platformName,
      founder_name: founderName,
      tagline,
      contact_email: contactEmail,
      contact_phone: contactPhone,
      contact_whatsapp: contactPhone,
      trial_duration_days: freeTrialDays,
      free_trial_days: freeTrialDays,
      maintenance_mode: maintenanceMode,
      allow_self_registration: enableRegistration,
      enable_registration: enableRegistration,
    });
    showToast("✓ Pengaturan platform berhasil disimpan.");
  };

  return (
    <div className="space-y-6 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
            PENGATURAN PLATFORM
          </span>
          <span className="text-xs text-slate-500 font-semibold">
            Konfigurasi Global Ekosistem
          </span>
        </div>
        <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
          Pengaturan Parameter Sistem & Masa Uji Coba (Trial)
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Atur parameter umum aplikasi, durasi trial gratis, dan opsi pemeliharaan sistem.
        </p>
      </div>

      {/* FORM */}
      <form onSubmit={handleSave} className="bg-white p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-6 text-xs">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Nama Platform *
            </label>
            <input
              type="text"
              required
              value={platformName}
              onChange={(e) => setPlatformName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold focus:ring-2 focus:ring-[#1557D6]"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Founder & Creator Credit *
            </label>
            <input
              type="text"
              required
              value={founderName}
              onChange={(e) => setFounderName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold focus:ring-2 focus:ring-[#1557D6]"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Tagline Platform
            </label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#1557D6]"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Durasi Free Trial Pengguna Baru (Hari)
            </label>
            <input
              type="number"
              min={1}
              max={30}
              value={freeTrialDays}
              onChange={(e) => setFreeTrialDays(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold focus:ring-2 focus:ring-[#1557D6]"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Email Resmi Kontak Platform
            </label>
            <input
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#1557D6]"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Nomor Telepon / WhatsApp Support
            </label>
            <input
              type="text"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#1557D6]"
            />
          </div>
        </div>

        {/* System Toggles */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <div className="font-bold text-slate-900">Buka Pendaftaran Pengguna Baru</div>
              <div className="text-[11px] text-slate-500">Izinkan publik mendaftar secara mandiri di halaman registrasi.</div>
            </div>
            <input
              type="checkbox"
              checked={enableRegistration}
              onChange={(e) => setEnableRegistration(e.target.checked)}
              className="w-5 h-5 accent-[#1557D6] rounded cursor-pointer"
            />
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <div className="font-bold text-slate-900">Mode Pemeliharaan (Maintenance Mode)</div>
              <div className="text-[11px] text-slate-500">Hanya Super Admin yang dapat mengakses sistem saat mode ini aktif.</div>
            </div>
            <input
              type="checkbox"
              checked={maintenanceMode}
              onChange={(e) => setMaintenanceMode(e.target.checked)}
              className="w-5 h-5 accent-rose-600 rounded cursor-pointer"
            />
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-100">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white font-bold text-xs shadow-2xs flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Pengaturan Platform</span>
          </button>
        </div>
      </form>
    </div>
  );
};
