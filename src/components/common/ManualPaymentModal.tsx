import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../../context/AppContext";
import {
  X,
  CreditCard,
  Building,
  Copy,
  Check,
  Upload,
  Clock,
  ShieldCheck,
  AlertCircle,
  FileCheck2,
  Sparkles,
  Phone,
  ArrowRight,
  ArrowLeft,
  Crown,
  Info,
} from "lucide-react";
import { PremiumPlanOption } from "../../types";

interface ManualPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlanId?: string;
}

export const ManualPaymentModal: React.FC<ManualPaymentModalProps> = ({
  isOpen,
  onClose,
  initialPlanId = "plan_1m",
}) => {
  const {
    currentUser,
    subscription,
    paymentSettings,
    submitPaymentProof,
    showToast,
  } = useApp();

  const [step, setStep] = useState<"select_plan" | "transfer_instructions" | "upload_proof" | "success">("select_plan");
  const [selectedPlanId, setSelectedPlanId] = useState<string>(initialPlanId);
  const [copiedBank, setCopiedBank] = useState<boolean>(false);

  // Form states
  const [senderName, setSenderName] = useState<string>(currentUser.full_name || "");
  const [senderAccount, setSenderAccount] = useState<string>("");
  const [transferDate, setTransferDate] = useState<string>(new Date().toISOString().split("T")[0]);
  const [notes, setNotes] = useState<string>("");
  const [proofImage, setProofImage] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentPlan = paymentSettings.available_plans.find((p) => p.id === selectedPlanId) || paymentSettings.available_plans[0];

  const handleCopyAccount = () => {
    try {
      navigator.clipboard.writeText(paymentSettings.account_number);
      setCopiedBank(true);
      showToast("✓ Nomor rekening disalin ke clipboard!");
      setTimeout(() => setCopiedBank(false), 2000);
    } catch (e) {
      showToast(`Nomor Rekening: ${paymentSettings.account_number}`);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setProofImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Pre-generate sample receipt for easy testing
  const handleUseSampleReceipt = () => {
    const sampleCanvas = document.createElement("canvas");
    sampleCanvas.width = 400;
    sampleCanvas.height = 500;
    const ctx = sampleCanvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(0, 0, 400, 500);

      ctx.fillStyle = "#1E293B";
      ctx.font = "bold 18px sans-serif";
      ctx.fillText("BUKTI TRANSFER ARVORA", 70, 50);

      ctx.fillStyle = "#1557D6";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(`BANK TUJUAN: ${paymentSettings.bank_name}`, 40, 110);
      ctx.fillText(`NO. REK: ${paymentSettings.account_number}`, 40, 140);
      ctx.fillText(`A/N: ${paymentSettings.account_holder}`, 40, 170);

      ctx.fillStyle = "#0F172A";
      ctx.font = "bold 16px sans-serif";
      ctx.fillText(`TOTAL: ${currentPlan.price_formatted}`, 40, 230);
      ctx.font = "normal 13px sans-serif";
      ctx.fillText(`PAKET: ${currentPlan.name}`, 40, 260);
      ctx.fillText(`TANGGAL: ${transferDate}`, 40, 290);
      ctx.fillText(`PENGIRIM: ${senderName || currentUser.full_name}`, 40, 320);

      ctx.fillStyle = "#059669";
      ctx.fillRect(40, 370, 320, 40);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText("STATUS: BERHASIL DITRANSFER", 85, 395);

      const dataUrl = sampleCanvas.toDataURL("image/png");
      setProofImage(dataUrl);
      setFileName("struk_transfer_arvora.png");
      showToast("✓ Contoh struk transfer otomatis dimuat!");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim()) {
      showToast("Mohon masukkan nama pemilik rekening pengirim.");
      return;
    }
    if (!proofImage) {
      showToast("Mohon unggah foto / struk bukti transfer.");
      return;
    }

    setIsSubmitting(true);

    try {
      await submitPaymentProof({
        plan_id: currentPlan.id,
        plan_name: currentPlan.name,
        amount: currentPlan.price,
        bank_sender_name: senderName.trim(),
        bank_sender_account: senderAccount.trim() || undefined,
        transfer_date: transferDate,
        proof_image_url: proofImage,
        notes: notes.trim() || undefined,
        duration_months: currentPlan.duration_months,
      });

      setStep("success");
    } catch (err) {
      showToast("Gagal mengirim bukti transfer. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="bg-white w-full max-w-2xl rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        >
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-[#1557D6] via-[#1D4ED8] to-[#1E40AF] text-white p-5 sm:p-6 relative shrink-0">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-400 text-amber-950 uppercase tracking-wider">
                Verifikasi Manual Resmi
              </span>
              <span className="text-xs text-blue-200">
                {step === "select_plan" && "Langkah 1/3: Pilih Durasi"}
                {step === "transfer_instructions" && "Langkah 2/3: Instruksi Transfer"}
                {step === "upload_proof" && "Langkah 3/3: Unggah Bukti Transfer"}
                {step === "success" && "Pengajuan Terkirim"}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black font-display tracking-tight flex items-center gap-2">
              <Crown className="w-6 h-6 text-amber-300" />
              Langganan ARVORA Premium
            </h2>
            <p className="text-xs text-blue-100 mt-1 max-w-xl">
              Pembayaran manual melalui transfer bank dengan verifikasi aman oleh Tim Admin ARVORA.
            </p>
          </div>

          {/* Body Content */}
          <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-5">
            {/* STEP 1: SELECT PLAN */}
            {step === "select_plan" && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-[#172033]">
                    Pilih Paket Langganan Belajar:
                  </h3>
                  <p className="text-xs text-[#667085]">
                    Seluruh paket mencakup Mentor AI tanpa batas, kurikulum lengkap, dan bank soal terpadu.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {paymentSettings.available_plans.map((plan) => {
                    const isSelected = selectedPlanId === plan.id;
                    return (
                      <div
                        key={plan.id}
                        onClick={() => setSelectedPlanId(plan.id)}
                        className={`p-4 rounded-2xl border-2 cursor-pointer transition-all relative flex flex-col justify-between ${
                          isSelected
                            ? "border-[#1557D6] bg-blue-50/50 shadow-xs"
                            : "border-[#E7EAF0] hover:border-slate-300 bg-white"
                        }`}
                      >
                        {plan.badge && (
                          <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full text-[9px] font-black bg-blue-600 text-white uppercase tracking-wider">
                            {plan.badge}
                          </span>
                        )}

                        <div>
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-bold text-[#172033]">
                              {plan.name}
                            </h4>
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${isSelected ? "border-[#1557D6] bg-[#1557D6]" : "border-slate-300"}`}>
                              {isSelected && <Check className="w-2.5 h-2.5 text-white" />}
                            </div>
                          </div>
                          <div className="mt-2 flex items-baseline gap-1">
                            <span className="text-xl font-black text-[#172033]">
                              {plan.price_formatted}
                            </span>
                            <span className="text-xs text-[#667085]">
                              / {plan.duration_months === 1 ? "bulan" : `${plan.duration_months} bln`}
                            </span>
                          </div>
                          {plan.savings_text && (
                            <span className="inline-block mt-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                              {plan.savings_text}
                            </span>
                          )}
                        </div>

                        <ul className="mt-3 pt-3 border-t border-slate-100 space-y-1 text-[11px] text-[#667085]">
                          {plan.features.slice(0, 3).map((f, i) => (
                            <li key={i} className="flex items-center gap-1.5">
                              <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>

                {/* Important Notice */}
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
                  <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div className="leading-relaxed">
                    <strong className="block font-bold">Aturan Verifikasi Manual:</strong>
                    Paket Premium <strong>tidak akan aktif seketika</strong> saat memilih paket. Premium baru aktif setelah Anda mengunggah bukti transfer dan diverifikasi oleh Admin.
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-xl border border-[#E7EAF0] text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep("transfer_instructions")}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-xs transition-all"
                  >
                    <span>Lanjut ke Pembayaran</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: TRANSFER INSTRUCTIONS */}
            {step === "transfer_instructions" && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#667085]">Paket Pilihan:</span>
                    <span className="font-bold text-[#172033]">{currentPlan.name}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#667085]">Total Biaya Transfer:</span>
                    <span className="text-lg font-black text-[#1557D6]">{currentPlan.price_formatted}</span>
                  </div>
                </div>

                {/* Bank Account Box */}
                <div className="p-5 rounded-2xl bg-white border-2 border-dashed border-[#1557D6]/40 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1557D6] uppercase tracking-wider">
                    <Building className="w-4 h-4" />
                    <span>Rekening Resmi Tujuan Pembayaran</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F7F9FC] p-4 rounded-xl border border-[#E7EAF0]">
                    <div>
                      <div className="text-[10px] uppercase font-bold text-[#667085]">Nama Bank</div>
                      <div className="text-sm font-black text-[#172033] mt-0.5">{paymentSettings.bank_name}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-[#667085]">Atas Nama Rekening</div>
                      <div className="text-sm font-black text-[#172033] mt-0.5">{paymentSettings.account_holder}</div>
                    </div>
                    <div className="sm:col-span-2 pt-2 border-t border-[#E7EAF0] flex items-center justify-between">
                      <div>
                        <div className="text-[10px] uppercase font-bold text-[#667085]">Nomor Rekening</div>
                        <div className="text-lg font-mono font-black text-[#1557D6] mt-0.5">
                          {paymentSettings.account_number}
                        </div>
                      </div>
                      <button
                        onClick={handleCopyAccount}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#1557D6] text-xs font-bold border border-blue-200 transition-colors"
                      >
                        {copiedBank ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedBank ? "Tersalin!" : "Salin No. Rekening"}</span>
                      </button>
                    </div>
                  </div>

                  <div className="text-xs text-[#667085] leading-relaxed">
                    <p className="font-bold text-[#172033] mb-1">Panduan Transfer:</p>
                    <ol className="list-decimal list-inside space-y-1">
                      <li>Buka aplikasi Mobile Banking / ATM Anda (BCA, Mandiri, BRI, BNI, GoPay, dll).</li>
                      <li>Transfer sebesar <strong className="text-[#172033]">{currentPlan.price_formatted}</strong> ke rekening di atas.</li>
                      <li>Simpan atau ambil tangkapan layar (screenshot) bukti transfer Anda.</li>
                      <li>Klik tombol <strong>"Saya Sudah Transfer & Unggah Bukti"</strong> di bawah ini.</li>
                    </ol>
                  </div>
                </div>

                {/* WhatsApp Support Assistance */}
                <div className="p-3 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-[#667085]">
                    <Phone className="w-4 h-4 text-emerald-600" />
                    <span>Butuh bantuan pembayaran? WhatsApp Admin:</span>
                  </div>
                  <span className="font-bold font-mono text-[#172033]">{paymentSettings.admin_whatsapp}</span>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <button
                    type="button"
                    onClick={() => setStep("select_plan")}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E7EAF0] text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Ganti Paket</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep("upload_proof")}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-xs transition-all"
                  >
                    <span>Saya Sudah Transfer & Unggah Bukti</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: UPLOAD PROOF */}
            {step === "upload_proof" && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[#667085]">Paket: </span>
                    <strong className="text-[#172033]">{currentPlan.name}</strong>
                  </div>
                  <div>
                    <span className="text-[#667085]">Total: </span>
                    <strong className="text-[#1557D6] font-bold">{currentPlan.price_formatted}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#172033] mb-1">
                      Nama Pemilik Rekening Pengirim <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Budi Santoso / Siti Rahma"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1557D6]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#172033] mb-1">
                      Bank Pengirim / No. Rekening (Opsional)
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: BCA 1234567890 / Mandiri"
                      value={senderAccount}
                      onChange={(e) => setSenderAccount(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1557D6]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#172033] mb-1">
                      Tanggal Transfer <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={transferDate}
                      onChange={(e) => setTransferDate(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1557D6]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#172033] mb-1">
                      Catatan / Keterangan Tambahan
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: Transfer via m-BCA a/n Ayah"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1557D6]/20"
                    />
                  </div>
                </div>

                {/* Upload File Box */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-[#172033]">
                      Unggah Foto / Tangkapan Layar Bukti Transfer <span className="text-rose-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={handleUseSampleReceipt}
                      className="text-[11px] font-bold text-[#1557D6] hover:underline"
                    >
                      + Pakai Contoh Struk Demo
                    </button>
                  </div>

                  <div className="border-2 border-dashed border-[#E7EAF0] hover:border-[#1557D6] rounded-2xl p-4 text-center bg-[#F7F9FC] transition-colors relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    {proofImage ? (
                      <div className="flex items-center justify-center gap-4">
                        <img
                          src={proofImage}
                          alt="Bukti Transfer"
                          className="w-16 h-20 object-cover rounded-lg border border-slate-200 shadow-xs"
                        />
                        <div className="text-left">
                          <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> File Terpilih
                          </span>
                          <p className="text-xs text-[#172033] font-medium mt-0.5 truncate max-w-xs">{fileName || "struk_transfer.jpg"}</p>
                          <p className="text-[10px] text-[#667085]">Klik untuk mengganti foto</p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-1 py-2">
                        <Upload className="w-8 h-8 text-[#667085] mx-auto" />
                        <div className="text-xs font-bold text-[#172033]">
                          Tarik file ke sini atau <span className="text-[#1557D6]">pilih foto</span>
                        </div>
                        <p className="text-[10px] text-[#667085]">Format JPG, PNG, atau WEBP (Maks 5MB)</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <button
                    type="button"
                    onClick={() => setStep("transfer_instructions")}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E7EAF0] text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Kembali</span>
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting || !proofImage}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold shadow-xs transition-all"
                  >
                    {isSubmitting ? (
                      <span>Mengirim...</span>
                    ) : (
                      <>
                        <FileCheck2 className="w-4 h-4" />
                        <span>Kirim Bukti Pembayaran</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* STEP 4: SUCCESS CONFIRMATION */}
            {step === "success" && (
              <div className="py-6 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto ring-8 ring-amber-50">
                  <Clock className="w-8 h-8" />
                </div>

                <div>
                  <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full uppercase tracking-wider border border-amber-300">
                    Status: Menunggu Verifikasi Admin
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#172033] mt-3">
                    Bukti Transfer Berhasil Dikirim!
                  </h3>
                  <p className="text-xs text-[#667085] max-w-md mx-auto mt-2 leading-relaxed">
                    Pengajuan langganan <strong>{currentPlan.name}</strong> Anda telah masuk ke sistem ARVORA. Tim Admin akan memeriksa keaslian bukti transfer dan mengaktifkan Premium Anda dalam 1x24 jam.
                  </p>
                </div>

                <div className="bg-[#F7F9FC] p-4 rounded-2xl border border-[#E7EAF0] max-w-md mx-auto text-left text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#667085]">Pemohon:</span>
                    <span className="font-bold text-[#172033]">{currentUser.full_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#667085]">Paket:</span>
                    <span className="font-bold text-[#172033]">{currentPlan.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#667085]">Nominal:</span>
                    <span className="font-bold text-[#1557D6]">{currentPlan.price_formatted}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#667085]">Pengirim:</span>
                    <span className="font-bold text-[#172033]">{senderName}</span>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      setStep("select_plan");
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#172033] text-white text-xs font-bold hover:bg-slate-800 transition-colors"
                  >
                    Selesai & Tutup
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
