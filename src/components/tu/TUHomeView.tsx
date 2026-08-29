import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import {
  GraduationCap,
  Users,
  School,
  HeartHandshake,
  ShieldCheck,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
  Search,
  Bell,
  Check,
  Ban,
  FileSpreadsheet,
  Megaphone,
  ChevronRight,
  RefreshCw,
  Phone,
  Mail,
  MapPin,
  FileText,
  UserCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import { TUAddStudentModal } from "./modals/TUAddStudentModal";
import { TUAddTeacherModal } from "./modals/TUAddTeacherModal";
import { TUManageClassesModal } from "./modals/TUManageClassesModal";
import { TUVerificationModal } from "./modals/TUVerificationModal";
import { TUCreateAnnouncementModal } from "./modals/TUCreateAnnouncementModal";
import { TUReportsModal } from "./modals/TUReportsModal";

interface TUHomeViewProps {
  onNavigateTab?: (tabId: "siswa" | "guru" | "administrasi") => void;
}

export const TUHomeView: React.FC<TUHomeViewProps> = ({ onNavigateTab }) => {
  const {
    currentUser,
    school,
    students,
    staffMembers,
    classes,
    parentLinks,
    tuDocs,
    verifications,
    auditLogs,
    verifyUser,
    updateDocStatus,
    addAuditLog,
    unreadNotificationsCount,
    setIsNotificationModalOpen,
    setActiveStudentDetail,
    showToast,
  } = useApp();

  // Loading & Error states
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  // Search Query
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Modals state
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [isAddTeacherOpen, setIsAddTeacherOpen] = useState(false);
  const [isManageClassesOpen, setIsManageClassesOpen] = useState(false);
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);
  const [verificationFilter, setVerificationFilter] = useState<"all" | "siswa" | "guru" | "orang_tua" | "dokumen">("all");
  const [isCreateAnnouncementOpen, setIsCreateAnnouncementOpen] = useState(false);
  const [isReportsOpen, setIsReportsOpen] = useState(false);

  // Simulate quick initial data resolution
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, []);

  const handleRetry = () => {
    setIsError(false);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 600);
  };

  // Filter school-scoped data
  const schoolStudents = students.filter((s) => !s.school_id || s.school_id === school.id);
  const schoolStaff = staffMembers.filter((s) => !s.school_id || s.school_id === school.id);
  const schoolTeachers = schoolStaff.filter(
    (s) => s.role === "guru" || s.role_title.toLowerCase().includes("guru") || (s.subjects && s.subjects.length > 0)
  );
  const schoolClasses = classes.filter((c) => !c.school_id || c.school_id === school.id);
  const schoolParentLinks = parentLinks.filter((p) => !p.school_id || p.school_id === school.id);
  const linkedParentsCount = schoolStudents.filter((s) => s.parent_linked).length || schoolParentLinks.length;

  // Pending Verifications & Requests
  const pendingUserVerifications = verifications.filter(
    (v) => (!v.school_id || v.school_id === school.id) && v.status === "Menunggu Verifikasi"
  );
  const pendingDocs = tuDocs.filter(
    (d) => (!d.school_id || d.school_id === school.id) && d.status !== "Selesai Ditandatangani" && d.status !== "Ditolak"
  );
  const pendingParentRequests = schoolParentLinks.filter((p) => p.status === "pending");

  const totalPending = pendingUserVerifications.length + pendingDocs.length + pendingParentRequests.length;
  const pendingStudentsCount = pendingUserVerifications.filter((v) => v.role === "siswa").length;
  const pendingTeachersCount = pendingUserVerifications.filter((v) => v.role === "guru").length;
  const pendingParentsCount = pendingUserVerifications.filter((v) => v.role === "orang_tua").length + pendingParentRequests.length;
  const pendingDocsCount = pendingDocs.length;

  // Recent Administrative Activities
  // Compute from auditLogs or derive from recent actions
  const recentActivities = auditLogs.slice(0, 5);

  // Quick Search Results
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchResultsStudents = normalizedQuery
    ? schoolStudents.filter(
        (s) =>
          s.full_name.toLowerCase().includes(normalizedQuery) ||
          s.nisn.includes(normalizedQuery) ||
          s.class_name.toLowerCase().includes(normalizedQuery)
      )
    : [];

  const searchResultsTeachers = normalizedQuery
    ? schoolStaff.filter(
        (t) =>
          t.full_name.toLowerCase().includes(normalizedQuery) ||
          t.nip.includes(normalizedQuery) ||
          t.role_title.toLowerCase().includes(normalizedQuery)
      )
    : [];

  const searchResultsClasses = normalizedQuery
    ? schoolClasses.filter(
        (c) =>
          c.name.toLowerCase().includes(normalizedQuery) ||
          c.grade.toLowerCase().includes(normalizedQuery)
      )
    : [];

  const searchResultsDocs = normalizedQuery
    ? tuDocs.filter(
        (d) =>
          d.doc_number.toLowerCase().includes(normalizedQuery) ||
          (d.title || d.doc_type || "").toLowerCase().includes(normalizedQuery) ||
          (d.student_name || d.recipient_name || "").toLowerCase().includes(normalizedQuery)
      )
    : [];

  const hasSearchResults =
    searchResultsStudents.length > 0 ||
    searchResultsTeachers.length > 0 ||
    searchResultsClasses.length > 0 ||
    searchResultsDocs.length > 0;

  // Format relative time helper
  const getRelativeTime = (timestamp?: string) => {
    if (!timestamp) return "Baru saja";
    try {
      const date = new Date(timestamp);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      if (diffMins < 1) return "Baru saja";
      if (diffMins < 60) return `${diffMins} menit lalu`;
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours < 24) return `${diffHours} jam lalu`;
      const diffDays = Math.floor(diffHours / 24);
      return `${diffDays} hari lalu`;
    } catch {
      return "Baru saja";
    }
  };

  // Quick Action Handler for Priority Verification
  const handleQuickApproveVerification = (verifId: string, name: string) => {
    verifyUser(verifId, "Disetujui", "Disetujui oleh Staf Tata Usaha");
    addAuditLog({
      actor_name: currentUser.full_name || "Staf Tata Usaha",
      actor_role: "Staf TU",
      action: `Verifikasi Cepat Disetujui: ${name}`,
      target: "Pusat Verifikasi Staf TU",
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });
  };

  const handleQuickApproveDoc = (docId: string, docTitle: string) => {
    updateDocStatus(docId, "Selesai Ditandatangani");
    addAuditLog({
      actor_name: currentUser.full_name || "Staf Tata Usaha",
      actor_role: "Staf TU",
      action: `Verifikasi Surat Cepat: ${docTitle}`,
      target: "Administrasi Persuratan TU",
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });
  };

  // Render Error State
  if (isError) {
    return (
      <div className="bg-white p-8 rounded-3xl border border-[#E7EAF0] shadow-xs text-center space-y-4 my-6">
        <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-100">
          <AlertCircle className="w-7 h-7" />
        </div>
        <div>
          <h3 className="text-base font-bold text-[#172033]">Data belum dapat dimuat</h3>
          <p className="text-xs text-[#667085] mt-1 max-w-sm mx-auto">
            Terjadi kendala saat menyinkronkan data administrasi sekolah. Silakan coba lagi.
          </p>
        </div>
        <button
          onClick={handleRetry}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold transition-colors cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Coba Lagi</span>
        </button>
      </div>
    );
  }

  // Render Skeleton Loading State
  if (isLoading) {
    return (
      <div className="space-y-5 animate-pulse select-none">
        {/* Header Skeleton */}
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] space-y-3">
          <div className="h-4 w-40 bg-slate-200 rounded-full" />
          <div className="h-7 w-64 bg-slate-200 rounded-xl" />
          <div className="h-4 w-52 bg-slate-100 rounded-md" />
        </div>

        {/* Stats Grid Skeleton */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white p-4 rounded-2xl border border-[#E7EAF0] space-y-2">
              <div className="h-3.5 w-20 bg-slate-200 rounded" />
              <div className="h-8 w-16 bg-slate-200 rounded-lg" />
              <div className="h-3 w-28 bg-slate-100 rounded" />
            </div>
          ))}
        </div>

        {/* Action Buttons Skeleton */}
        <div className="bg-white p-5 rounded-3xl border border-[#E7EAF0] space-y-3">
          <div className="h-4 w-32 bg-slate-200 rounded" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-20 bg-slate-100 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 pb-20 md:pb-10 select-none">
      {/* 1. HEADER SECTION */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Pusat Administrasi & Tata Usaha
              </span>
              <span className="text-[10px] font-semibold text-[#1557D6] bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#1557D6]" />
                NPSN: {school.npsn || "10203040"}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold font-display text-[#172033] mt-2">
              Selamat Datang{currentUser.full_name ? `, ${currentUser.full_name}` : ""}
            </h1>

            <div className="text-xs text-[#667085] mt-1 flex items-center gap-2 flex-wrap font-medium">
              <strong className="text-[#172033] font-bold">{school.name}</strong>
              <span className="text-slate-300">•</span>
              <span>Tahun Ajaran: <strong className="text-[#172033]">{school.academic_year || "2026/2027 Ganjil"}</strong></span>
              <span className="text-slate-300">•</span>
              <span>Semester: <strong className="text-[#172033]">{school.semester || "Ganjil"}</strong></span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-center">
            {/* Direct Notification Icon */}
            <button
              onClick={() => setIsNotificationModalOpen(true)}
              className="relative p-2.5 rounded-2xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#172033] border border-[#E7EAF0] transition-colors cursor-pointer"
              title="Notifikasi Masuk"
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-extrabold flex items-center justify-center ring-2 ring-white">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            {/* Quick Refresh Button */}
            <button
              onClick={() => {
                showToast("Data administrasi sekolah disinkronkan.");
              }}
              className="p-2.5 rounded-2xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#667085] hover:text-[#172033] border border-[#E7EAF0] transition-colors cursor-pointer"
              title="Perbarui Data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. QUICK SEARCH BAR */}
      <div className="relative">
        <div className="relative bg-white rounded-2xl border border-[#E7EAF0] shadow-xs overflow-hidden">
          <Search className="w-4 h-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Pencarian Cepat: Cari nama siswa, NISN, guru, NIP, rombel kelas, atau nomor surat..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            className="w-full pl-10 pr-4 py-3 text-xs bg-transparent focus:outline-none text-[#172033] placeholder:text-[#667085]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#667085] hover:text-[#172033] px-2 py-0.5 rounded-lg hover:bg-[#F7F9FC]"
            >
              Bersihkan
            </button>
          )}
        </div>

        {/* Live Search Results Popup */}
        {searchQuery.trim().length > 0 && (
          <div className="absolute top-full left-0 right-0 z-30 mt-2 bg-white rounded-2xl border border-[#E7EAF0] shadow-xl p-3.5 space-y-3 max-h-96 overflow-y-auto animate-fade-in">
            <div className="flex items-center justify-between border-b border-[#E7EAF0] pb-2">
              <span className="text-[11px] font-bold text-[#667085] uppercase tracking-wider">
                Hasil Pencarian ({school.name})
              </span>
              <button
                onClick={() => setSearchQuery("")}
                className="text-[11px] font-bold text-[#1557D6] hover:underline"
              >
                Tutup
              </button>
            </div>

            {hasSearchResults ? (
              <div className="space-y-3">
                {/* Siswa Results */}
                {searchResultsStudents.length > 0 && (
                  <div>
                    <div className="text-[10px] font-bold text-[#1557D6] uppercase mb-1.5 flex items-center gap-1">
                      <GraduationCap className="w-3 h-3" />
                      <span>Siswa ({searchResultsStudents.length})</span>
                    </div>
                    <div className="space-y-1.5">
                      {searchResultsStudents.slice(0, 4).map((s) => (
                        <div
                          key={s.id}
                          onClick={() => {
                            setActiveStudentDetail(s);
                            setSearchQuery("");
                          }}
                          className="p-2 rounded-xl bg-[#F7F9FC] hover:bg-blue-50 border border-[#E7EAF0] flex items-center justify-between cursor-pointer transition-colors"
                        >
                          <div>
                            <div className="text-xs font-bold text-[#172033]">{s.full_name}</div>
                            <div className="text-[10px] text-[#667085]">
                              NISN: {s.nisn} • {s.class_name} • Status: {s.study_status}
                            </div>
                          </div>
                          <ChevronRight className="w-3.5 h-3.5 text-[#667085]" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Guru Results */}
                {searchResultsTeachers.length > 0 && (
                  <div>
                    <div className="text-[10px] font-bold text-emerald-700 uppercase mb-1.5 flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      <span>Pendidik & Staf ({searchResultsTeachers.length})</span>
                    </div>
                    <div className="space-y-1.5">
                      {searchResultsTeachers.slice(0, 3).map((t) => (
                        <div
                          key={t.id}
                          className="p-2 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0] flex items-center justify-between"
                        >
                          <div>
                            <div className="text-xs font-bold text-[#172033]">{t.full_name}</div>
                            <div className="text-[10px] text-[#667085]">
                              {t.role_title} • NIP: {t.nip} • {(t.subjects || []).join(", ") || "Umum"}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Class Results */}
                {searchResultsClasses.length > 0 && (
                  <div>
                    <div className="text-[10px] font-bold text-purple-700 uppercase mb-1.5 flex items-center gap-1">
                      <School className="w-3 h-3" />
                      <span>Rombel Kelas ({searchResultsClasses.length})</span>
                    </div>
                    <div className="space-y-1.5">
                      {searchResultsClasses.map((c) => (
                        <div
                          key={c.id}
                          className="p-2 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0] flex items-center justify-between"
                        >
                          <div className="text-xs font-bold text-[#172033]">{c.name} ({c.grade})</div>
                          <div className="text-[10px] text-[#667085]">
                            Wali Kelas: {c.homeroom_teacher || c.homeroom_teacher_name || "Belum ada"}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Doc Results */}
                {searchResultsDocs.length > 0 && (
                  <div>
                    <div className="text-[10px] font-bold text-amber-700 uppercase mb-1.5 flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      <span>Dokumen & Surat ({searchResultsDocs.length})</span>
                    </div>
                    <div className="space-y-1.5">
                      {searchResultsDocs.map((d) => (
                        <div
                          key={d.id}
                          className="p-2 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0] flex items-center justify-between"
                        >
                          <div>
                            <div className="text-xs font-bold text-[#172033]">{d.title || d.doc_type}</div>
                            <div className="text-[10px] font-mono text-[#667085]">
                              {d.doc_number} • {d.student_name || d.recipient_name}
                            </div>
                          </div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-700">
                            {d.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-6 text-center text-xs text-[#667085]">
                Tidak ada data yang cocok dengan "{searchQuery}" pada pangkalan data {school.name}.
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. RINGKASAN DATA SEKOLAH (Summary Cards) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Total Siswa */}
        <div
          onClick={() => onNavigateTab && onNavigateTab("siswa")}
          className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E7EAF0] shadow-xs hover:border-[#1557D6] transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[#667085] text-xs font-semibold">
            <span>Total Siswa</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#1557D6] flex items-center justify-center group-hover:scale-110 transition-transform">
              <GraduationCap className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-display text-[#172033] mt-2">
            {schoolStudents.length}
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <span>{schoolStudents.length > 0 ? "Siswa Aktif Terdaftar" : "Belum ada data siswa"}</span>
          </div>
        </div>

        {/* Total Guru */}
        <div
          onClick={() => onNavigateTab && onNavigateTab("guru")}
          className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E7EAF0] shadow-xs hover:border-emerald-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[#667085] text-xs font-semibold">
            <span>Total Guru & Staf</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-display text-[#172033] mt-2">
            {schoolStaff.length}
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <span>{schoolTeachers.length} Guru Pengampu</span>
          </div>
        </div>

        {/* Total Kelas */}
        <div
          onClick={() => setIsManageClassesOpen(true)}
          className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E7EAF0] shadow-xs hover:border-indigo-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[#667085] text-xs font-semibold">
            <span>Total Rombel Kelas</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-[#1557D6] flex items-center justify-center group-hover:scale-110 transition-transform">
              <School className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-display text-[#172033] mt-2">
            {schoolClasses.length}
          </div>
          <div className="text-[11px] text-indigo-600 font-semibold mt-1 flex items-center gap-1">
            <span>{schoolClasses.length > 0 ? "Rombongan Belajar Aktif" : "Belum ada rombel"}</span>
          </div>
        </div>

        {/* Total Orang Tua */}
        <div
          onClick={() => {
            setVerificationFilter("orang_tua");
            setIsVerificationOpen(true);
          }}
          className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E7EAF0] shadow-xs hover:border-purple-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[#667085] text-xs font-semibold">
            <span>Orang Tua Terhubung</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center group-hover:scale-110 transition-transform">
              <HeartHandshake className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-display text-[#172033] mt-2">
            {linkedParentsCount}
          </div>
          <div className="text-[11px] text-purple-600 font-semibold mt-1 flex items-center gap-1">
            <span>{linkedParentsCount > 0 ? "Akun Wali Terpasang" : "Belum ada akun terhubung"}</span>
          </div>
        </div>
      </div>

      {/* 4. PENGAJUAN MENUNGGU HIGHLIGHT CARD */}
      <div
        onClick={() => {
          setVerificationFilter("all");
          setIsVerificationOpen(true);
        }}
        className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-white p-5 rounded-3xl border border-amber-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:border-amber-400 transition-all group"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center font-bold text-xl shadow-xs group-hover:scale-105 transition-transform shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                Pengajuan Menunggu
              </span>
              <span className="text-xs font-bold text-amber-900">
                {totalPending} Permohonan
              </span>
            </div>
            <h3 className="text-base font-bold text-[#172033] mt-0.5">
              {totalPending > 0
                ? `${totalPending} Berkas / Pengajuan Perlu Ditinjau`
                : "Semua Pengajuan Administrasi Bersih & Terverifikasi"}
            </h3>
            <p className="text-xs text-[#667085] mt-0.5">
              {totalPending > 0
                ? `${pendingStudentsCount} Siswa • ${pendingTeachersCount} Guru • ${pendingParentsCount} Orang Tua • ${pendingDocsCount} Surat`
                : "Tidak ada permohonan surat atau verifikasi akun yang tertunda saat ini."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          <button className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer">
            <span>Buka Antrean</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 5. TINDAKAN CEPAT (⚡ Akses Cepat) */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#1557D6]" />
            <h3 className="text-sm font-bold text-[#172033]">⚡ Akses Cepat Staf TU</h3>
          </div>
          <span className="text-[11px] text-[#667085]">Pintasan Administrasi Harian</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {/* 1. Tambah Siswa */}
          <button
            onClick={() => setIsAddStudentOpen(true)}
            className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] hover:bg-blue-50/70 hover:border-[#1557D6] flex flex-col items-center justify-center text-center gap-2 transition-all cursor-pointer group shadow-2xs"
          >
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#1557D6] flex items-center justify-center group-hover:scale-110 transition-transform border border-blue-100">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#172033]">Tambah Siswa</span>
            <span className="text-[10px] text-[#667085]">Registrasi Buku Induk</span>
          </button>

          {/* 2. Tambah Guru */}
          <button
            onClick={() => setIsAddTeacherOpen(true)}
            className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] hover:bg-emerald-50/70 hover:border-emerald-500 flex flex-col items-center justify-center text-center gap-2 transition-all cursor-pointer group shadow-2xs"
          >
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform border border-emerald-100">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#172033]">Tambah Guru</span>
            <span className="text-[10px] text-[#667085]">Data Tenaga Pendidik</span>
          </button>

          {/* 3. Kelola Kelas */}
          <button
            onClick={() => setIsManageClassesOpen(true)}
            className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] hover:bg-indigo-50/70 hover:border-[#1557D6] flex flex-col items-center justify-center text-center gap-2 transition-all cursor-pointer group shadow-2xs"
          >
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-[#1557D6] flex items-center justify-center group-hover:scale-110 transition-transform border border-indigo-100">
              <School className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#172033]">Kelola Kelas</span>
            <span className="text-[10px] text-[#667085]">Rombel & Wali Kelas</span>
          </button>

          {/* 4. Verifikasi */}
          <button
            onClick={() => {
              setVerificationFilter("all");
              setIsVerificationOpen(true);
            }}
            className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] hover:bg-amber-50/70 hover:border-amber-500 flex flex-col items-center justify-center text-center gap-2 transition-all cursor-pointer group shadow-2xs"
          >
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center group-hover:scale-110 transition-transform border border-amber-200">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#172033]">Verifikasi</span>
            <span className="text-[10px] text-amber-700 font-semibold">{totalPending} Menunggu</span>
          </button>

          {/* 5. Buat Pengumuman */}
          <button
            onClick={() => setIsCreateAnnouncementOpen(true)}
            className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] hover:bg-purple-50/70 hover:border-purple-500 flex flex-col items-center justify-center text-center gap-2 transition-all cursor-pointer group shadow-2xs"
          >
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center group-hover:scale-110 transition-transform border border-purple-100">
              <Megaphone className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#172033]">Buat Pengumuman</span>
            <span className="text-[10px] text-[#667085]">Siaran Resmi Sekolah</span>
          </button>

          {/* 6. Laporan */}
          <button
            onClick={() => setIsReportsOpen(true)}
            className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] hover:bg-slate-100 hover:border-slate-400 flex flex-col items-center justify-center text-center gap-2 transition-all cursor-pointer group shadow-2xs"
          >
            <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform border border-slate-200">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#172033]">Pusat Laporan</span>
            <span className="text-[10px] text-[#667085]">Ekspor CSV & PDF</span>
          </button>
        </div>
      </div>

      {/* 6. VERIFIKASI PRIORITAS (⚠️ Perlu Perhatian) */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            <h3 className="text-sm font-bold text-[#172033]">⚠️ Perlu Perhatian</h3>
          </div>
          {totalPending > 0 && (
            <button
              onClick={() => {
                setVerificationFilter("all");
                setIsVerificationOpen(true);
              }}
              className="text-xs font-bold text-[#1557D6] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Lihat Semua ({totalPending})</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {totalPending > 0 ? (
          <div className="space-y-2.5">
            {/* Top pending user verifications */}
            {pendingUserVerifications.slice(0, 3).map((v) => (
              <div
                key={v.id}
                className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200 mt-0.5">
                    {v.role === "siswa" ? (
                      <GraduationCap className="w-4 h-4" />
                    ) : v.role === "guru" ? (
                      <UserCheck className="w-4 h-4" />
                    ) : (
                      <HeartHandshake className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#172033]">{v.full_name}</span>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-50 text-[#1557D6]">
                        {v.role.replace("_", " ")}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#667085] mt-0.5">
                      Identitas / NISN: <span className="font-mono text-[#172033] font-semibold">{v.identifier_number}</span> • Diajukan: {v.request_date}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => {
                      setVerificationFilter(v.role as any);
                      setIsVerificationOpen(true);
                    }}
                    className="px-3 py-1.5 rounded-xl border border-[#E7EAF0] bg-white hover:bg-slate-50 text-xs font-bold text-[#667085] cursor-pointer"
                  >
                    Tinjau
                  </button>
                  <button
                    onClick={() => handleQuickApproveVerification(v.id, v.full_name)}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 shadow-2xs cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Setujui</span>
                  </button>
                </div>
              </div>
            ))}

            {/* Top pending docs */}
            {pendingDocs.slice(0, 2).map((doc) => (
              <div
                key={doc.id}
                className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#1557D6] flex items-center justify-center shrink-0 border border-blue-200 mt-0.5">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#172033]">{doc.title || doc.doc_type}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700">
                        {doc.status}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#667085] mt-0.5">
                      Pemohon: <strong>{doc.student_name || doc.recipient_name}</strong> ({doc.class_name}) • {doc.purpose}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => handleQuickApproveDoc(doc.id, doc.title || doc.doc_type || "")}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 shadow-2xs cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Tanda Tangan TU</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center text-xs text-[#667085] space-y-2 border border-dashed border-[#E7EAF0] rounded-2xl bg-[#F7F9FC]/50">
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#172033]">Semua pengajuan telah diproses.</h4>
              <p className="text-[11px] text-[#667085] mt-0.5">Tidak ada antrean validasi dokumen atau verifikasi akun saat ini.</p>
            </div>
          </div>
        )}
      </div>

      {/* 7. GRID: AKTIVITAS TERBARU & INFORMASI SEKOLAH */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Section 4: AKTIVITAS ADMINISTRASI TERBARU (2 Cols on lg) */}
        <div className="lg:col-span-2 bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-600" />
              <h3 className="text-sm font-bold text-[#172033]">📋 Aktivitas Administrasi Terbaru</h3>
            </div>
            <span className="text-[11px] text-[#667085]">Audit Log Terenkripsi</span>
          </div>

          {recentActivities.length > 0 ? (
            <div className="divide-y divide-[#E7EAF0]">
              {recentActivities.map((act) => (
                <div key={act.id} className="py-3 flex items-start gap-3 first:pt-0 last:pb-0">
                  <div className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-200">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#172033] leading-relaxed">
                      {act.action}
                    </p>
                    <div className="text-[10px] text-[#667085] mt-0.5 flex items-center gap-2 flex-wrap">
                      <span>{getRelativeTime(act.timestamp)}</span>
                      <span>•</span>
                      <span>Oleh: <strong className="text-[#172033]">{act.actor_name}</strong></span>
                      {act.target && (
                        <>
                          <span>•</span>
                          <span className="truncate">{act.target}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-[#667085] space-y-1">
              <Clock className="w-7 h-7 text-slate-300 mx-auto" />
              <p className="font-medium">Belum ada aktivitas administrasi.</p>
              <p className="text-[10px] text-slate-400">Aktivitas registrasi dan persuratan akan terekam secara otomatis di sini.</p>
            </div>
          )}
        </div>

        {/* Section 7: INFORMASI SEKOLAH (1 Col on lg) */}
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-indigo-600" />
            <h3 className="text-sm font-bold text-[#172033]">🏫 Informasi Sekolah</h3>
          </div>

          <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] space-y-3">
            <div>
              <div className="text-xs font-bold text-[#172033]">{school.name}</div>
              <div className="text-[11px] font-semibold text-[#1557D6] mt-0.5 flex items-center gap-1.5">
                <span>NPSN: {school.npsn || "10203040"}</span>
                <span>•</span>
                <span>Akreditasi: {school.accreditation || "A"}</span>
              </div>
            </div>

            <div className="space-y-2 text-xs pt-2 border-t border-[#E7EAF0]">
              <div className="flex items-start gap-2 text-[#667085]">
                <MapPin className="w-4 h-4 shrink-0 text-[#172033] mt-0.5" />
                <span className="leading-relaxed text-[11px]">{school.address || "Jl. Pendidikan Nasional No. 45, Jakarta"}</span>
              </div>

              <div className="flex items-center gap-2 text-[#667085]">
                <Phone className="w-4 h-4 shrink-0 text-[#172033]" />
                <span className="text-[11px]">(021) 7890-1234 • 0812-9988-7766</span>
              </div>

              <div className="flex items-center gap-2 text-[#667085]">
                <Mail className="w-4 h-4 shrink-0 text-[#172033]" />
                <span className="text-[11px]">tu@{school.name.toLowerCase().replace(/[^a-z0-9]/g, "")}.sch.id</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-50/70 rounded-2xl border border-emerald-200 flex items-center justify-between text-xs text-emerald-800">
            <span className="font-semibold text-[11px]">Status Database Dapodik</span>
            <span className="font-bold text-[10px] uppercase bg-emerald-200/80 px-2 py-0.5 rounded-full">
              Sinkron Aktif
            </span>
          </div>
        </div>
      </div>

      {/* MODALS */}
      <TUAddStudentModal
        isOpen={isAddStudentOpen}
        onClose={() => setIsAddStudentOpen(false)}
      />

      <TUAddTeacherModal
        isOpen={isAddTeacherOpen}
        onClose={() => setIsAddTeacherOpen(false)}
      />

      <TUManageClassesModal
        isOpen={isManageClassesOpen}
        onClose={() => setIsManageClassesOpen(false)}
      />

      <TUVerificationModal
        isOpen={isVerificationOpen}
        defaultFilter={verificationFilter}
        onClose={() => setIsVerificationOpen(false)}
      />

      <TUCreateAnnouncementModal
        isOpen={isCreateAnnouncementOpen}
        onClose={() => setIsCreateAnnouncementOpen(false)}
      />

      <TUReportsModal
        isOpen={isReportsOpen}
        onClose={() => setIsReportsOpen(false)}
      />
    </div>
  );
};
