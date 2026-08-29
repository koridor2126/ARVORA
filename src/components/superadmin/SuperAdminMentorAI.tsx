import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Bot,
  Sparkles,
  Sliders,
  ShieldCheck,
  Zap,
  Activity,
  Cpu,
  Save,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";
import { DEFAULT_AI_SETTINGS } from "../../data/productionData";

export const SuperAdminMentorAI: React.FC = () => {
  const { aiSettings, updateAISettings, showToast } = useApp();

  const [model, setModel] = useState(aiSettings.primary_model || "gemini-2.5-flash");
  const [temperature, setTemperature] = useState(aiSettings.temperature ?? 0.7);
  const [maxTokens, setMaxTokens] = useState(aiSettings.max_output_tokens ?? 2048);
  const [safetyGuardrails, setSafetyGuardrails] = useState(aiSettings.safety_guardrails ?? true);
  const [persona, setPersona] = useState(aiSettings.system_prompt_override || "");
  const [rateLimit, setRateLimit] = useState(aiSettings.rate_limit_rpm ?? 60);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateAISettings({
      primary_model: model,
      temperature,
      max_output_tokens: maxTokens,
      safety_guardrails: safetyGuardrails,
      system_prompt_override: persona,
      rate_limit_rpm: rateLimit,
    });
    showToast("✓ Konfigurasi Mentor AI berhasil disimpan.");
  };

  const handleReset = () => {
    setModel(DEFAULT_AI_SETTINGS.primary_model);
    setTemperature(DEFAULT_AI_SETTINGS.temperature);
    setMaxTokens(DEFAULT_AI_SETTINGS.max_output_tokens);
    setSafetyGuardrails(DEFAULT_AI_SETTINGS.safety_guardrails);
    setPersona(DEFAULT_AI_SETTINGS.system_prompt_override);
    setRateLimit(DEFAULT_AI_SETTINGS.rate_limit_rpm);
    showToast("Reset ke pengaturan default ARVORA.");
  };

  return (
    <div className="space-y-6 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
              AI ENGINE & GUARDRAILS
            </span>
            <span className="text-xs text-slate-500 font-semibold">
              Gemini Generative Engine
            </span>
          </div>
          <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
            Konfigurasi & Pengawasan Mentor AI ARVORA
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Kontrol model LLM, batasan token, toleransi pedagogis, dan filter keamanan konten anak.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Default</span>
          </button>
        </div>
      </div>

      {/* METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase">Token Ingestion (Estimasi)</span>
            <Cpu className="w-4 h-4 text-[#1557D6]" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1 font-display">1.84M</div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Latency avg: 240ms</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase">Kepatuhan Guardrails</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-700 mt-1 font-display">99.98%</div>
          <div className="text-[10px] text-slate-500 font-semibold mt-0.5">Zero toxic response</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase">Engine Status</span>
            <Activity className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1 font-display">Online</div>
          <div className="text-[10px] text-purple-600 font-semibold mt-0.5">Server-Side Proxy Active</div>
        </div>
      </div>

      {/* SETTINGS FORM */}
      <form onSubmit={handleSave} className="bg-white p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-6 text-xs">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Model Selection */}
          <div>
            <label className="font-bold text-slate-800 block mb-1">
              Model Generatif Utama
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-800 focus:ring-2 focus:ring-[#1557D6]"
            >
              <option value="gemini-2.5-flash">Gemini 2.5 Flash (Sangat Cepat & Responsif - Rekomendasi)</option>
              <option value="gemini-2.5-pro">Gemini 2.5 Pro (Penalaran Kompleks)</option>
              <option value="gemini-3.7-flash">Gemini 3.7 Flash</option>
            </select>
            <p className="text-[11px] text-slate-500 mt-1">
              Model default untuk interaksi tanya jawab siswa dan asisten perencanaan guru.
            </p>
          </div>

          {/* Rate Limit */}
          <div>
            <label className="font-bold text-slate-800 block mb-1">
              Batas Kecepatan Per Pengguna (Requests / Min)
            </label>
            <input
              type="number"
              min={10}
              max={300}
              value={rateLimit}
              onChange={(e) => setRateLimit(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Mencegah spam bot dan menjaga latensi server tetap stabil.
            </p>
          </div>

          {/* Temperature */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-bold text-slate-800">
                Kreativitas & Fleksibilitas Jawaban (Temperature)
              </label>
              <span className="font-mono font-bold text-[#1557D6]">{temperature}</span>
            </div>
            <input
              type="range"
              min={0.1}
              max={1.0}
              step={0.05}
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>0.1 (Ketat & Faktual)</span>
              <span>0.7 (Pedagogis Seimbang)</span>
              <span>1.0 (Eksploratif)</span>
            </div>
          </div>

          {/* Max Output Tokens */}
          <div>
            <label className="font-bold text-slate-800 block mb-1">
              Batas Panjang Respon Maksimal (Max Tokens)
            </label>
            <input
              type="number"
              min={512}
              max={8192}
              step={256}
              value={maxTokens}
              onChange={(e) => setMaxTokens(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              2048 token setara ~1500 kata penjelasan terstruktur.
            </p>
          </div>
        </div>

        {/* Safety Guardrails */}
        <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#1557D6]" />
              <span>Pedagogical Safety Guardrails (Strict Child Safety)</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Memaksa Mentor AI bertindak sebagai guru yang membimbing dan mendidik, bukan langsung memberi kunci jawaban mentah saat siswa menghadapi ujian/tugas, serta memblokir konten berbahaya/dewasa.
            </p>
          </div>
          <input
            type="checkbox"
            checked={safetyGuardrails}
            onChange={(e) => setSafetyGuardrails(e.target.checked)}
            className="w-5 h-5 accent-[#1557D6] rounded cursor-pointer mt-1"
          />
        </div>

        {/* System Prompt Override */}
        <div>
          <label className="font-bold text-slate-800 block mb-1">
            Master System Prompt & Karakteristik Mentor
          </label>
          <textarea
            rows={5}
            value={persona}
            onChange={(e) => setPersona(e.target.value)}
            className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-[11px] text-slate-800 focus:ring-2 focus:ring-[#1557D6]"
            placeholder="Instruksi sistem bawaan untuk memandu AI..."
          />
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-100">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white font-bold text-xs shadow-2xs flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Konfigurasi AI</span>
          </button>
        </div>
      </form>
    </div>
  );
};
