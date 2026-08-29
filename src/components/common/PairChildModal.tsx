import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../../context/AppContext";
import {
  X,
  Link2,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Sparkles,
  QrCode,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

interface PairChildModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PairChildModal: React.FC<PairChildModalProps> = ({ isOpen, onClose }) => {
  const { pairChildWithCode, showToast, students } = useApp();
  const [code, setCode] = useState<string>("");
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      setFeedback({ type: "error", message: "Silakan masukkan kode pairing anak Anda." });
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const result = pairChildWithCode(code);
      setIsSubmitting(false);

      if (result.success) {
        setFeedback({ type: "success", message: result.message });
        showToast(result.message);
        setTimeout(() => {
          onClose();
          setCode("");
          setFeedback(null);
        }, 1200);
      } else {
        setFeedback({ type: "error", message: result.message });
      }
    }, 400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="p-5 border-b border-[#E7EAF0] bg-[#F7F9FC] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 text-[#1557D6] flex items-center justify-center">
                <Link2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#172033]">
                  Hubungkan Akun Anak
                </h3>
                <p className="text-[11px] text-[#667085]">
                  Pantau perkembangan belajar ananda secara real-time
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#667085] hover:bg-[#E7EAF0]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100 text-xs text-blue-950 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-[#1557D6]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Cara Mendapatkan Kode Pairing:</span>
              </div>
              <p className="text-[11px] text-blue-900 leading-relaxed">
                Buka profil di aplikasi ARVORA anak Anda, atau tanyakan kepada Wali Kelas. Contoh format kode: <strong className="font-mono bg-white px-1.5 py-0.5 rounded border border-blue-200">ARV-8A-4821</strong>
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#172033] mb-1.5">
                Masukkan Kode Pairing Anak
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value.toUpperCase());
                    setFeedback(null);
                  }}
                  placeholder="Contoh: ARV-8A-4821"
                  className="w-full uppercase font-mono tracking-wider p-3 rounded-xl border border-[#E7EAF0] text-sm focus:outline-hidden focus:ring-2 focus:ring-[#1557D6]/30 bg-[#F7F9FC] focus:bg-white transition-all text-[#172033] font-bold"
                  autoFocus
                />
              </div>
            </div>

            {/* Quick Demo Helper: Codes available in sample database */}
            <div className="p-3 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
              <div className="text-[11px] font-semibold text-[#667085] mb-1.5">
                💡 Kode Contoh untuk Uji Coba Cepat:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {students.slice(0, 4).map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setCode(st.pairing_code)}
                    className="text-[10px] font-mono font-bold px-2 py-1 rounded bg-white hover:bg-blue-50 text-[#1557D6] border border-[#E7EAF0]"
                  >
                    {st.pairing_code} ({st.full_name.split(" ")[0]})
                  </button>
                ))}
              </div>
            </div>

            {feedback && (
              <div
                className={`p-3 rounded-xl text-xs flex items-start gap-2 ${
                  feedback.type === "success"
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    : "bg-rose-50 text-rose-800 border border-rose-200"
                }`}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <span>{feedback.message}</span>
              </div>
            )}

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-[#E7EAF0] text-xs font-bold text-[#667085] hover:bg-[#F7F9FC] transition-colors"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
              >
                <Link2 className="w-4 h-4" />
                <span>{isSubmitting ? "Menghubungkan..." : "Hubungkan Akun"}</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
