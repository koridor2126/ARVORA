import React, { useState } from "react";
import { useApp, SUPER_ADMIN_EMAIL } from "../../context/AppContext";
import { User, UserRole } from "../../types";
import {
  Users,
  Search,
  Filter,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Eye,
  Shield,
  Phone,
  Mail,
  Building,
  Calendar,
  AlertTriangle,
  X,
} from "lucide-react";

export const SuperAdminUserManager: React.FC = () => {
  const {
    usersList,
    addUser,
    updateUser,
    updateUserStatus,
    updateUserRole,
    deleteUser,
    showToast,
  } = useApp();

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<string>("ALL");
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>("ALL");

  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedUserDetail, setSelectedUserDetail] = useState<User | null>(null);
  const [editingRoleUser, setEditingRoleUser] = useState<User | null>(null);
  const [newRoleSelection, setNewRoleSelection] = useState<UserRole>("siswa");

  // Add User Form State
  const [newFullName, setNewFullName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newRole, setNewRole] = useState<UserRole>("siswa");
  const [newPhone, setNewPhone] = useState("");
  const [newSchoolName, setNewSchoolName] = useState("");

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullName.trim() || !newEmail.trim()) {
      showToast("Nama dan email wajib diisi.");
      return;
    }

    if (usersList.some((u) => u.email.toLowerCase() === newEmail.trim().toLowerCase())) {
      showToast("Email sudah terdaftar di sistem.");
      return;
    }

    addUser({
      full_name: newFullName.trim(),
      email: newEmail.trim(),
      role: newRole,
      phone: newPhone.trim() || undefined,
      school_name: newSchoolName.trim() || undefined,
      status: "active",
    });

    setIsAddModalOpen(false);
    setNewFullName("");
    setNewEmail("");
    setNewRole("siswa");
    setNewPhone("");
    setNewSchoolName("");
  };

  const handleSaveRoleChange = () => {
    if (!editingRoleUser) return;
    if (editingRoleUser.email === SUPER_ADMIN_EMAIL && newRoleSelection !== "super_admin") {
      showToast("Role Super Admin Utama tidak dapat diubah.");
      return;
    }

    updateUserRole(editingRoleUser.id, newRoleSelection);
    setEditingRoleUser(null);
  };

  // Filtered Users
  const filteredUsers = usersList.filter((u) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      u.full_name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      (u.school_name && u.school_name.toLowerCase().includes(q)) ||
      (u.phone && u.phone.includes(q));

    const matchesRole =
      selectedRoleFilter === "ALL" || u.role === selectedRoleFilter;
    const matchesStatus =
      selectedStatusFilter === "ALL" || u.status === selectedStatusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div className="space-y-6 select-none">
      {/* 1. TOP HEADER & ACTION */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
              MANAJEMEN PENGGUNA
            </span>
            <span className="text-xs text-slate-500 font-semibold">
              {usersList.length} Akun Terdaftar
            </span>
          </div>
          <h1 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-1">
            Direktori & Hak Akses Pengguna Nasional
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Kontrol otorisasi multi-role, aktivasi akun, dan isolasi hak akses secara terpusat.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-2xs transition-colors shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Pengguna Baru</span>
        </button>
      </div>

      {/* 2. SEARCH & FILTER BAR */}
      <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs flex flex-col md:flex-row md:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari berdasarkan nama, email, sekolah, atau nomor telepon..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9.5 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1557D6]/20 focus:border-[#1557D6]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Role Filter */}
          <select
            value={selectedRoleFilter}
            onChange={(e) => setSelectedRoleFilter(e.target.value)}
            className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#1557D6]"
          >
            <option value="ALL">Semua Peran (Role)</option>
            <option value="siswa">Siswa</option>
            <option value="guru">Guru</option>
            <option value="orang_tua">Orang Tua</option>
            <option value="staf_tu">Staf TU</option>
            <option value="admin_sekolah">Admin Sekolah</option>
            <option value="kepala_sekolah">Kepala Sekolah</option>
            <option value="super_admin">Super Admin</option>
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatusFilter}
            onChange={(e) => setSelectedStatusFilter(e.target.value)}
            className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#1557D6]"
          >
            <option value="ALL">Semua Status</option>
            <option value="active">Aktif</option>
            <option value="inactive">Nonaktif</option>
            <option value="suspended">Ditangguhkan</option>
          </select>
        </div>
      </div>

      {/* 3. USERS TABLE */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Pengguna</th>
                <th className="py-3 px-4">Peran (Role)</th>
                <th className="py-3 px-4">Sekolah / Institusi</th>
                <th className="py-3 px-4">Kontak Telepon</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Terdaftar</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    <Users className="w-8 h-8 mx-auto text-slate-300 mb-2" />
                    <p className="font-semibold">Belum ada data pengguna yang sesuai.</p>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => {
                  const isSuperAdmin = user.role === "super_admin";
                  const isCanonical = user.email === SUPER_ADMIN_EMAIL;

                  return (
                    <tr key={user.id} className="hover:bg-slate-50/80 transition-colors">
                      {/* Name & Email */}
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900 flex items-center gap-1.5">
                          <span>{user.full_name}</span>
                          {isCanonical && (
                            <span className="text-[9px] font-black px-1.5 py-0.2 rounded-md bg-rose-100 text-rose-800 border border-rose-200">
                              UTAMA
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                          {user.email}
                        </div>
                      </td>

                      {/* Role Badge */}
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold border uppercase ${
                            user.role === "super_admin"
                              ? "bg-rose-50 text-rose-700 border-rose-200"
                              : user.role === "guru"
                              ? "bg-purple-50 text-purple-700 border-purple-200"
                              : user.role === "orang_tua"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : user.role === "siswa"
                              ? "bg-blue-50 text-blue-700 border-blue-200"
                              : "bg-slate-100 text-slate-700 border-slate-200"
                          }`}
                        >
                          {user.role.replace("_", " ")}
                        </span>
                      </td>

                      {/* School */}
                      <td className="py-3.5 px-4 text-slate-600">
                        {user.school_name || "—"}
                      </td>

                      {/* Phone */}
                      <td className="py-3.5 px-4 text-slate-600 font-mono text-[11px]">
                        {user.phone || "—"}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            user.status === "active"
                              ? "bg-emerald-50 text-emerald-700"
                              : user.status === "suspended"
                              ? "bg-rose-50 text-rose-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              user.status === "active" ? "bg-emerald-500" : "bg-slate-400"
                            }`}
                          />
                          {user.status === "active" ? "Aktif" : user.status === "suspended" ? "Ditangguhkan" : "Nonaktif"}
                        </span>
                      </td>

                      {/* Registered Date */}
                      <td className="py-3.5 px-4 text-slate-400 text-[11px]">
                        {new Date(user.created_at).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setSelectedUserDetail(user)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                            title="Lihat Detail"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => {
                              setEditingRoleUser(user);
                              setNewRoleSelection(user.role);
                            }}
                            className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors"
                            title="Ubah Role Otorisasi"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>

                          {user.status === "active" ? (
                            <button
                              onClick={() => updateUserStatus(user.id, "inactive")}
                              disabled={isCanonical}
                              className={`p-1.5 rounded-lg text-amber-600 hover:bg-amber-50 transition-colors ${
                                isCanonical ? "opacity-30 cursor-not-allowed" : ""
                              }`}
                              title="Nonaktifkan Akun"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          ) : (
                            <button
                              onClick={() => updateUserStatus(user.id, "active")}
                              className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors"
                              title="Aktifkan Akun"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                          )}

                          <button
                            onClick={() => {
                              if (window.confirm(`Hapus pengguna ${user.full_name}? Tindakan ini tidak dapat dibatalkan.`)) {
                                deleteUser(user.id);
                              }
                            }}
                            disabled={isCanonical}
                            className={`p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors ${
                              isCanonical ? "opacity-30 cursor-not-allowed" : ""
                            }`}
                            title={isCanonical ? "Super Admin Utama terlindungi" : "Hapus Pengguna"}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. MODAL: ADD NEW USER */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 font-display">
                Tambah Pengguna Baru
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-4 mt-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Budi Pratama, S.Pd"
                  value={newFullName}
                  onChange={(e) => setNewFullName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:ring-2 focus:ring-[#1557D6]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Alamat Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="pengguna@sekolah.sch.id"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:ring-2 focus:ring-[#1557D6]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Peran (Role) *
                </label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as UserRole)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold focus:ring-2 focus:ring-[#1557D6]"
                >
                  <option value="siswa">Siswa</option>
                  <option value="guru">Guru</option>
                  <option value="orang_tua">Orang Tua</option>
                  <option value="staf_tu">Staf TU</option>
                  <option value="admin_sekolah">Admin Sekolah</option>
                  <option value="kepala_sekolah">Kepala Sekolah</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Nomor WhatsApp / HP (Opsional)
                </label>
                <input
                  type="text"
                  placeholder="+62 812-xxxx-xxxx"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:ring-2 focus:ring-[#1557D6]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Nama Sekolah / Institusi (Opsional)
                </label>
                <input
                  type="text"
                  placeholder="SMP Negeri 1 Bandung"
                  value={newSchoolName}
                  onChange={(e) => setNewSchoolName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:ring-2 focus:ring-[#1557D6]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white font-bold text-xs shadow-2xs"
                >
                  Simpan Pengguna
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. MODAL: EDIT ROLE */}
      {editingRoleUser && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 font-display">
                Ubah Peran Pengguna
              </h3>
              <button
                onClick={() => setEditingRoleUser(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 mt-4 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="font-bold text-slate-900">{editingRoleUser.full_name}</div>
                <div className="text-slate-500 font-mono text-[11px]">{editingRoleUser.email}</div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Pilih Peran Baru:
                </label>
                <select
                  value={newRoleSelection}
                  onChange={(e) => setNewRoleSelection(e.target.value as UserRole)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-800 focus:ring-2 focus:ring-[#1557D6]"
                >
                  <option value="siswa">Siswa</option>
                  <option value="guru">Guru</option>
                  <option value="orang_tua">Orang Tua</option>
                  <option value="staf_tu">Staf TU</option>
                  <option value="admin_sekolah">Admin Sekolah</option>
                  <option value="kepala_sekolah">Kepala Sekolah</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700 mt-0.5" />
                <span>
                  Perubahan peran akan langsung mengubah dashboard dan izin akses modul pengguna saat sesi berikutnya dimuat.
                </span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingRoleUser(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleSaveRoleChange}
                  className="px-5 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white font-bold text-xs shadow-2xs"
                >
                  Perbarui Peran
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. MODAL: USER DETAIL */}
      {selectedUserDetail && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 font-display">
                Profil Lengkap Pengguna
              </h3>
              <button
                onClick={() => setSelectedUserDetail(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 mt-4 text-xs">
              <div className="p-3 rounded-2xl bg-blue-50/70 border border-blue-100 flex items-center justify-between">
                <div>
                  <div className="text-base font-bold text-slate-900 font-display">
                    {selectedUserDetail.full_name}
                  </div>
                  <div className="text-slate-500 font-mono text-[11px]">{selectedUserDetail.email}</div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white text-[#1557D6] border border-blue-200 uppercase">
                  {selectedUserDetail.role.replace("_", " ")}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-slate-400 text-[10px] font-bold uppercase">Status Akun</div>
                  <div className="font-bold text-slate-800 capitalize mt-0.5">{selectedUserDetail.status}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-slate-400 text-[10px] font-bold uppercase">User ID</div>
                  <div className="font-mono text-slate-800 text-[11px] mt-0.5 truncate">{selectedUserDetail.id}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-slate-400 text-[10px] font-bold uppercase">Sekolah Mitra</div>
                  <div className="font-bold text-slate-800 mt-0.5">{selectedUserDetail.school_name || "—"}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-slate-400 text-[10px] font-bold uppercase">Nomor Kontak</div>
                  <div className="font-mono text-slate-800 text-[11px] mt-0.5">{selectedUserDetail.phone || "—"}</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-600">
                <div>Terdaftar sejak: {new Date(selectedUserDetail.created_at).toLocaleString("id-ID")}</div>
                {selectedUserDetail.last_login && (
                  <div>Aktivitas terakhir: {new Date(selectedUserDetail.last_login).toLocaleString("id-ID")}</div>
                )}
              </div>

              <div className="flex justify-end pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedUserDetail(null)}
                  className="px-5 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
