import React from "react";
import { ArvoraLogo } from "../common/ArvoraLogo";
import { APP_NAME, BRAND_OWNER, TAGLINE, BRAND_COLORS } from "../../constants/brand";
import { Palette, CheckCircle2 } from "lucide-react";

export const SuperAdminBranding: React.FC = () => {
  return (
    <div className="space-y-6 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
            IDENTITAS BRAND
          </span>
          <span className="text-xs text-slate-500 font-semibold">
            Visual Guidelines & Assets
          </span>
        </div>
        <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
          Identitas Visual & Hak Cipta Platform ARVORA
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Standar palet warna resmi, tipografi, logo, dan atribusi pencipta {BRAND_OWNER}.
        </p>
      </div>

      {/* BRAND CARD */}
      <div className="bg-white p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100">
          <div className="space-y-2 text-center sm:text-left">
            <ArvoraLogo size="lg" showSubtitle={true} />
            <p className="text-xs text-slate-600 font-semibold">
              Tagline Resmi: &ldquo;{TAGLINE}&rdquo;
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold font-mono px-3 py-1.5 rounded-xl bg-white border border-blue-200 text-[#1557D6] shadow-2xs">
              {BRAND_OWNER}
            </span>
          </div>
        </div>

        {/* COLORS PALETTE */}
        <div>
          <h3 className="text-xs font-bold uppercase text-slate-500 mb-3 tracking-wider">
            Palet Warna Resmi ARVORA
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl border border-slate-200 space-y-2">
              <div className="h-10 rounded-lg bg-[#1557D6]" />
              <div className="font-bold text-slate-900">Primary Blue</div>
              <div className="font-mono text-[10px] text-slate-500">#1557D6</div>
            </div>

            <div className="p-3 rounded-xl border border-slate-200 space-y-2">
              <div className="h-10 rounded-lg bg-[#6C4CE8]" />
              <div className="font-bold text-slate-900">Secondary Violet</div>
              <div className="font-mono text-[10px] text-slate-500">#6C4CE8</div>
            </div>

            <div className="p-3 rounded-xl border border-slate-200 space-y-2">
              <div className="h-10 rounded-lg bg-[#18B7D9]" />
              <div className="font-bold text-slate-900">Accent Cyan</div>
              <div className="font-mono text-[10px] text-slate-500">#18B7D9</div>
            </div>

            <div className="p-3 rounded-xl border border-slate-200 space-y-2">
              <div className="h-10 rounded-lg bg-[#F7F9FC] border border-slate-200" />
              <div className="font-bold text-slate-900">Light Background</div>
              <div className="font-mono text-[10px] text-slate-500">#F7F9FC</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
