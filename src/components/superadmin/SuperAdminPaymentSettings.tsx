import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Settings2,
  Building2,
  Phone,
  DollarSign,
  Save,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";

export const SuperAdminPaymentSettings: React.FC = () => {
  const { paymentSettings, updatePaymentSettings, showToast } = useApp();

  const [bankName, setBankName] = useState(paymentSettings.bank_name || "Bank BCA");
  const [accountNumber, setAccountNumber] = useState(paymentSettings.account_number || "1234567890");
  const [accountHolder, setAccountHolder] = useState(paymentSettings.account_holder || paymentSettings.account_holder_name || "ARVIN ERLANGGA");
  const [whatsapp, setWhatsapp] = useState(paymentSettings.admin_whatsapp || paymentSettings.whatsapp_number || "6281234567890");
  const [monthlyPrice, setMonthlyPrice] = useState(paymentSettings.monthly_price ?? paymentSettings.available_plans?.[0]?.price ?? 49000);
  const [annualPrice, setAnnualPrice] = useState(paymentSettings.annual_price ?? paymentSettings.available_plans?.[3]?.price ?? 499000);
  const [instructions, setInstructions] = useState(paymentSettings.transfer_instructions || "Transfer sesuai nominal ke rekening di atas, lalu unggah bukti transfer.");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updatePaymentSettings({
      bank_name: bankName,
      account_number: accountNumber,
      account_holder: accountHolder,
      admin_whatsapp: whatsapp,
      monthly_price: monthlyPrice,
      annual_price: annualPrice,
      transfer_instructions: instructions,
    });
    showToast("✓ Pengaturan pembayaran & rekening berhasil disimpan.");
  };

  return (
    <div className="space-y-6 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
            KONFIGURASI PEMBAYARAN
          </span>
          <span className="text-xs text-slate-500 font-semibold">
            Rekening Bank & Harga Langganan
          </span>
        </div>
        <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
          Pengaturan Rekening Bank & Skema Tarif ARVORA
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Perubahan rekening akan langsung tampil pada dialog pembayaran dan invoice siswa.
        </p>
      </div>

      {/* FORM */}
      <form onSubmit={handleSave} className="bg-white p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-6 text-xs">
        <div className="border-b border-slate-100 pb-4">
          <h3 className="text-sm font-bold text-slate-900 font-display flex items-center gap-2">
            <Building2 className="w-4 h-4 text-[#1557D6]" />
            <span>Rekening Bank Resmi Penerima Pembayaran</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Nama Bank *
            </label>
            <input
              type="text"
              required
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              placeholder="Contoh: Bank BCA / Bank Mandiri"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold focus:ring-2 focus:ring-[#1557D6]"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Nomor Rekening *
            </label>
            <input
              type="text"
              required
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder="Contoh: 1234567890"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono font-bold focus:ring-2 focus:ring-[#1557D6]"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Nama Pemilik Rekening (Atas Nama) *
            </label>
            <input
              type="text"
              required
              value={accountHolder}
              onChange={(e) => setAccountHolder(e.target.value)}
              placeholder="Contoh: ARVIN ERLANGGA"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold focus:ring-2 focus:ring-[#1557D6]"
            />
          </div>
        </div>

        <div className="border-b border-slate-100 pb-4 pt-2">
          <h3 className="text-sm font-bold text-slate-900 font-display flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-600" />
            <span>Tarif & Biaya Berlangganan (IDR)</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Biaya Paket 1 Bulan (IDR)
            </label>
            <input
              type="number"
              min={10000}
              step={1000}
              value={monthlyPrice}
              onChange={(e) => setMonthlyPrice(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold focus:ring-2 focus:ring-[#1557D6]"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Biaya Paket 1 Tahun / 12 Bulan (IDR)
            </label>
            <input
              type="number"
              min={50000}
              step={5000}
              value={annualPrice}
              onChange={(e) => setAnnualPrice(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold focus:ring-2 focus:ring-[#1557D6]"
            />
          </div>
        </div>

        <div className="border-b border-slate-100 pb-4 pt-2">
          <h3 className="text-sm font-bold text-slate-900 font-display flex items-center gap-2">
            <Phone className="w-4 h-4 text-purple-600" />
            <span>Kontak Konfirmasi & Bantuan WhatsApp</span>
          </h3>
        </div>

        <div>
          <label className="font-bold text-slate-700 block mb-1">
            Nomor WhatsApp Admin Verifikasi
          </label>
          <input
            type="text"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="6281234567890"
            className="w-full max-w-md px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono font-bold"
          />
          <p className="text-[11px] text-slate-500 mt-1">
            Format internasional dengan kode negara tanpa tanda plus (+), contoh: 6281234567890.
          </p>
        </div>

        <div>
          <label className="font-bold text-slate-700 block mb-1">
            Instruksi Transfer untuk Pengguna
          </label>
          <textarea
            rows={3}
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
          />
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-100">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white font-bold text-xs shadow-2xs flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Pengaturan Pembayaran</span>
          </button>
        </div>
      </form>
    </div>
  );
};
