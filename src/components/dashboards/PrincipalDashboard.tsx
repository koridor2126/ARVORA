import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  School as SchoolIcon,
  Users,
  Award,
  TrendingUp,
  BarChart3,
  BookOpen,
  Bell,
  Plus,
  Download,
  Calendar,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  FileText,
  ShieldCheck,
  Building,
  Layers,
  Trash2,
  Mail,
  Phone,
} from "lucide-react";

export const PrincipalDashboard: React.FC = () => {
  const {
    currentUser,
    school,
    classes,
    students,
    announcements,
    staffMembers,
    createAnnouncement,
    deleteAnnouncement,
    addStaffMember,
    deleteStaffMember,
    activeTab,
    setActiveTab,
    showToast,
  } = useApp();

  const [internalTab, setInternalTab] = useState<"ikhtisar" | "akademik_sekolah" | "sdm_guru" | "pengumuman">("ikhtisar");
  const [isAnnounceModalOpen, setIsAnnounceModalOpen] = useState<boolean>(false);
  const [isAddStaffModalOpen, setIsAddStaffModalOpen] = useState<boolean>(false);

  // Announcement Form State
  const [announceTitle, setAnnounceTitle] = useState<string>("");
  const [announceContent, setAnnounceContent] = useState<string>("");
  const [announceTarget, setAnnounceTarget] = useState<"all" | "parents" | "teachers" | "students">("all");
  const [announceBadge, setAnnounceBadge] = useState<string>("Pengumuman Resmi");

  // Add Staff Form State
  const [newStaffName, setNewStaffName] = useState<string>("");
  const [newStaffEmail, setNewStaffEmail] = useState<string>("");
  const [newStaffRole, setNewStaffRole] = useState<string>("Guru Matematika & Wali Kelas");
  const [newStaffNip, setNewStaffNip] = useState<string>("");

  // Determine current active tab
  const currentTab = 
    activeTab === "akademik_sekolah" ? "akademik_sekolah" :
    activeTab === "sdm_guru" ? "sdm_guru" :
    internalTab;

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announceTitle.trim()) return;

    createAnnouncement({
      title: announceTitle.trim(),
      content: announceContent.trim(),
      target_audience: announceTarget,
      badge_label: announceBadge,
      author_id: currentUser.id,
      author_name: `${currentUser.full_name} (Kepala Sekolah)`,
      is_pinned: true,
    });

    setIsAnnounceModalOpen(false);
    setAnnounceTitle("");
    setAnnounceContent("");
  };

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffName.trim() || !newStaffEmail.trim()) return;

    addStaffMember({
      full_name: newStaffName.trim(),
      email: newStaffEmail.trim(),
      role_title: newStaffRole,
      nip: newStaffNip.trim() || "19870512 201001 1 008",
      phone: "+62 812-3456-7890",
      status: "active",
    });

    setIsAddStaffModalOpen(false);
    setNewStaffName("");
    setNewStaffEmail("");
    setNewStaffNip("");
  };

  return (
    <div className="space-y-5 pb-20 md:pb-8 select-none">
      {/* 1. PRINCIPAL IDENTITY & SCHOOL HEADER */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                Portal Manajemen Eksekutif & Kepala Sekolah
              </span>
              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Akreditasi A
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-display text-[#172033] mt-1.5">
              {school.name}
            </h1>
            <p className="text-xs text-[#667085] mt-0.5">
              NPSN: {school.npsn} • Kepala Sekolah: <strong className="text-[#172033]">{currentUser.full_name}</strong> • Tahun Ajaran {school.academic_year}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setIsAnnounceModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold border border-purple-200 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Terbitkan Pengumuman</span>
            </button>
            <button
              onClick={() => setIsAddStaffModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#1557D6] text-xs font-bold border border-blue-200 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Guru/Staf</span>
            </button>
            <button
              onClick={() => showToast("Laporan Eksekutif Mutu Sekolah (PDF) sedang diunduh...")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#172033] hover:bg-[#25324D] text-white text-xs font-bold shadow-2xs transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh Laporan Mutu</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. EXECUTIVE METRIC SUMMARY */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
            <span>Total Siswa Terdaftar</span>
            <Users className="w-4 h-4 text-[#1557D6]" />
          </div>
          <div className="text-2xl font-bold font-display text-[#172033] mt-1">
            {students.length} Siswa
          </div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">{classes.length} Rombongan Belajar</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
            <span>Pendidik & Tenaga Kependidikan</span>
            <Building className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold font-display text-purple-900 mt-1">
            {staffMembers.length} Pendidik
          </div>
          <div className="text-[10px] text-purple-600 font-semibold mt-0.5">Sertifikasi & Kualifikasi Lengkap</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
            <span>Rata-rata Nilai Sekolah</span>
            <Award className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold font-display text-emerald-700 mt-1">
            {students.length > 0 
              ? (students.reduce((a, b) => a + (b.average_score || 0), 0) / students.length).toFixed(1)
              : "0.0"} <span className="text-xs font-normal text-[#667085]">/ 100</span>
          </div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Target KKM Tercapai</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
          <div className="text-[11px] font-semibold text-[#667085] flex items-center justify-between">
            <span>Pengumuman Sekolah</span>
            <Bell className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-bold font-display text-[#172033] mt-1">
            {announcements.length} Surat
          </div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Tersinkronisasi Real-time</div>
        </div>
      </div>

      {/* 3. TABS */}
      <div className="bg-white p-1.5 rounded-2xl border border-[#E7EAF0] flex overflow-x-auto no-scrollbar shadow-2xs">
        {[
          { id: "ikhtisar", label: "Ringkasan Mutu & Kurikulum" },
          { id: "akademik_sekolah", label: `Capaian Rombel (${classes.length} Kelas)` },
          { id: "sdm_guru", label: `Direktori SDM Guru & Staf (${staffMembers.length})` },
          { id: "pengumuman", label: `Warta & Surat Edaran (${announcements.length})` },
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
      {(currentTab === "ikhtisar" || currentTab === "akademik_sekolah") && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#172033]">
                Evaluasi Capaian Rombel & Kinerja Kelas
              </h3>
              <p className="text-xs text-[#667085]">
                Pemantauan komparasi nilai rata-rata, tingkat kehadiran, dan wali kelas pendamping.
              </p>
            </div>
            <button
              onClick={() => showToast("Laporan evaluasi rombel berhasil diekspor.")}
              className="px-3 py-1.5 rounded-xl bg-purple-50 text-purple-700 text-xs font-bold border border-purple-200"
            >
              Ekspor Rekap
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {classes.map((cls) => {
              const clsStudents = students.filter((s) => s.class_id === cls.id);
              const avgScore = clsStudents.length > 0 
                ? (clsStudents.reduce((a, b) => a + (b.average_score || 0), 0) / clsStudents.length).toFixed(1)
                : "0.0";

              return (
                <div key={cls.id} className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                        {cls.grade}
                      </span>
                      <h4 className="text-sm font-bold text-[#172033] mt-1">{cls.name}</h4>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-[#1557D6]">{clsStudents.length} Siswa</div>
                      <div className="text-[10px] text-emerald-600 font-semibold">Rata-rata: {avgScore}</div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#E7EAF0] flex items-center justify-between text-xs text-[#667085]">
                    <span>Wali Kelas: <strong className="text-[#172033]">{cls.homeroom_teacher_name}</strong></span>
                    <span className="text-emerald-700 font-bold">100% Aktif</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {currentTab === "sdm_guru" && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#172033]">
                Direktori Tenaga Pendidik & Kependidikan
              </h3>
              <p className="text-xs text-[#667085]">
                Daftar lengkap dewan guru, jabatan, NIP, dan status keaktifan mengajar.
              </p>
            </div>
            <button
              onClick={() => setIsAddStaffModalOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah Guru Baru
            </button>
          </div>

          <div className="space-y-2.5">
            {staffMembers.map((staff) => (
              <div
                key={staff.id}
                className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold text-sm border border-purple-200">
                    {staff.full_name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#172033] flex items-center gap-2">
                      <span>{staff.full_name}</span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.2 rounded border border-emerald-200">
                        {staff.status === "active" ? "Aktif" : staff.status}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#667085] mt-0.5">
                      {staff.role_title} • NIP: {staff.nip} • {staff.email}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => showToast(`Mengirim pesan resmi ke ${staff.full_name}`)}
                    className="p-2 rounded-xl bg-white border border-[#E7EAF0] text-[#667085] hover:text-[#1557D6]"
                    title="Kirim Pesan"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteStaffMember(staff.id)}
                    className="p-2 rounded-xl bg-white border border-[#E7EAF0] text-[#667085] hover:text-rose-600"
                    title="Hapus Staff"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {currentTab === "pengumuman" && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#172033]">
              Daftar Pengumuman Resmi & Surat Edaran
            </h3>
            <button
              onClick={() => setIsAnnounceModalOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-700"
            >
              <Plus className="w-3.5 h-3.5" />
              Terbitkan Baru
            </button>
          </div>

          <div className="space-y-3">
            {announcements.map((anc) => (
              <div key={anc.id} className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                    {anc.badge_label} • Target: {anc.target_audience}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-[#667085]">{anc.created_at}</span>
                    <button
                      onClick={() => deleteAnnouncement(anc.id)}
                      className="text-[#667085] hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <h4 className="text-xs font-bold text-[#172033]">{anc.title}</h4>
                <p className="text-xs text-[#667085]">{anc.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CREATE ANNOUNCEMENT MODAL */}
      {isAnnounceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Plus className="w-4 h-4 text-purple-600" />
              Terbitkan Pengumuman Sekolah Baru
            </h3>
            <form onSubmit={handleCreateAnnouncement} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Judul Pengumuman</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Jadwal Asesmen Sumatif Tengah Semester (ASTS)"
                  value={announceTitle}
                  onChange={(e) => setAnnounceTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Isi Pengumuman</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tuliskan detail surat edaran atau warta sekolah..."
                  value={announceContent}
                  onChange={(e) => setAnnounceContent(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Target Sasaran</label>
                  <select
                    value={announceTarget}
                    onChange={(e) => setAnnounceTarget(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                  >
                    <option value="all">Seluruh Warga Sekolah</option>
                    <option value="parents">Orang Tua & Siswa</option>
                    <option value="teachers">Dewan Guru</option>
                    <option value="students">Siswa Saja</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Label / Kategori</label>
                  <input
                    type="text"
                    value={announceBadge}
                    onChange={(e) => setAnnounceBadge(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAnnounceModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-700"
                >
                  Terbitkan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD STAFF MODAL */}
      {isAddStaffModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-3xl border border-[#E7EAF0] shadow-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#172033] flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#1557D6]" />
              Tambah Pendidik / Staf Baru
            </h3>
            <form onSubmit={handleAddStaff} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Nama Lengkap & Gelar</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Dra. Hj. Siti Rohmah, M.Pd."
                  value={newStaffName}
                  onChange={(e) => setNewStaffName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Email Resmi</label>
                <input
                  type="email"
                  required
                  placeholder="nama.guru@sekolah.sch.id"
                  value={newStaffEmail}
                  onChange={(e) => setNewStaffEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Mata Pelajaran / Posisi</label>
                  <input
                    type="text"
                    value={newStaffRole}
                    onChange={(e) => setNewStaffRole(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">NIP</label>
                  <input
                    type="text"
                    placeholder="1985..."
                    value={newStaffNip}
                    onChange={(e) => setNewStaffNip(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E7EAF0] text-xs bg-[#F7F9FC] focus:bg-white"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddStaffModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#667085] hover:bg-[#F7F9FC]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1557D6] text-white text-xs font-bold hover:bg-[#1244A8]"
                >
                  Daftarkan Staf
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
