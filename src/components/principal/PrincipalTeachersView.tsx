import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { SchoolStaffMember } from "../../types";
import {
  Users,
  Search,
  Filter,
  Eye,
  BookOpen,
  FileText,
  HelpCircle,
  Phone,
  Mail,
  School,
} from "lucide-react";
import { TeacherOverviewModal } from "./TeacherOverviewModal";

export const PrincipalTeachersView: React.FC = () => {
  const { school, staffMembers, classes, teacherModules, assignments, quizzesExams } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [activeTeacherModal, setActiveTeacherModal] = useState<SchoolStaffMember | null>(null);

  // School isolation for teachers/staff
  const schoolTeachers = staffMembers.filter(
    (st) =>
      (!st.school_id || st.school_id === school.id) &&
      (st.role === "guru" || st.role_title?.toLowerCase().includes("guru"))
  );
  const schoolClasses = classes.filter((c) => !c.school_id || c.school_id === school.id);
  const schoolModules = teacherModules.filter((m) => !m.school_id || m.school_id === school.id);
  const schoolAssignments = assignments.filter((a) => !a.school_id || a.school_id === school.id);
  const schoolQuizzes = quizzesExams.filter((q) => !q.school_id || q.school_id === school.id);

  // Filter teachers
  const filteredTeachers = schoolTeachers.filter((t) => {
    const tName = t.full_name || t.name || "";
    const matchSearch =
      searchQuery === "" ||
      tName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.nip && t.nip.includes(searchQuery)) ||
      (t.role_title && t.role_title.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchStatus = selectedStatus === "all" || t.status === selectedStatus;

    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0]">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-[#172033] flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-600" />
            <span>Monitoring Guru & Tenaga Pendidik</span>
          </h1>
          <p className="text-xs text-[#667085] mt-1">
            Supervisi beban mengajar, aktivitas pembelajaran, dan kesiapan modul pendidik sekolah
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-2xl bg-purple-50 text-purple-700 text-xs font-bold border border-purple-200">
            {filteredTeachers.length} Guru Terdaftar
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="p-4 sm:p-5 bg-white rounded-3xl border border-[#E7EAF0]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama guru, NIP, atau mata pelajaran..."
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-[#E7EAF0] text-xs text-[#172033] placeholder:text-[#667085] focus:outline-hidden focus:border-purple-600 bg-[#F7F9FC]"
            />
          </div>

          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#E7EAF0] text-xs text-[#172033] bg-[#F7F9FC] focus:outline-hidden focus:border-purple-600"
            >
              <option value="all">Semua Status Kepegawaian</option>
              <option value="active">Aktif Mengajar</option>
              <option value="inactive">Non-Aktif / Cuti</option>
            </select>
          </div>
        </div>
      </div>

      {/* Teachers Grid / Table */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] overflow-hidden shadow-xs">
        {filteredTeachers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F9FC] border-b border-[#E7EAF0] text-[#667085] font-bold">
                <tr>
                  <th className="py-3.5 px-4 sm:px-6">Nama Pendidik</th>
                  <th className="py-3.5 px-4">Jabatan / Mapel</th>
                  <th className="py-3.5 px-4">Kontak</th>
                  <th className="py-3.5 px-4 text-center">Wali Kelas</th>
                  <th className="py-3.5 px-4 text-center">Modul Dibuat</th>
                  <th className="py-3.5 px-4 text-center">Tugas Terbit</th>
                  <th className="py-3.5 px-4 text-center">Status</th>
                  <th className="py-3.5 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EAF0]">
                {filteredTeachers.map((teacher) => {
                  const tName = teacher.full_name || teacher.name || "";
                  const tId = teacher.id || teacher.user_id || "";

                  const homeroomClass = schoolClasses.find(
                    (c) => c.homeroom_teacher_id === tId || (c.homeroom_teacher && c.homeroom_teacher.includes(tName))
                  );
                  const modCount = schoolModules.filter(
                    (m) => m.teacher_id === tId || (m.teacher_name && m.teacher_name.includes(tName))
                  ).length;
                  const asgCount = schoolAssignments.filter(
                    (a) => a.teacher_id === tId || (a.teacher_name && a.teacher_name.includes(tName))
                  ).length;

                  return (
                    <tr
                      key={teacher.id}
                      className="hover:bg-[#F7F9FC]/60 transition-colors group cursor-pointer"
                      onClick={() => setActiveTeacherModal(teacher)}
                    >
                      <td className="py-3.5 px-4 sm:px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 font-bold flex items-center justify-center shrink-0">
                            {tName.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-[#172033] group-hover:text-purple-700 transition-colors">
                              {tName}
                            </div>
                            <div className="text-[11px] text-[#667085]">
                              NIP: {teacher.nip || "Belum ada"}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="font-medium text-[#172033]">{teacher.role_title}</span>
                      </td>

                      <td className="py-3.5 px-4 text-[#667085]">
                        <div className="text-[11px]">{teacher.email || "-"}</div>
                        <div className="text-[10px]">{teacher.phone || "-"}</div>
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        {homeroomClass ? (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 text-[#1557D6] border border-blue-200">
                            {homeroomClass.name}
                          </span>
                        ) : (
                          <span className="text-[#667085] text-[11px]">-</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-center font-bold text-[#1557D6]">
                        {modCount}
                      </td>

                      <td className="py-3.5 px-4 text-center font-bold text-emerald-700">
                        {asgCount}
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            teacher.status === "active"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {teacher.status === "active" ? "Aktif" : "Non-Aktif"}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveTeacherModal(teacher);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-700 text-purple-700 hover:text-white text-[11px] font-bold transition-all inline-flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Detail</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-10 text-center space-y-2">
            <Users className="w-10 h-10 text-[#667085] mx-auto opacity-40" />
            <h4 className="text-sm font-bold text-[#172033]">
              {searchQuery || selectedStatus !== "all"
                ? "Tidak ada guru yang sesuai dengan pencarian."
                : "Belum ada data guru terdaftar di sekolah ini."}
            </h4>
            <p className="text-xs text-[#667085]">
              {searchQuery || selectedStatus !== "all"
                ? "Coba sesuaikan kata kunci pencarian atau filter status."
                : "Data pendidik akan terisi saat staf ditambahkan di manajemen sekolah."}
            </p>
          </div>
        )}
      </div>

      {/* Teacher Modal */}
      {activeTeacherModal && (
        <TeacherOverviewModal
          teacher={activeTeacherModal}
          onClose={() => setActiveTeacherModal(null)}
          classes={schoolClasses}
          teacherModules={schoolModules}
          assignments={schoolAssignments}
          quizzesExams={schoolQuizzes}
        />
      )}
    </div>
  );
};
