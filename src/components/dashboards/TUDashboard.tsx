import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  FileText,
  Users,
  CheckCircle2,
  Clock,
  Plus,
  Search,
  Filter,
  Download,
  Printer,
  ShieldCheck,
  Building,
  AlertCircle,
  FileCheck,
  CreditCard,
  Send,
  Eye,
  Trash2,
  Check,
} from "lucide-react";
import { StaffTUAdminDoc, ClassStudent } from "../../types";

export const TUDashboard: React.FC = () => {
  const {
    currentUser,
    tuDocs,
    students,
    classes,
    createTUDoc,
    updateDocStatus,
    deleteTUDoc,
    addStudentToClass,
    deleteStudent,
    setActiveStudentDetail,
    activeTab,
    setActiveTab,
    showToast,
  } = useApp();

  const [internalTab, setInternalTab] = useState<"persuratan" | "data_siswa" | "administrasi_iuran">("persuratan");
  const [docFilter, setDocFilter] = useState<"all" | "diproses" | "selesai">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Determine current active tab
  const currentTab = 
    activeTab === "administrasi" ? "persuratan" :
    activeTab === "dokumen" ? "data_siswa" :
    internalTab;

  // Create Doc Modal State
  const [isCreateDocOpen, setIsCreateDocOpen] = useState<boolean>(false);
  const [docType, setDocType] = useState<string>("Surat Keterangan Aktif Siswa");
  const [studentNisn, setStudentNisn] = useState<string>("");
  const [studentName, setStudentName] = useState<string>("");
  const [studentClass, setStudentClass] = useState<string>("");
  const [docPurpose, setDocPurpose] = useState<string>("");

  // Add Student Modal State
  const [isAddStudentOpen, setIsAddStudentOpen] = useState<boolean>(false);
  const [newStudentName, setNewStudentName] = useState<string>("");
  const [newStudentNisn, setNewStudentNisn] = useState<string>("");
  const [newStudentClass, setNewStudentClass] = useState<string>(classes[0]?.id || "");

  // Print Preview Modal State
  const [previewDoc, setPreviewDoc] = useState<StaffTUAdminDoc | null>(null);

  const filteredDocs = tuDocs.filter((d) => {
    const sName = d.student_name || d.recipient_name || "";
    const docNumber = d.doc_number || "";
    const nisn = d.student_nisn || d.recipient_nisn || "";
    const title = d.title || d.doc_type || "";
    const q = (searchQuery || "").toLowerCase();

    const matchesSearch =
      sName.toLowerCase().includes(q) ||
      docNumber.toLowerCase().includes(q) ||
      nisn.toLowerCase().includes(q) ||
      title.toLowerCase().includes(q);
    if (!matchesSearch) return false;
    if (docFilter === "diproses") return d.status !== "Selesai Ditandatangani";
    if (docFilter === "selesai") return d.status === "Selesai Ditandatangani";
    return true;
  });

  const handleCreateDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) return;

    createTUDoc({
      title: docType,
      type: docType as any,
      student_name: studentName.trim(),
      student_nisn: studentNisn.trim() || "0091283741",
      class_name: studentClass || "Kelas 8A",
      request_date: "29 Agu 2026",
      status: "Menunggu Verifikasi TU",
      applicant_name: "Orang Tua / Siswa",
      purpose: docPurpose.trim() || "Keperluan Administrasi Beasiswa / Instansi",
    });

    setIsCreateDocOpen(false);
    setStudentName("");
    setStudentNisn("");
    setDocPurpose("");
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim() || !newStudentNisn.trim()) return;

    const matchedClass = classes.find((c) => c.id === newStudentClass) || classes[0];
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const pairingCode = `ARV-8A-${randomSuffix}`;

    addStudentToClass({
      student_id: `user_std_${Date.now()}`,
      user_id: `usr_${Date.now()}`,
      full_name: newStudentName.trim(),
      nisn: newStudentNisn.trim(),
      class_id: matchedClass.id,
      class_name: matchedClass.name,
      pairing_code: pairingCode,
      overall_progress: 50,
      average_score: 80.0,
      study_minutes_today: 0,
      streak_days: 1,
      xp: 200,
      tasks_completed_count: 0,
      quizzes_completed_count: 0,
      exams_completed_count: 0,
      attendance_rate: 100,
      study_status: "Aktif Belajar",
      last_active: "Baru terdaftar",
      parent_linked: false,
      subject_performance: [
        { subject_id: "sbj_mat", subject_name: "Matematika", progress: 50, score: 80, status: "Baik" },
      ],
      strong_topics: ["Orientasi Belajar"],
      weak_topics: [],
    });

    setIsAddStudentOpen(false);
    setNewStudentName("");
    setNewStudentNisn("");
  };

  return (
    <div className="space-y-5 pb-20 md:pb-8 select-none">
      {/* 1. TOP BAR TU IDENTITY */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Portal Tata Usaha & Administrasi Sekolah
              </span>
              <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#1557D6]" />
                Sistem Terintegrasi
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-display text-[#172033] mt-1.5">
              Administrasi & Persuratan Sekolah
            </h1>
            <p className="text-xs text-[#667085] mt-0.5">
              Staf Administrasi: <strong className="text-[#172033]">{currentUser.full_name}</strong> • Penerbitan Surat Resmi, Verifikasi Dokumen, & Data Siswa
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setIsCreateDocOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-2xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Buat Surat Baru</span>
            </button>
            <button
              onClick={() => setIsAddStudentOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Registrasi Siswa</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. SUMMARY STATS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
            <span>Total Permohonan Surat</span>
            <FileText className="w-4 h-4 text-[#1557D6]" />
          </div>
          <div className="text-2xl font-bold font-display text-[#172033] mt-1">
            {tuDocs.length} Berkas
          </div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Semua terekam di buku induk</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
            <span>Selesai Ditandatangani</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold font-display text-emerald-700 mt-1">
            {tuDocs.filter((d) => d.status === "Selesai Ditandatangani").length} Surat
          </div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Siap diunduh pemohon</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
            <span>Total Siswa Terdaftar</span>
            <Users className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold font-display text-purple-900 mt-1">
            {students.length} Siswa
          </div>
          <div className="text-[10px] text-purple-600 font-semibold mt-0.5">Dalam {classes.length} Rombel</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
            <span>Status Layanan TU</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold font-display text-emerald-700 mt-1">
            Lancar & Siap
          </div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">SLA Pembuatan &lt; 24 Jam</div>
        </div>
      </div>

      {/* 3. TABS */}
      <div className="bg-white p-1.5 rounded-2xl border border-[#E7EAF0] flex overflow-x-auto no-scrollbar shadow-2xs">
        {[
          { id: "persuratan", label: `Layanan Persuratan Resmi (${tuDocs.length})` },
          { id: "data_siswa", label: `Buku Induk & Data Siswa (${students.length})` },
          { id: "administrasi_iuran", label: "Administrasi Layanan & Iuran" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setInternalTab(tab.id as any);
              if (activeTab !== "beranda") {
                setActiveTab("beranda");
              }
            }}
            className={`px-4 py-2 text-xs font-bold rounded-xl shrink-0 transition-all cursor-pointer ${
              currentTab === tab.id
                ? "bg-[#1557D6] text-white shadow-2xs"
                : "text-[#667085] hover:text-[#172033]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 4. TAB CONTENTS */}

      {/* TAB 1: PERSURATAN */}
      {currentTab === "persuratan" && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari nama siswa, nomor surat, jenis..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl border border-[#E7EAF0] bg-[#F7F9FC] focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto">
              {[
                { id: "all", label: "Semua Surat" },
                { id: "diproses", label: "Sedang Diproses" },
                { id: "selesai", label: "Selesai / Tervalidasi" },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setDocFilter(f.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all cursor-pointer ${
                    docFilter === f.id
                      ? "bg-[#1557D6] text-white"
                      : "bg-[#F7F9FC] text-[#667085] hover:bg-[#E7EAF0]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredDocs.length > 0 ? (
            <div className="space-y-3">
              {filteredDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-[#1557D6] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                          {doc.title || doc.doc_type}
                        </span>
                        <span className="text-xs font-mono text-[#667085]">{doc.doc_number}</span>
                      </div>
                      <h4 className="text-sm font-bold text-[#172033] mt-1.5">
                        {doc.student_name || doc.recipient_name} ({doc.class_name})
                      </h4>
                      <p className="text-xs text-[#667085] mt-0.5">
                        NISN: {doc.student_nisn || doc.recipient_nisn} • Keperluan: {doc.purpose}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                          doc.status === "Selesai Ditandatangani"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}
                      >
                        {doc.status}
                      </span>
                      <button
                        onClick={() => deleteTUDoc(doc.id)}
                        className="p-1.5 rounded-lg text-[#667085] hover:text-rose-600 hover:bg-rose-50"
                        title="Hapus Surat"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#E7EAF0] flex items-center justify-between text-xs">
                    <span className="text-[11px] text-[#667085]">Pengajuan: {doc.request_date}</span>
                    <div className="flex items-center gap-2">
                      {doc.status !== "Selesai Ditandatangani" && (
                        <button
                          onClick={() => updateDocStatus(doc.id, "Selesai Ditandatangani")}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700 text-xs flex items-center gap-1"
                        >
                          <Check className="w-3 h-3" />
                          Setujui & Tandatangani
                        </button>
                      )}
                      <button
                        onClick={() => setPreviewDoc(doc)}
                        className="px-2.5 py-1 rounded-lg bg-white border border-[#E7EAF0] text-[#1557D6] font-bold hover:bg-blue-50 text-xs flex items-center gap-1"
                      >
                        <Printer className="w-3 h-3" />
                        Cetak PDF
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-xs text-[#667085] space-y-2">
              <FileText className="w-8 h-8 text-[#667085]/40 mx-auto" />
              <p>Belum ada surat yang sesuai kriteria pencarian.</p>
              <button
                onClick={() => setIsCreateDocOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1557D6] text-white text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
                Buat Surat Baru
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: DATA SISWA */}
      {currentTab === "data_siswa" && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#172033]">
              Buku Induk & Manajemen Data Siswa ({students.length})
            </h3>
            <button
              onClick={() => setIsAddStudentOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
            >
              <Plus className="w-3.5 h-3.5" />
              Registrasi Siswa
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E7EAF0] text-[#667085] font-bold">
                  <th className="pb-3 pl-2">Siswa</th>
                  <th className="pb-3">NISN</th>
                  <th className="pb-3">Rombel</th>
                  <th className="pb-3">Kode Pairing Ortu</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 pr-2 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EAF0]">
                {students.map((st) => (
                  <tr key={st.id} className="hover:bg-[#F7F9FC]">
                    <td className="py-3 pl-2">
                      <div className="font-bold text-[#172033]">{st.full_name}</div>
                    </td>
                    <td className="py-3 font-mono text-[11px] text-[#667085]">{st.nisn}</td>
                    <td className="py-3 text-[#172033]">{st.class_name}</td>
                    <td className="py-3 font-mono font-bold text-[#1557D6]">{st.pairing_code}</td>
                    <td className="py-3">
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {st.study_status}
                      </span>
                    </td>
                    <td className="py-3 pr-2 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setActiveStudentDetail(st)}
                          className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#1557D6] text-xs font-bold hover:bg-blue-100"
                        >
                          Detail
                        </button>
                        <button
                          onClick={() => deleteStudent(st.id)}
                          className="p-1 text-[#667085] hover:text-rose-600 rounded-lg hover:bg-rose-50"
                          title="Hapus Siswa"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ADMINISTRASI IURAN */}
      {currentTab === "administrasi_iuran" && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#172033]">
                Catatan Administrasi & Iuran Sekolah
              </h3>
              <p className="text-xs text-[#667085]">
                Rekapitulasi pencatatan sumbangan pembinaan pendidikan (SPP) dan iuran resmi.
              </p>
            </div>
            <button
              onClick={() => showToast("Laporan keuangan kas sekolah diekspor.")}
              className="px-3 py-1.5 rounded-xl bg-[#172033] text-white text-xs font-bold"
            >
              Ekspor Buku Kas
            </button>
          </div>

          <div className="space-y-2.5">
            {students.slice(0, 10).map((st, idx) => (
              <div
                key={st.id}
                className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <div className="text-xs font-bold text-[#172033]">{st.full_name} ({st.class_name})</div>
                  <div className="text-[11px] text-[#667085]">NISN: {st.nisn} • Iuran Bulan Agustus 2026</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                    Lunas (Tervalidasi TU)
                  </span>
                  <button
                    onClick={() => showToast(`Kuitansi iuran untuk ${st.full_name} dicetak.`)}
                    className="p-1.5 rounded-lg bg-white border border-[#E7EAF0] text-[#667085] hover:text-[#1557D6]"
                    title="Cetak Kuitansi"
                  >
                    <Printer className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CREATE DOC MODAL */}
      {isCreateDocOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#1557D6]" />
              Terbitkan Surat Keterangan / Dokumen Resmi
            </h3>
            <form onSubmit={handleCreateDoc} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Jenis Dokumen Surat</label>
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                >
                  <option value="Surat Keterangan Aktif Siswa">Surat Keterangan Aktif Siswa</option>
                  <option value="Surat Rekomendasi Lomba / Beasiswa">Surat Rekomendasi Lomba / Beasiswa</option>
                  <option value="Surat Keterangan Pindah / Mutasi">Surat Keterangan Pindah / Mutasi</option>
                  <option value="Legalisir Rapor Digital">Legalisir Rapor Digital</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Nama Siswa / Pemohon</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Muhammad Fajar Pratama"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">NISN</label>
                  <input
                    type="text"
                    placeholder="009..."
                    value={studentNisn}
                    onChange={(e) => setStudentNisn(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Kelas</label>
                  <input
                    type="text"
                    placeholder="Kelas 8A"
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Tujuan / Keperluan Surat</label>
                <textarea
                  rows={2}
                  placeholder="Contoh: Syarat pendaftaran Program Indonesia Pintar (PIP)"
                  value={docPurpose}
                  onChange={(e) => setDocPurpose(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateDocOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
                >
                  Terbitkan Dokumen
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD STUDENT MODAL */}
      {isAddStudentOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-600" />
              Registrasi Siswa Baru ke Buku Induk
            </h3>
            <form onSubmit={handleAddStudent} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Nama Lengkap Siswa</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Siti Aisyah Nurhaliza"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">NISN (10 Digit)</label>
                <input
                  type="text"
                  required
                  placeholder="0098765432"
                  value={newStudentNisn}
                  onChange={(e) => setNewStudentNisn(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Pilih Rombongan Belajar</label>
                <select
                  value={newStudentClass}
                  onChange={(e) => setNewStudentClass(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                >
                  {classes.map((cls) => (
                    <option key={cls.id} value={cls.id}>
                      {cls.name} ({cls.grade})
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddStudentOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
                >
                  Simpan ke Buku Induk
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PRINT PREVIEW MODAL */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-3xl border border-[#E7EAF0] shadow-2xl p-6 space-y-4 text-center">
            <div className="border-b-2 border-[#172033] pb-3 text-center">
              <div className="text-xs font-bold uppercase tracking-wider text-[#172033]">
                PEMERINTAH DAERAH PROVINSI DKI JAKARTA
              </div>
              <div className="text-sm font-extrabold text-[#172033]">
                SMP NEGERI 1 ARVORA NUSANTARA
              </div>
              <div className="text-[10px] text-[#667085]">
                NPSN: 20104567 • Jl. Merdeka Pendidikan No. 45 Jakarta Pusat
              </div>
            </div>

            <div className="py-2 text-left space-y-2">
              <div className="text-center font-bold text-xs underline uppercase">
                {previewDoc.title || previewDoc.doc_type}
              </div>
              <div className="text-center text-[10px] font-mono text-[#667085]">
                Nomor: {previewDoc.doc_number}
              </div>
              <p className="text-xs text-[#172033] pt-2 leading-relaxed">
                Kepala SMP Negeri 1 ARVORA Nusantara menerangkan bahwa:
              </p>
              <div className="bg-[#F7F9FC] p-3 rounded-xl text-xs space-y-1">
                <div>Nama: <strong>{previewDoc.student_name || previewDoc.recipient_name}</strong></div>
                <div>NISN: <strong>{previewDoc.student_nisn || previewDoc.recipient_nisn}</strong></div>
                <div>Kelas: <strong>{previewDoc.class_name}</strong></div>
                <div>Keperluan: <strong>{previewDoc.purpose}</strong></div>
              </div>
              <p className="text-xs text-[#172033] leading-relaxed">
                Adalah benar siswa aktif terdaftar pada Tahun Pelajaran 2026/2027.
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[#E7EAF0]">
              <button
                onClick={() => setPreviewDoc(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
              >
                Tutup
              </button>
              <button
                onClick={() => {
                  showToast("Dokumen resmi siap dicetak");
                  setPreviewDoc(null);
                }}
                className="px-4 py-2 rounded-xl bg-[#1557D6] text-white text-xs font-bold"
              >
                Cetak Dokumen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
