import React, { useState } from "react";
import { useApp } from "../../../context/AppContext";
import { X, ShieldCheck, Check, Ban, Clock, FileText, UserCheck, GraduationCap, HeartHandshake } from "lucide-react";
import { UserVerificationItem, StaffTUAdminDoc } from "../../../types";

interface TUVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultFilter?: "all" | "siswa" | "guru" | "orang_tua" | "dokumen";
}

export const TUVerificationModal: React.FC<TUVerificationModalProps> = ({
  isOpen,
  onClose,
  defaultFilter = "all",
}) => {
  const {
    school,
    verifications,
    verifyUser,
    tuDocs,
    updateDocStatus,
    parentLinks,
    addAuditLog,
    currentUser,
    showToast,
  } = useApp();

  const [activeFilter, setActiveFilter] = useState<"all" | "siswa" | "guru" | "orang_tua" | "dokumen">(
    defaultFilter
  );

  if (!isOpen) return null;

  // Filter pending items
  const pendingUserVerifs = verifications.filter(
    (v) => (!v.school_id || v.school_id === school.id) && v.status === "Menunggu Verifikasi"
  );

  const pendingDocs = tuDocs.filter(
    (d) => (!d.school_id || d.school_id === school.id) && d.status !== "Selesai Ditandatangani" && d.status !== "Ditolak"
  );

  const pendingParentLinks = parentLinks.filter((p) => p.status === "pending");

  const totalPending = pendingUserVerifs.length + pendingDocs.length + pendingParentLinks.length;

  const handleApproveUser = (v: UserVerificationItem) => {
    verifyUser(v.id, "Disetujui", "Disetujui oleh Staf Tata Usaha");
    addAuditLog({
      actor_name: currentUser.full_name || "Staf Tata Usaha",
      actor_role: "Staf TU",
      action: `Verifikasi Pengguna Disetujui: ${v.full_name} (${v.role})`,
      target: `Verifikasi Identitas - ${v.identifier_number}`,
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });
  };

  const handleRejectUser = (v: UserVerificationItem) => {
    verifyUser(v.id, "Ditolak", "Dokumen / identitas belum lengkap");
    addAuditLog({
      actor_name: currentUser.full_name || "Staf Tata Usaha",
      actor_role: "Staf TU",
      action: `Verifikasi Pengguna Ditolak: ${v.full_name}`,
      target: `Verifikasi Identitas - ${v.identifier_number}`,
      ip_address: "127.0.0.1",
      status: "WARNING",
    });
  };

  const handleApproveDoc = (doc: StaffTUAdminDoc) => {
    updateDocStatus(doc.id, "Selesai Ditandatangani");
    addAuditLog({
      actor_name: currentUser.full_name || "Staf Tata Usaha",
      actor_role: "Staf TU",
      action: `Penerbitan Surat Disetujui: ${doc.title || doc.doc_type} (${doc.student_name || doc.recipient_name})`,
      target: `Nomor Surat ${doc.doc_number}`,
      ip_address: "127.0.0.1",
      status: "SUCCESS",
    });
  };

  const handleRejectDoc = (doc: StaffTUAdminDoc) => {
    updateDocStatus(doc.id, "Ditolak");
    addAuditLog({
      actor_name: currentUser.full_name || "Staf Tata Usaha",
      actor_role: "Staf TU",
      action: `Permohonan Surat Ditolak: ${doc.title || doc.doc_type}`,
      target: `Nomor Surat ${doc.doc_number}`,
      ip_address: "127.0.0.1",
      status: "WARNING",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-2xl rounded-3xl border border-[#E7EAF0] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[#E7EAF0] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#172033]">Pusat Verifikasi & Peninjauan</h3>
              <p className="text-xs text-[#667085]">
                {totalPending > 0
                  ? `${totalPending} pengajuan menunggu validasi TU`
                  : "Semua pengajuan telah tervalidasi"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#667085] hover:text-[#172033] hover:bg-[#F7F9FC] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="p-3 bg-[#F7F9FC] border-b border-[#E7EAF0] flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          {[
            { id: "all", label: `Semua (${totalPending})` },
            { id: "siswa", label: `Siswa (${pendingUserVerifs.filter((v) => v.role === "siswa").length})` },
            { id: "guru", label: `Guru (${pendingUserVerifs.filter((v) => v.role === "guru").length})` },
            { id: "orang_tua", label: `Orang Tua (${pendingUserVerifs.filter((v) => v.role === "orang_tua").length + pendingParentLinks.length})` },
            { id: "dokumen", label: `Surat & Dokumen (${pendingDocs.length})` },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeFilter === f.id
                  ? "bg-[#1557D6] text-white shadow-2xs"
                  : "bg-white text-[#667085] border border-[#E7EAF0] hover:text-[#172033]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* List Content */}
        <div className="p-5 sm:p-6 space-y-3 overflow-y-auto flex-1">
          {/* User Verifications */}
          {(activeFilter === "all" || activeFilter === "siswa" || activeFilter === "guru" || activeFilter === "orang_tua") &&
            pendingUserVerifs
              .filter((v) => (activeFilter === "all" ? true : v.role === activeFilter))
              .map((v) => (
                <div
                  key={v.id}
                  className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1557D6] flex items-center justify-center shrink-0 mt-0.5 border border-blue-100">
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
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-blue-50 text-[#1557D6] border border-blue-200">
                          {v.role.replace("_", " ")}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#667085] mt-0.5">
                        Identitas / NISN / NIP: <span className="font-mono text-[#172033] font-semibold">{v.identifier_number}</span>
                      </div>
                      <div className="text-[10px] text-[#667085] flex items-center gap-1 mt-1">
                        <Clock className="w-3 h-3" />
                        <span>Diajukan: {v.request_date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      onClick={() => handleRejectUser(v)}
                      className="px-3 py-1.5 rounded-xl border border-[#E7EAF0] bg-white text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <Ban className="w-3.5 h-3.5" />
                      <span>Tolak</span>
                    </button>
                    <button
                      onClick={() => handleApproveUser(v)}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Setujui</span>
                    </button>
                  </div>
                </div>
              ))}

          {/* Pending Document Requests */}
          {(activeFilter === "all" || activeFilter === "dokumen") &&
            pendingDocs.map((doc) => (
              <div
                key={doc.id}
                className="p-4 rounded-2xl border border-[#E7EAF0] bg-[#F7F9FC] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 mt-0.5 border border-amber-200">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#172033]">{doc.title || doc.doc_type}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                        {doc.status}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#667085] mt-0.5">
                      Pemohon: <strong className="text-[#172033]">{doc.student_name || doc.recipient_name}</strong> ({doc.class_name})
                    </div>
                    <div className="text-[11px] text-[#667085]">Keperluan: {doc.purpose}</div>
                    <div className="text-[10px] text-[#667085] font-mono mt-1">No: {doc.doc_number}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => handleRejectDoc(doc)}
                    className="px-3 py-1.5 rounded-xl border border-[#E7EAF0] bg-white text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <Ban className="w-3.5 h-3.5" />
                    <span>Tolak</span>
                  </button>
                  <button
                    onClick={() => handleApproveDoc(doc)}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Validasi & TTD</span>
                  </button>
                </div>
              </div>
            ))}

          {/* Empty State */}
          {totalPending === 0 && (
            <div className="py-12 text-center text-xs text-[#667085] space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                <Check className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#172033]">Semua Pengajuan Telah Diproses</h4>
                <p className="text-xs text-[#667085] mt-0.5">Tidak ada antrean verifikasi atau permohonan surat yang tertunda.</p>
              </div>
            </div>
          )}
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
