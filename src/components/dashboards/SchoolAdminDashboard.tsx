import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  ShieldCheck,
  Users,
  BookOpen,
  Settings,
  Bell,
  Activity,
  Plus,
  KeyRound,
  Layers,
  Trash2,
  Check,
  X,
  Edit2,
  Building,
  Save,
  CreditCard,
} from "lucide-react";
import { PaymentVerificationManager } from "../admin/PaymentVerificationManager";

export const SchoolAdminDashboard: React.FC = () => {
  const {
    school,
    staffMembers,
    students,
    classes,
    verifications,
    paymentTransactions,
    addStaffMember,
    deleteStaffMember,
    deleteStudent,
    addClass,
    deleteClass,
    verifyUser,
    updateSchoolInfo,
    activeTab,
    setActiveTab,
    showToast,
  } = useApp();

  const [internalTab, setInternalTab] = useState<"users" | "config" | "verifikasi" | "pembayaran">("users");

  // Determine current active tab
  const currentTab = 
    activeTab === "manajemen_user" ? "users" :
    activeTab === "konfigurasi" ? "config" :
    activeTab === "verifikasi_pembayaran" ? "pembayaran" :
    internalTab;

  // Add User Modal State
  const [isAddUserOpen, setIsAddUserOpen] = useState<boolean>(false);
  const [newUserName, setNewUserName] = useState<string>("");
  const [newUserEmail, setNewUserEmail] = useState<string>("");
  const [newUserRoleTitle, setNewUserRoleTitle] = useState<string>("Guru Mata Pelajaran");

  // Add Class Modal State
  const [isAddClassOpen, setIsAddClassOpen] = useState<boolean>(false);
  const [newClassName, setNewClassName] = useState<string>("");
  const [newClassGrade, setNewClassGrade] = useState<string>("Kelas 8");
  const [newClassHomeroom, setNewClassHomeroom] = useState<string>(staffMembers[0]?.full_name || "Guru Pendamping");

  // School Profile Edit State
  const [schoolName, setSchoolName] = useState<string>(school.name);
  const [schoolNpsn, setSchoolNpsn] = useState<string>(school.npsn);
  const [schoolAcademicYear, setSchoolAcademicYear] = useState<string>(school.academic_year);

  const totalUsers = staffMembers.length + students.length;

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) return;

    addStaffMember({
      full_name: newUserName.trim(),
      email: newUserEmail.trim(),
      role_title: newUserRoleTitle,
      nip: `19${Math.floor(100000000000 + Math.random() * 899999999999)}`,
      phone: "+62 812-3456-7890",
      status: "active",
    });

    setIsAddUserOpen(false);
    setNewUserName("");
    setNewUserEmail("");
  };

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName.trim()) return;

    addClass({
      school_id: school.id,
      name: newClassName.trim(),
      education_level: "smp",
      grade: newClassGrade,
      academic_year: school.academic_year,
      homeroom_teacher_id: staffMembers[0]?.id || "usr_guru",
      homeroom_teacher_name: newClassHomeroom,
      student_count: 0,
      class_progress: 0,
      active_students_today: 0,
      active_tasks_count: 0,
      active_quizzes_count: 0,
      average_class_score: 0,
    });

    setIsAddClassOpen(false);
    setNewClassName("");
  };

  const handleSaveSchoolProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateSchoolInfo({
      name: schoolName,
      npsn: schoolNpsn,
      academic_year: schoolAcademicYear,
    });
    showToast("Profil sekolah dan konfigurasi akademik berhasil diperbarui.");
  };

  return (
    <div className="space-y-5 pb-20 md:pb-8 select-none">
      {/* HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1557D6] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                Pusat Kendali Admin Sekolah & RBAC
              </span>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Akses Penuh
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-display text-[#172033] mt-1.5">
              Manajemen Sistem & Pengguna Sekolah
            </h1>
            <p className="text-xs text-[#667085] mt-0.5">
              Kelola seluruh akun guru, staf, siswa, serta konfigurasi rombongan belajar.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setIsAddUserOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-2xs transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Pengguna</span>
            </button>
            <button
              onClick={() => setIsAddClassOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold border border-purple-200 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Rombel</span>
            </button>
          </div>
        </div>

        {/* 4 STATS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Total Pendidik & Staf</span>
              <Users className="w-4 h-4 text-[#1557D6]" />
            </div>
            <div className="text-2xl font-bold text-[#172033] mt-1">{staffMembers.length} Akun</div>
            <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Guru, TU, & Kepsek</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Total Siswa Terdaftar</span>
              <BookOpen className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-[#172033] mt-1">{students.length} Siswa</div>
            <div className="text-[10px] text-purple-600 font-semibold mt-0.5">100% Memiliki NISN</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Rombel Aktif</span>
              <Layers className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-bold text-emerald-700 mt-1">{classes.length} Kelas</div>
            <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Kurikulum Merdeka</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
              <span>Antrean Verifikasi</span>
              <ShieldCheck className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl font-bold text-amber-700 mt-1">
              {verifications.filter((v) => v.status === "Menunggu Verifikasi").length} Akun
            </div>
            <div className="text-[10px] text-amber-700 font-semibold mt-0.5">Membutuhkan persetujuan</div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="bg-white p-1.5 rounded-2xl border border-[#E7EAF0] flex overflow-x-auto no-scrollbar shadow-2xs">
        {[
          { id: "users", label: `Manajemen Akun Pengguna (${totalUsers})` },
          { id: "verifikasi", label: `Antrean Akun (${verifications.filter((v) => v.status === "Menunggu Verifikasi").length})` },
          { id: "pembayaran", label: `Verifikasi Pembayaran (${paymentTransactions.filter(t => t.status === "PENDING_VERIFICATION").length})` },
          { id: "config", label: `Konfigurasi Sekolah & Rombel (${classes.length})` },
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

      {/* TAB: VERIFIKASI PEMBAYARAN */}
      {currentTab === "pembayaran" && (
        <PaymentVerificationManager />
      )}

      {/* TAB 1: USERS TABLE */}
      {currentTab === "users" && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#172033]">
              Daftar Akun Tenaga Pendidik & Kependidikan
            </h3>
            <button
              onClick={() => setIsAddUserOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah Akun
            </button>
          </div>

          <div className="space-y-2.5">
            {staffMembers.map((u) => (
              <div
                key={u.id}
                className="p-3.5 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <div className="text-xs font-bold text-[#172033] flex items-center gap-2">
                    <span>{u.full_name}</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.2 rounded border border-emerald-200">
                      {u.status === "active" ? "Aktif" : u.status}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#667085] mt-0.5">
                    {u.role_title} • {u.email}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => deleteStaffMember(u.id)}
                    className="p-1.5 rounded-lg text-[#667085] hover:text-rose-600 hover:bg-rose-50"
                    title="Hapus Akun"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: VERIFIKASI PENGGUNA */}
      {currentTab === "verifikasi" && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-[#172033]">
            Antrean Verifikasi Akun Baru
          </h3>
          {verifications.length > 0 ? (
            <div className="space-y-3">
              {verifications.map((v) => (
                <div
                  key={v.id}
                  className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#1557D6] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        {v.role.toUpperCase()}
                      </span>
                      <span className="text-xs font-bold text-[#172033]">{v.full_name}</span>
                    </div>
                    <div className="text-xs text-[#667085] mt-1">
                      Email: {v.email} • ID: {v.identifier_number} • Pengajuan: {v.request_date}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {v.status === "Menunggu Verifikasi" ? (
                      <>
                        <button
                          onClick={() => verifyUser(v.id, "Disetujui")}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Setujui
                        </button>
                        <button
                          onClick={() => verifyUser(v.id, "Ditolak")}
                          className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100 border border-rose-200 flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" />
                          Tolak
                        </button>
                      </>
                    ) : (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                        {v.status === "Disetujui" ? "✓ Telah Disetujui" : "Ditolak"}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-[#667085]">
              Tidak ada permohonan akun yang sedang menunggu verifikasi saat ini.
            </div>
          )}
        </div>
      )}

      {/* TAB 3: CONFIGURATION */}
      {currentTab === "config" && (
        <div className="space-y-5">
          {/* School Profile Form */}
          <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Building className="w-4 h-4 text-[#1557D6]" />
              Identitas & Konfigurasi Sekolah
            </h3>
            <form onSubmit={handleSaveSchoolProfile} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Nama Satuan Pendidikan</label>
                  <input
                    type="text"
                    required
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">NPSN</label>
                  <input
                    type="text"
                    required
                    value={schoolNpsn}
                    onChange={(e) => setSchoolNpsn(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Tahun Ajaran</label>
                  <input
                    type="text"
                    required
                    value={schoolAcademicYear}
                    onChange={(e) => setSchoolAcademicYear(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
                >
                  <Save className="w-3.5 h-3.5" />
                  Simpan Konfigurasi
                </button>
              </div>
            </form>
          </div>

          {/* Classes & Rombel Management */}
          <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-600" />
                Manajemen Rombongan Belajar (Rombel)
              </h3>
              <button
                onClick={() => setIsAddClassOpen(true)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-700"
              >
                <Plus className="w-3.5 h-3.5" />
                Tambah Rombel
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {classes.map((c) => (
                <div key={c.id} className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                        {c.grade}
                      </span>
                      <h4 className="text-sm font-bold text-[#172033] mt-1">{c.name}</h4>
                    </div>
                    <button
                      onClick={() => deleteClass(c.id)}
                      className="p-1.5 rounded-lg text-[#667085] hover:text-rose-600 hover:bg-rose-50"
                      title="Hapus Rombel"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-xs text-[#667085]">
                    Wali Kelas: <strong className="text-[#172033]">{c.homeroom_teacher_name}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ADD USER MODAL */}
      {isAddUserOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#1557D6]" />
              Tambah Akun Pengguna Sekolah
            </h3>
            <form onSubmit={handleAddUser} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ahmad Ridwan, S.Pd."
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Email Resmi</label>
                <input
                  type="email"
                  required
                  placeholder="nama.guru@sekolah.sch.id"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Jabatan / Mapel</label>
                <input
                  type="text"
                  value={newUserRoleTitle}
                  onChange={(e) => setNewUserRoleTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddUserOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
                >
                  Simpan Akun
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD CLASS MODAL */}
      {isAddClassOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Plus className="w-4 h-4 text-purple-600" />
              Tambah Rombongan Belajar (Rombel) Baru
            </h3>
            <form onSubmit={handleAddClass} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Nama Rombel</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Kelas 8C"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Tingkat Kelas</label>
                <select
                  value={newClassGrade}
                  onChange={(e) => setNewClassGrade(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                >
                  <option value="Kelas 7">Kelas 7</option>
                  <option value="Kelas 8">Kelas 8</option>
                  <option value="Kelas 9">Kelas 9</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Wali Kelas</label>
                <input
                  type="text"
                  required
                  placeholder="Nama Pendidik Pendamping..."
                  value={newClassHomeroom}
                  onChange={(e) => setNewClassHomeroom(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddClassOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-700"
                >
                  Simpan Rombel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
