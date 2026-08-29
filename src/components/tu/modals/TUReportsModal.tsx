import React from "react";
import { useApp } from "../../../context/AppContext";
import { X, FileSpreadsheet, Download, Printer, Users, GraduationCap, FileText, CheckCircle } from "lucide-react";

interface TUReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TUReportsModal: React.FC<TUReportsModalProps> = ({ isOpen, onClose }) => {
  const { school, students, staffMembers, tuDocs, classes, showToast, addAuditLog, currentUser } = useApp();

  if (!isOpen) return null;

  const downloadCSV = (filename: string, headers: string[], rows: (string | number)[][]) => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.map((val) => `"${val}"`).join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(`Laporan ${filename} berhasil diunduh.`);

    addAuditLog({
      actor_name: currentUser.full_name || "Staf Tata Usaha",
      actor_role: "Staf TU",
      action: `Unduh Laporan: ${filename}`,
      target: `Pusat Laporan & Ekspor Data`,
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });
  };

  const handleExportStudents = () => {
    const headers = ["No", "NISN", "Nama Lengkap", "Kelas", "Status", "Nama Orang Tua", "No HP Orang Tua", "Kode Pairing"];
    const rows = students.map((s, idx) => [
      idx + 1,
      s.nisn,
      s.full_name,
      s.class_name,
      s.study_status,
      s.parent_name || "-",
      s.parent_phone || "-",
      s.pairing_code,
    ]);
    downloadCSV(`Buku_Induk_Siswa_${school.name.replace(/\s+/g, "_")}.csv`, headers, rows);
  };

  const handleExportTeachers = () => {
    const headers = ["No", "NIP", "Nama Lengkap & Gelar", "Jabatan", "Mata Pelajaran", "No Telepon", "Email", "Status"];
    const rows = staffMembers.map((t, idx) => [
      idx + 1,
      t.nip,
      t.full_name,
      t.role_title,
      (t.subjects || []).join("; "),
      t.phone,
      t.email || "-",
      t.status,
    ]);
    downloadCSV(`Direktori_Pendidik_Staf_${school.name.replace(/\s+/g, "_")}.csv`, headers, rows);
  };

  const handleExportDocs = () => {
    const headers = ["No", "Nomor Surat", "Jenis Surat", "Pemohon", "NISN", "Kelas", "Tanggal Pengajuan", "Status", "Keperluan"];
    const rows = tuDocs.map((d, idx) => [
      idx + 1,
      d.doc_number,
      d.title || d.doc_type || "-",
      d.student_name || d.recipient_name || "-",
      d.student_nisn || d.recipient_nisn || "-",
      d.class_name,
      d.request_date,
      d.status,
      d.purpose || "-",
    ]);
    downloadCSV(`Rekapitulasi_Persuratan_TU_${school.name.replace(/\s+/g, "_")}.csv`, headers, rows);
  };

  const handlePrintSummary = () => {
    showToast("Mempersiapkan dokumen cetak resmi...");
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-2xl rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[#E7EAF0] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#1557D6] flex items-center justify-center shrink-0 border border-blue-100">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#172033]">Pusat Laporan & Rekapitulasi Data</h3>
              <p className="text-xs text-[#667085]">Unduh berkas resmi & cetak laporan administrasi {school.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#667085] hover:text-[#172033] hover:bg-[#F7F9FC] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* 1. Buku Induk Siswa */}
            <div className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#172033] flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-[#1557D6]" />
                    Buku Induk Siswa
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#1557D6]">
                    {students.length} Data
                  </span>
                </div>
                <p className="text-[11px] text-[#667085] mt-1.5 leading-relaxed">
                  Rekapitulasi lengkap seluruh data siswa aktif, NISN, rombel, kontak wali, dan status verifikasi.
                </p>
              </div>
              <button
                onClick={handleExportStudents}
                className="w-full py-2 px-3 rounded-xl bg-white border border-[#E7EAF0] hover:border-[#1557D6] text-[#1557D6] hover:bg-blue-50 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh CSV Siswa</span>
              </button>
            </div>

            {/* 2. Direktori Guru */}
            <div className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#172033] flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-emerald-600" />
                    Direktori Pendidik & Staf
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                    {staffMembers.length} Data
                  </span>
                </div>
                <p className="text-[11px] text-[#667085] mt-1.5 leading-relaxed">
                  Daftar pendidik, NIP, mata pelajaran yang diampu, nomor kontak resmi, dan status keaktifan.
                </p>
              </div>
              <button
                onClick={handleExportTeachers}
                className="w-full py-2 px-3 rounded-xl bg-white border border-[#E7EAF0] hover:border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh CSV Pendidik</span>
              </button>
            </div>

            {/* 3. Rekap Persuratan */}
            <div className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#172033] flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-amber-600" />
                    Rekapitulasi Persuratan
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">
                    {tuDocs.length} Berkas
                  </span>
                </div>
                <p className="text-[11px] text-[#667085] mt-1.5 leading-relaxed">
                  Daftar nomor surat dinas, status tanda tangan kepala sekolah, pemohon, dan arsip digital.
                </p>
              </div>
              <button
                onClick={handleExportDocs}
                className="w-full py-2 px-3 rounded-xl bg-white border border-[#E7EAF0] hover:border-amber-600 text-amber-700 hover:bg-amber-50 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh CSV Surat</span>
              </button>
            </div>

            {/* 4. Cetak Lembar Rekap */}
            <div className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#172033] flex items-center gap-1.5">
                    <Printer className="w-4 h-4 text-indigo-600" />
                    Cetak Lembar Rekap
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-[#1557D6]">
                    Resmi
                  </span>
                </div>
                <p className="text-[11px] text-[#667085] mt-1.5 leading-relaxed">
                  Cetak lembar rekapitulasi data administrasi untuk laporan bulanan ke Dinas Pendidikan.
                </p>
              </div>
              <button
                onClick={handlePrintSummary}
                className="w-full py-2 px-3 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Cetak Lembar Rekap</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#E7EAF0] flex justify-end bg-[#F7F9FC]">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#172033] text-white text-xs font-bold hover:bg-[#172033]/90 transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
