import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  FileText,
  Plus,
  Search,
  CheckCircle,
  Clock,
  Printer,
  Trash2,
  Download,
  Check,
  Send,
  X,
} from "lucide-react";
import { StaffTUAdminDoc } from "../../types";

export const TUAdministrationView: React.FC = () => {
  const { school, tuDocs, createTUDoc, updateDocStatus, deleteTUDoc, students, addAuditLog, currentUser, showToast } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatusFilter, setSelectedStatusFilter] = useState("all");
  const [isCreateDocOpen, setIsCreateDocOpen] = useState(false);

  // New Doc form
  const [docType, setDocType] = useState<StaffTUAdminDoc["doc_type"]>("Surat Keterangan Aktif Siswa");
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || "");
  const [purpose, setPurpose] = useState("");

  const schoolDocs = tuDocs.filter((d) => !d.school_id || d.school_id === school.id);

  const filteredDocs = schoolDocs.filter((d) => {
    const matchStatus = selectedStatusFilter === "all" || d.status === selectedStatusFilter;
    const query = searchQuery.trim().toLowerCase();
    const matchQuery =
      !query ||
      d.doc_number.toLowerCase().includes(query) ||
      (d.title || d.doc_type || "").toLowerCase().includes(query) ||
      (d.student_name || d.recipient_name || "").toLowerCase().includes(query) ||
      (d.purpose || "").toLowerCase().includes(query);
    return matchStatus && matchQuery;
  });

  const handleCreateNewDoc = (e: React.FormEvent) => {
    e.preventDefault();
    const matchedStudent = students.find((s) => s.id === selectedStudentId) || students[0];

    const newDoc: Omit<StaffTUAdminDoc, "id" | "created_at" | "updated_at" | "doc_number"> = {
      school_id: school.id,
      doc_type: docType,
      title: docType,
      student_id: matchedStudent?.id,
      student_name: matchedStudent?.full_name || "Siswa Terpilih",
      student_nisn: matchedStudent?.nisn || "0098765432",
      class_name: matchedStudent?.class_name || "Kelas 8-A",
      purpose: purpose.trim() || "Keperluan administrasi beasiswa / dinas",
      request_date: "Hari ini",
      status: "Menunggu Verifikasi TU",
      notes: "Dibuat langsung melalui loket administrasi TU",
    };

    createTUDoc(newDoc);

    addAuditLog({
      actor_name: currentUser.full_name || "Staf Tata Usaha",
      actor_role: "Staf TU",
      action: `Penerbitan Berkas Surat: ${docType} (${matchedStudent?.full_name})`,
      target: `Layanan Persuratan ${school.name}`,
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });

    setIsCreateDocOpen(false);
    setPurpose("");
  };

  const handlePrintDoc = (doc: StaffTUAdminDoc) => {
    showToast(`Mencetak surat resmi no ${doc.doc_number}...`);
    window.print();
  };

  return (
    <div className="space-y-5 pb-20 md:pb-10 select-none">
      {/* Header Bar */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
              Layanan Persuratan & Administrasi
            </span>
            <span className="text-xs text-[#667085]">
              Total {schoolDocs.length} Dokumen Resmi
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold font-display text-[#172033] mt-1.5">
            Administrasi & Persuratan Sekolah
          </h1>
          <p className="text-xs text-[#667085] mt-0.5">
            Penerbitan surat keterangan aktif, surat pindah/mutasi, dan legalisir berkas {school.name}.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-center">
          <button
            onClick={() => setIsCreateDocOpen(true)}
            className="px-4 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Surat Baru</span>
          </button>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-[#667085] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari berdasarkan nomor surat, jenis surat, atau nama pemohon..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-[#F7F9FC] rounded-xl border border-[#E7EAF0] focus:bg-white focus:outline-none focus:border-[#1557D6]"
          />
        </div>

        <select
          value={selectedStatusFilter}
          onChange={(e) => setSelectedStatusFilter(e.target.value)}
          className="px-3 py-2 text-xs bg-[#F7F9FC] rounded-xl border border-[#E7EAF0] focus:bg-white focus:outline-none focus:border-[#1557D6] font-semibold text-[#172033] w-full sm:w-auto"
        >
          <option value="all">Semua Status Surat ({schoolDocs.length})</option>
          <option value="Menunggu Persetujuan">Menunggu Persetujuan</option>
          <option value="Diproses Staf TU">Diproses Staf TU</option>
          <option value="Selesai Ditandatangani">Selesai Ditandatangani</option>
          <option value="Ditolak">Ditolak</option>
        </select>
      </div>

      {/* Documents List */}
      {filteredDocs.length > 0 ? (
        <div className="bg-white rounded-3xl border border-[#E7EAF0] shadow-xs overflow-hidden divide-y divide-[#E7EAF0]">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F7F9FC]/60 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200 mt-0.5">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-bold text-[#172033]">{doc.title || doc.doc_type}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        doc.status === "Selesai Ditandatangani"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : doc.status === "Ditolak"
                          ? "bg-rose-50 text-rose-700 border-rose-200"
                          : "bg-amber-50 text-amber-700 border-amber-200"
                      }`}
                    >
                      {doc.status}
                    </span>
                  </div>

                  <div className="text-xs text-[#667085] mt-1 flex items-center gap-2 flex-wrap">
                    <span>Pemohon: <strong className="text-[#172033]">{doc.student_name || doc.recipient_name}</strong></span>
                    <span>•</span>
                    <span>Rombel: {doc.class_name}</span>
                    <span>•</span>
                    <span>NISN: <span className="font-mono text-[#172033]">{doc.student_nisn || "-"}</span></span>
                  </div>

                  <div className="text-[11px] text-[#667085] mt-1">
                    Keperluan: <span className="text-[#172033] font-medium">{doc.purpose}</span>
                  </div>

                  <div className="text-[10px] font-mono text-slate-500 mt-1.5 flex items-center gap-2">
                    <span>Nomor: <strong>{doc.doc_number}</strong></span>
                    <span>•</span>
                    <span>Diajukan: {doc.request_date}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                {doc.status !== "Selesai Ditandatangani" && (
                  <button
                    onClick={() => {
                      updateDocStatus(doc.id, "Selesai Ditandatangani");
                      showToast("Surat berhasil ditandatangani dan siap diterbitkan.");
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Sahkan & TTD</span>
                  </button>
                )}

                <button
                  onClick={() => handlePrintDoc(doc)}
                  className="p-2 rounded-xl border border-[#E7EAF0] bg-white hover:bg-slate-100 text-[#172033] transition-colors cursor-pointer"
                  title="Cetak Berkas Surat"
                >
                  <Printer className="w-4 h-4" />
                </button>

                <button
                  onClick={() => deleteTUDoc(doc.id)}
                  className="p-2 rounded-xl text-[#667085] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                  title="Hapus Surat"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white p-12 rounded-3xl border border-[#E7EAF0] text-center space-y-3 shadow-xs">
          <FileText className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-[#172033]">Tidak Ada Berkas Persuratan</h3>
          <p className="text-xs text-[#667085] max-w-sm mx-auto">
            Tidak ada dokumen surat yang cocok dengan filter yang dipilih.
          </p>
          <button
            onClick={() => setIsCreateDocOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Surat Keterangan Baru</span>
          </button>
        </div>
      )}

      {/* Create Doc Modal */}
      {isCreateDocOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-lg rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-5 sm:p-6 border-b border-[#E7EAF0] flex items-center justify-between bg-white shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#172033]">Terbitkan Surat Resmi Sekolah</h3>
                  <p className="text-xs text-[#667085]">Pencatatan nomor surat dinas {school.name}</p>
                </div>
              </div>
              <button
                onClick={() => setIsCreateDocOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#667085] hover:text-[#172033] hover:bg-[#F7F9FC] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateNewDoc} className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5">Jenis Surat Resmi</label>
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none"
                >
                  <option value="Surat Keterangan Aktif Siswa">Surat Keterangan Aktif Siswa</option>
                  <option value="Surat Rekomendasi Beasiswa">Surat Rekomendasi Beasiswa</option>
                  <option value="Surat Pindah / Mutasi Sekolah">Surat Pindah / Mutasi Sekolah</option>
                  <option value="Surat Keterangan Berkelakuan Baik">Surat Keterangan Berkelakuan Baik</option>
                  <option value="Legalisir Dokumen Ijazah/Rapor">Legalisir Dokumen Ijazah / Rapor</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5">Pilih Siswa Pemohon</label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.full_name} ({s.class_name}) - NISN: {s.nisn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5">Keperluan Pembuatan Surat</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Contoh: Persyaratan pendaftaran Beasiswa Prestasi Dinas Pendidikan 2026"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white focus:border-[#1557D6] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#E7EAF0]">
                <button
                  type="button"
                  onClick={() => setIsCreateDocOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-xs"
                >
                  Terbitkan Surat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
