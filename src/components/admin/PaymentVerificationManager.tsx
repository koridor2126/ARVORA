import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  CreditCard,
  Building,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  Filter,
  Eye,
  ShieldCheck,
  Edit2,
  Save,
  AlertTriangle,
  Phone,
  DollarSign,
  User,
  Calendar,
  Lock,
  Sparkles,
  Download,
} from "lucide-react";
import { PaymentTransaction, PaymentStatus } from "../../types";

export const PaymentVerificationManager: React.FC = () => {
  const {
    currentUser,
    paymentTransactions,
    paymentSettings,
    approvePayment,
    rejectPayment,
    updatePaymentSettings,
    showToast,
  } = useApp();

  const isSuperAdmin = currentUser.role === "super_admin";

  const [statusFilter, setStatusFilter] = useState<"ALL" | PaymentStatus>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Inspect Proof Modal State
  const [inspectingTx, setInspectingTx] = useState<PaymentTransaction | null>(null);

  // Reject Modal State
  const [rejectingTx, setRejectingTx] = useState<PaymentTransaction | null>(null);
  const [rejectionReason, setRejectionReason] = useState<string>("");

  // Super Admin Settings State
  const [isEditingSettings, setIsEditingSettings] = useState<boolean>(false);
  const [bankName, setBankName] = useState<string>(paymentSettings.bank_name);
  const [accountNumber, setAccountNumber] = useState<string>(paymentSettings.account_number);
  const [accountHolder, setAccountHolder] = useState<string>(paymentSettings.account_holder);
  const [adminWhatsapp, setAdminWhatsapp] = useState<string>(paymentSettings.admin_whatsapp);
  const [price1m, setPrice1m] = useState<number>(paymentSettings.available_plans[0]?.price || 49000);
  const [price3m, setPrice3m] = useState<number>(paymentSettings.available_plans[1]?.price || 129000);
  const [price6m, setPrice6m] = useState<number>(paymentSettings.available_plans[2]?.price || 249000);
  const [price1y, setPrice1y] = useState<number>(paymentSettings.available_plans[3]?.price || 449000);

  // Filter transactions
  const filteredTransactions = paymentTransactions.filter((tx) => {
    const matchesStatus = statusFilter === "ALL" || tx.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      tx.user_name.toLowerCase().includes(q) ||
      tx.user_email.toLowerCase().includes(q) ||
      tx.plan_name.toLowerCase().includes(q) ||
      tx.bank_sender_name.toLowerCase().includes(q) ||
      tx.id.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  // Calculate statistics
  const pendingCount = paymentTransactions.filter((t) => t.status === "PENDING_VERIFICATION").length;
  const approvedCount = paymentTransactions.filter((t) => t.status === "APPROVED").length;
  const rejectedCount = paymentTransactions.filter((t) => t.status === "REJECTED").length;
  const totalRevenue = paymentTransactions
    .filter((t) => t.status === "APPROVED")
    .reduce((sum, t) => sum + (t.amount || 0), 0);

  const handleApprove = (tx: PaymentTransaction) => {
    approvePayment(tx.id);
    if (inspectingTx?.id === tx.id) {
      setInspectingTx(null);
    }
  };

  const handleOpenReject = (tx: PaymentTransaction) => {
    setRejectingTx(tx);
    setRejectionReason("Bukti transfer tidak terbaca / nominal tidak sesuai.");
  };

  const handleConfirmReject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectingTx) return;
    rejectPayment(rejectingTx.id, rejectionReason);
    setRejectingTx(null);
    if (inspectingTx?.id === rejectingTx.id) {
      setInspectingTx(null);
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSuperAdmin) {
      showToast("Hanya Super Admin yang berhak mengubah pengaturan rekening.");
      return;
    }

    const updatedPlans = paymentSettings.available_plans.map((p) => {
      if (p.id === "plan_1m") return { ...p, price: price1m, price_formatted: `Rp ${price1m.toLocaleString("id-ID")}` };
      if (p.id === "plan_3m") return { ...p, price: price3m, price_formatted: `Rp ${price3m.toLocaleString("id-ID")}` };
      if (p.id === "plan_6m") return { ...p, price: price6m, price_formatted: `Rp ${price6m.toLocaleString("id-ID")}` };
      if (p.id === "plan_1y") return { ...p, price: price1y, price_formatted: `Rp ${price1y.toLocaleString("id-ID")}` };
      return p;
    });

    updatePaymentSettings({
      bank_name: bankName.trim(),
      account_number: accountNumber.trim(),
      account_holder: accountHolder.trim(),
      admin_whatsapp: adminWhatsapp.trim(),
      available_plans: updatedPlans,
    });

    setIsEditingSettings(false);
  };

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-[#E7EAF0] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#667085] uppercase tracking-wider">
              Menunggu Verifikasi
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
          </div>
          <div className="text-xl sm:text-2xl font-black text-amber-600 mt-2">
            {pendingCount}
          </div>
          <p className="text-[10px] text-[#667085] mt-1">Perlu ditinjau manual</p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-[#E7EAF0] shadow-xs">
          <span className="text-[11px] font-bold text-[#667085] uppercase tracking-wider">
            Disetujui
          </span>
          <div className="text-xl sm:text-2xl font-black text-emerald-600 mt-2">
            {approvedCount}
          </div>
          <p className="text-[10px] text-[#667085] mt-1">Premium telah aktif</p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-[#E7EAF0] shadow-xs">
          <span className="text-[11px] font-bold text-[#667085] uppercase tracking-wider">
            Ditolak
          </span>
          <div className="text-xl sm:text-2xl font-black text-rose-600 mt-2">
            {rejectedCount}
          </div>
          <p className="text-[10px] text-[#667085] mt-1">Bukti tidak valid</p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-[#E7EAF0] shadow-xs">
          <span className="text-[11px] font-bold text-[#667085] uppercase tracking-wider">
            Total Omzet Terverifikasi
          </span>
          <div className="text-lg sm:text-xl font-black text-[#1557D6] mt-2">
            Rp {totalRevenue.toLocaleString("id-ID")}
          </div>
          <p className="text-[10px] text-[#667085] mt-1">Mutasi berhasil</p>
        </div>
      </div>

      {/* SUPER ADMIN: BANK & PRICING CONFIGURATION */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E7EAF0]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#1557D6] flex items-center justify-center shrink-0">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-[#172033]">
                  Pengaturan Rekening Bank & Tarif Paket ARVORA
                </h3>
                {isSuperAdmin ? (
                  <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 uppercase">
                    Super Admin Only
                  </span>
                ) : (
                  <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Terkunci
                  </span>
                )}
              </div>
              <p className="text-xs text-[#667085]">
                {isSuperAdmin
                  ? "Hanya Super Admin yang berhak mengubah nomor rekening dan nominal paket pembayaran."
                  : "Admin sekolah hanya memiliki hak akses memeriksa bukti transfer, menyetujui, atau menolak."}
              </p>
            </div>
          </div>

          {isSuperAdmin && (
            <button
              onClick={() => setIsEditingSettings(!isEditingSettings)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-[#E7EAF0] text-xs font-bold text-[#172033] transition-colors"
            >
              <Edit2 className="w-3.5 h-3.5" />
              <span>{isEditingSettings ? "Batal Edit" : "Edit Konfigurasi"}</span>
            </button>
          )}
        </div>

        {isEditingSettings && isSuperAdmin ? (
          <form onSubmit={handleSaveSettings} className="space-y-4 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Nama Bank</label>
                <input
                  type="text"
                  required
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Nomor Rekening</label>
                <input
                  type="text"
                  required
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Atas Nama Rekening</label>
                <input
                  type="text"
                  required
                  value={accountHolder}
                  onChange={(e) => setAccountHolder(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">WhatsApp Bantuan Admin</label>
                <input
                  type="text"
                  required
                  value={adminWhatsapp}
                  onChange={(e) => setAdminWhatsapp(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-[#E7EAF0]">
              <label className="block text-xs font-bold text-[#172033] mb-2">Penetapan Biaya Paket (Rupiah):</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <span className="text-[10px] text-[#667085] font-bold">1 Bulan</span>
                  <input
                    type="number"
                    value={price1m}
                    onChange={(e) => setPrice1m(Number(e.target.value))}
                    className="w-full p-2 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white mt-1"
                  />
                </div>
                <div>
                  <span className="text-[10px] text-[#667085] font-bold">3 Bulan</span>
                  <input
                    type="number"
                    value={price3m}
                    onChange={(e) => setPrice3m(Number(e.target.value))}
                    className="w-full p-2 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white mt-1"
                  />
                </div>
                <div>
                  <span className="text-[10px] text-[#667085] font-bold">6 Bulan</span>
                  <input
                    type="number"
                    value={price6m}
                    onChange={(e) => setPrice6m(Number(e.target.value))}
                    className="w-full p-2 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white mt-1"
                  />
                </div>
                <div>
                  <span className="text-[10px] text-[#667085] font-bold">1 Tahun</span>
                  <input
                    type="number"
                    value={price1y}
                    onChange={(e) => setPrice1y(Number(e.target.value))}
                    className="w-full p-2 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white mt-1"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsEditingSettings(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
              >
                Batal
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Simpan Pengaturan</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 bg-[#F7F9FC] p-4 rounded-2xl border border-[#E7EAF0]">
            <div>
              <div className="text-[10px] uppercase font-bold text-[#667085]">Bank Resmi</div>
              <div className="text-sm font-black text-[#172033] mt-0.5">{paymentSettings.bank_name}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-[#667085]">Nomor Rekening</div>
              <div className="text-sm font-mono font-black text-[#1557D6] mt-0.5">{paymentSettings.account_number}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-[#667085]">Pemilik Rekening</div>
              <div className="text-sm font-bold text-[#172033] mt-0.5">{paymentSettings.account_holder}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-[#667085]">WhatsApp Verifikator</div>
              <div className="text-sm font-mono font-bold text-[#172033] mt-0.5">{paymentSettings.admin_whatsapp}</div>
            </div>
          </div>
        )}
      </div>

      {/* TRANSACTIONS TABLE & MANAGEMENT */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-[#172033]">
              Daftar Bukti Transfer Pembayaran Premium
            </h3>
            <p className="text-xs text-[#667085]">
              Periksa lampiran struk transfer bank dari siswa atau orang tua sebelum menyetujui.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Filter Tabs */}
            <div className="flex bg-[#F7F9FC] p-1 rounded-xl border border-[#E7EAF0] text-xs">
              <button
                onClick={() => setStatusFilter("ALL")}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  statusFilter === "ALL" ? "bg-white text-[#1557D6] shadow-xs" : "text-[#667085] hover:text-[#172033]"
                }`}
              >
                Semua ({paymentTransactions.length})
              </button>
              <button
                onClick={() => setStatusFilter("PENDING_VERIFICATION")}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  statusFilter === "PENDING_VERIFICATION" ? "bg-white text-amber-600 shadow-xs" : "text-[#667085] hover:text-[#172033]"
                }`}
              >
                Pending ({pendingCount})
              </button>
              <button
                onClick={() => setStatusFilter("APPROVED")}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  statusFilter === "APPROVED" ? "bg-white text-emerald-600 shadow-xs" : "text-[#667085] hover:text-[#172033]"
                }`}
              >
                Disetujui ({approvedCount})
              </button>
              <button
                onClick={() => setStatusFilter("REJECTED")}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  statusFilter === "REJECTED" ? "bg-white text-rose-600 shadow-xs" : "text-[#667085] hover:text-[#172033]"
                }`}
              >
                Ditolak ({rejectedCount})
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-56">
              <Search className="w-3.5 h-3.5 text-[#667085] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari user / ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-[#E7EAF0] bg-[#F7F9FC] focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* Transactions List */}
        <div className="space-y-3">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((tx) => {
              const isPending = tx.status === "PENDING_VERIFICATION";
              const isApproved = tx.status === "APPROVED";
              const isRejected = tx.status === "REJECTED";

              return (
                <div
                  key={tx.id}
                  className={`p-4 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    isPending
                      ? "bg-amber-50/40 border-amber-200"
                      : isApproved
                      ? "bg-white border-[#E7EAF0]"
                      : "bg-rose-50/30 border-rose-200"
                  }`}
                >
                  {/* Left: User & Plan Info */}
                  <div className="flex items-start gap-3.5">
                    {/* Proof Thumbnail */}
                    <div
                      onClick={() => setInspectingTx(tx)}
                      className="w-14 h-16 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0 cursor-pointer relative group"
                      title="Klik untuk melihat bukti transfer"
                    >
                      <img
                        src={tx.proof_image_url}
                        alt="Bukti"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white">
                        <Eye className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-sm font-bold text-[#172033]">
                          {tx.user_name}
                        </h4>
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase bg-blue-50 text-[#1557D6] border border-blue-200">
                          {tx.user_role}
                        </span>
                        <span
                          className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wide border ${
                            isPending
                              ? "bg-amber-100 text-amber-800 border-amber-300"
                              : isApproved
                              ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                              : "bg-rose-100 text-rose-800 border-rose-300"
                          }`}
                        >
                          {isPending ? "Pending Verifikasi" : isApproved ? "Disetujui" : "Ditolak"}
                        </span>
                      </div>

                      <div className="text-xs text-[#667085] flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span>Paket: <strong className="text-[#172033]">{tx.plan_name}</strong></span>
                        <span>Nominal: <strong className="text-[#1557D6]">{tx.amount_formatted}</strong></span>
                        <span>Pengirim: <strong>{tx.bank_sender_name}</strong></span>
                        <span>Tanggal: {tx.transfer_date}</span>
                      </div>

                      {tx.notes && (
                        <p className="text-[11px] text-[#667085] italic">
                          Catatan: "{tx.notes}"
                        </p>
                      )}

                      {isRejected && tx.rejection_reason && (
                        <p className="text-[11px] font-semibold text-rose-700">
                          Alasan Ditolak: "{tx.rejection_reason}"
                        </p>
                      )}

                      {tx.reviewed_by && (
                        <div className="text-[10px] text-[#667085]">
                          Ditinjau oleh: <strong>{tx.reviewed_by}</strong> ({new Date(tx.reviewed_at || "").toLocaleString("id-ID")})
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                    <button
                      onClick={() => setInspectingTx(tx)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white hover:bg-slate-50 border border-[#E7EAF0] text-xs font-bold text-[#172033] transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#1557D6]" />
                      <span>Lihat Bukti</span>
                    </button>

                    {isPending && (
                      <>
                        <button
                          onClick={() => handleOpenReject(tx)}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-colors"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Tolak</span>
                        </button>
                        <button
                          onClick={() => handleApprove(tx)}
                          className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Approve & Aktifkan</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center text-xs text-[#667085] bg-[#F7F9FC] rounded-2xl border border-dashed border-[#E7EAF0]">
              Tidak ada riwayat pembayaran yang sesuai dengan filter.
            </div>
          )}
        </div>
      </div>

      {/* INSPECT PROOF MODAL */}
      {inspectingTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-3xl border border-[#E7EAF0] shadow-2xl p-6 space-y-4 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between pb-2 border-b border-[#E7EAF0]">
              <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#1557D6]" />
                Pemeriksaan Bukti Transfer
              </h3>
              <button
                onClick={() => setInspectingTx(null)}
                className="p-1 rounded-lg text-[#667085] hover:bg-[#F7F9FC]"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto space-y-3 flex-1">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center p-2">
                <img
                  src={inspectingTx.proof_image_url}
                  alt="Bukti Transfer Penuh"
                  className="max-h-72 w-auto object-contain rounded-xl"
                />
              </div>

              <div className="bg-[#F7F9FC] p-3.5 rounded-2xl border border-[#E7EAF0] text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#667085]">ID Transaksi:</span>
                  <span className="font-mono font-bold text-[#172033]">{inspectingTx.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#667085]">Nama Pengguna:</span>
                  <span className="font-bold text-[#172033]">{inspectingTx.user_name} ({inspectingTx.user_email})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#667085]">Paket & Durasi:</span>
                  <span className="font-bold text-[#172033]">{inspectingTx.plan_name} ({inspectingTx.duration_months} Bulan)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#667085]">Nominal Transfer:</span>
                  <span className="font-bold text-[#1557D6]">{inspectingTx.amount_formatted}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#667085]">Pengirim di Struk:</span>
                  <span className="font-bold text-[#172033]">{inspectingTx.bank_sender_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#667085]">Bank Tujuan:</span>
                  <span className="font-bold text-[#172033]">{inspectingTx.bank_destination}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#667085]">Tanggal Transfer:</span>
                  <span className="font-bold text-[#172033]">{inspectingTx.transfer_date}</span>
                </div>
                {inspectingTx.notes && (
                  <div className="pt-1.5 border-t border-slate-200">
                    <span className="text-[#667085]">Catatan Pengguna:</span>
                    <p className="italic text-[#172033] mt-0.5">"{inspectingTx.notes}"</p>
                  </div>
                )}
              </div>
            </div>

            {inspectingTx.status === "PENDING_VERIFICATION" && (
              <div className="flex justify-end gap-2 pt-2 border-t border-[#E7EAF0]">
                <button
                  type="button"
                  onClick={() => handleOpenReject(inspectingTx)}
                  className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 transition-colors"
                >
                  Tolak
                </button>
                <button
                  type="button"
                  onClick={() => handleApprove(inspectingTx)}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors"
                >
                  Setujui & Aktifkan Premium
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* REJECTION REASON MODAL */}
      {rejectingTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-rose-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              Konfirmasi Penolakan Bukti Transfer
            </h3>
            <p className="text-xs text-[#667085]">
              Berikan alasan yang jelas agar pengguna ({rejectingTx.user_name}) memahami mengapa pembayarannya belum dapat diverifikasi.
            </p>

            <form onSubmit={handleConfirmReject} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">
                  Alasan Penolakan <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Contoh: Foto struk buram, nominal transfer kurang dari Rp 49.000, atau mutasi bank belum terdata."
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setRejectingTx(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs"
                >
                  Tolak Pembayaran Ini
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
