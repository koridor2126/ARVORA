import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Users,
  Search,
  Plus,
  Download,
  Trash2,
  Phone,
  Mail,
  UserCheck,
  ShieldCheck,
  BookOpen,
} from "lucide-react";
import { TUAddTeacherModal } from "./modals/TUAddTeacherModal";
import { SchoolStaffMember } from "../../types";

export const TUTeachersView: React.FC = () => {
  const { school, staffMembers, deleteStaffMember, addAuditLog, currentUser, showToast } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [isAddTeacherOpen, setIsAddTeacherOpen] = useState(false);

  const schoolStaff = staffMembers.filter((s) => !s.school_id || s.school_id === school.id);

  const filteredStaff = schoolStaff.filter((s) => {
    const query = searchQuery.trim().toLowerCase();
    return (
      !query ||
      s.full_name.toLowerCase().includes(query) ||
      s.nip.includes(query) ||
      s.role_title.toLowerCase().includes(query) ||
      (s.subjects || []).some((sub) => sub.toLowerCase().includes(query))
    );
  });

  const handleDelete = (staff: SchoolStaffMember) => {
    if (confirm(`Apakah Anda yakin ingin menghapus data pendidik/staf ${staff.full_name}?`)) {
      deleteStaffMember(staff.id);
      addAuditLog({
        actor_name: currentUser.full_name || "Staf Tata Usaha",
        actor_role: "Staf TU",
        action: `Hapus Data Pendidik/Staf: ${staff.full_name}`,
        target: `Direktori Guru & Staf - NIP ${staff.nip}`,
        ip_address: "127.0.0.1",
        status: "WARNING",
      });
    }
  };

  const handleExportCSV = () => {
    const headers = ["No", "NIP", "Nama Lengkap", "Jabatan", "Mata Pelajaran", "No Telepon", "Email", "Status"];
    const rows = filteredStaff.map((t, idx) => [
      idx + 1,
      t.nip,
      t.full_name,
      t.role_title,
      (t.subjects || []).join("; "),
      t.phone,
      t.email || "-",
      t.status,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.map((val) => `"${val}"`).join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Direktori_Pendidik_Staf_${school.name.replace(/\s+/g, "_")}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast("Data pendidik & staf berhasil diekspor ke CSV.");
  };

  return (
    <div className="space-y-5 pb-20 md:pb-10 select-none">
      {/* Header Bar */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              Direktori Pendidik & Staf
            </span>
            <span className="text-xs text-[#667085]">
              Total {schoolStaff.length} Tenaga Pendidik & Kependidikan
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold font-display text-[#172033] mt-1.5">
            Data Guru & Tenaga Kependidikan
          </h1>
          <p className="text-xs text-[#667085] mt-0.5">
            Kelola NIP, penugasan mata pelajaran, dan kontak resmi guru {school.name}.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-center">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl border border-[#E7EAF0] bg-[#F7F9FC] hover:bg-slate-100 text-xs font-bold text-[#172033] transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <Download className="w-3.5 h-3.5 text-[#667085]" />
            <span>Ekspor CSV</span>
          </button>
          <button
            onClick={() => setIsAddTeacherOpen(true)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Guru & Staf</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
        <div className="relative">
          <Search className="w-4 h-4 text-[#667085] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari berdasarkan nama guru, NIP, jabatan, atau mata pelajaran..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-[#F7F9FC] rounded-xl border border-[#E7EAF0] focus:bg-white focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Teachers Cards Grid */}
      {filteredStaff.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStaff.map((staff) => (
            <div
              key={staff.id}
              className="bg-white p-5 rounded-3xl border border-[#E7EAF0] shadow-xs hover:border-emerald-500 transition-all flex flex-col justify-between space-y-3.5 group"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-sm shrink-0 border border-emerald-100">
                      {staff.full_name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#172033] group-hover:text-emerald-700 transition-colors">
                        {staff.full_name}
                      </h4>
                      <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#F7F9FC] text-[#667085] border border-[#E7EAF0] mt-0.5">
                        {staff.role_title}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDelete(staff)}
                    className="p-1.5 rounded-lg text-[#667085] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    title="Hapus Data"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-1.5 text-xs pt-3 border-t border-[#E7EAF0] mt-3">
                  <div className="text-[11px] text-[#667085] flex items-center justify-between">
                    <span>NIP / NUPTK:</span>
                    <strong className="font-mono text-[#172033]">{staff.nip || "-"}</strong>
                  </div>

                  <div className="text-[11px] text-[#667085] flex items-center justify-between">
                    <span>Mapel Diampu:</span>
                    <span className="font-semibold text-[#172033] truncate max-w-[150px]">
                      {(staff.subjects || []).join(", ") || "Umum"}
                    </span>
                  </div>

                  {staff.phone && staff.phone !== "-" && (
                    <div className="text-[11px] text-[#667085] flex items-center gap-1.5 pt-1">
                      <Phone className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{staff.phone}</span>
                    </div>
                  )}

                  {staff.email && (
                    <div className="text-[11px] text-[#667085] flex items-center gap-1.5 truncate">
                      <Mail className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span className="truncate">{staff.email}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-[#E7EAF0] text-[11px]">
                <span className="text-emerald-700 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Status Aktif
                </span>
                <span className="text-[#667085]">{school.name}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white p-12 rounded-3xl border border-[#E7EAF0] text-center space-y-3 shadow-xs">
          <Users className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-[#172033]">Data Pendidik Tidak Ditemukan</h3>
          <p className="text-xs text-[#667085] max-w-sm mx-auto">
            Tidak ada guru atau staf yang sesuai dengan kata kunci pencarian.
          </p>
          <button
            onClick={() => setIsAddTeacherOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Guru Baru</span>
          </button>
        </div>
      )}

      {/* Add Teacher Modal */}
      <TUAddTeacherModal
        isOpen={isAddTeacherOpen}
        onClose={() => setIsAddTeacherOpen(false)}
      />
    </div>
  );
};
