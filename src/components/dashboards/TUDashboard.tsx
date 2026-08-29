import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  FileText,
  Users,
  CreditCard,
  Calendar,
  FolderArchive,
  Bell,
  CheckCircle2,
  Clock,
  Plus,
  Search,
} from "lucide-react";

export const TUDashboard: React.FC = () => {
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState<"surat" | "spp" | "arsip">("surat");

  const letters = [
    { no: "421/089/SMP-1/VIII/2026", type: "Surat Keterangan Aktif Sekolah", recipient: "Aisyah Putri R. (8-A)", date: "28 Agu 2026", status: "Selesai Ditandatangani" },
    { no: "421/090/SMP-1/VIII/2026", type: "Surat Pengantar Lomba OSN", recipient: "Budi Pratama (9-B)", date: "27 Agu 2026", status: "Proses Verifikasi" },
    { no: "421/091/SMP-1/VIII/2026", type: "Surat Rekomendasi Beasiswa", recipient: "Dimas Saputra (7-C)", date: "26 Agu 2026", status: "Selesai Ditandatangani" },
  ];

  const sppSummary = [
    { class: "Kelas 7", paid: "94%", pending: "14 Siswa", collected: "Rp 34.200.000" },
    { class: "Kelas 8", paid: "96%", pending: "9 Siswa", collected: "Rp 35.100.000" },
    { class: "Kelas 9", paid: "98%", pending: "4 Siswa", collected: "Rp 36.400.000" },
  ];

  return (
    <div className="space-y-5 pb-20 md:pb-6">
      {/* HEADER */}
      <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
              Tata Usaha & Administrasi
            </span>
            <h1 className="text-xl font-bold font-display text-[#172033] mt-1">
              Pusat Administrasi & Data Sekolah
            </h1>
            <p className="text-xs text-[#667085]">
              Pengelolaan persuratan, arsip digital, dan data administrasi kependidikan.
            </p>
          </div>

          <button
            onClick={() => showToast("Membuka form pembuatan surat keluar baru")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-2xs transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Surat Baru</span>
          </button>
        </div>

        {/* 4 STATS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Surat Keluar Bulan Ini</span>
              <FileText className="w-4 h-4 text-[#1557D6]" />
            </div>
            <div className="text-xl font-bold text-[#172033] mt-1">42 Surat</div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Rekap SPP / Iuran</span>
              <CreditCard className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-xl font-bold text-emerald-700 mt-1">96.2% Lunas</div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Data Siswa Aktif</span>
              <Users className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-xl font-bold text-[#172033] mt-1">740 Siswa</div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Arsip Digital Terunggah</span>
              <FolderArchive className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-xl font-bold text-[#172033] mt-1">1.280 Dok</div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="bg-white p-1 rounded-xl border border-[#E7EAF0] flex overflow-x-auto shadow-2xs">
        {[
          { id: "surat", label: "Pelayanan Surat Menyurat" },
          { id: "spp", label: "Rekapitulasi SPP & Iuran" },
          { id: "arsip", label: "Arsip & Berkas Digital" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 text-xs font-bold rounded-lg shrink-0 transition-all ${
              activeTab === tab.id
                ? "bg-[#1557D6] text-white shadow-2xs"
                : "text-[#667085] hover:text-[#172033]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      {activeTab === "surat" && (
        <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <h2 className="text-sm font-bold text-[#172033] mb-3">
            Daftar Permohonan Surat Terkini
          </h2>
          <div className="space-y-2.5">
            {letters.map((ltr, i) => (
              <div key={i} className="p-3.5 rounded-xl border border-[#E7EAF0] bg-[#F7F9FC] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-[#172033]">{ltr.type}</div>
                  <div className="text-[11px] text-[#667085]">
                    No: {ltr.no} • Pemohon: <span className="font-semibold text-[#172033]">{ltr.recipient}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
                    {ltr.status}
                  </span>
                  <button
                    onClick={() => showToast("Mencetak dokumen surat resmi")}
                    className="px-2.5 py-1 rounded-lg border border-[#E7EAF0] bg-white text-xs font-bold text-[#1557D6] hover:bg-blue-50"
                  >
                    Cetak
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "spp" && (
        <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <h2 className="text-sm font-bold text-[#172033] mb-3">
            Status Pembayaran SPP Bulan Berjalan
          </h2>
          <div className="space-y-3">
            {sppSummary.map((s, i) => (
              <div key={i} className="p-3.5 rounded-xl border border-[#E7EAF0] bg-[#F7F9FC] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#172033]">{s.class}</div>
                  <div className="text-[11px] text-[#667085]">
                    Terkumpul: <span className="font-bold text-emerald-700">{s.collected}</span> • Menunggu: {s.pending}
                  </div>
                </div>
                <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  {s.paid} Lunas
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "arsip" && (
        <div className="bg-white p-6 rounded-2xl border border-[#E7EAF0] text-center text-xs text-[#667085]">
          Penyimpanan cloud terenkripsi untuk Ijazah, Rapor Induk, dan SKCK Sekolah.
        </div>
      )}
    </div>
  );
};
