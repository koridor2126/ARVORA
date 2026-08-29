import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { EcosystemClass, ClassStudent } from "../../types";
import {
  School,
  Users,
  BarChart3,
  Activity,
  Search,
  ChevronRight,
  FileText,
  HelpCircle,
} from "lucide-react";
import { ClassOverviewModal } from "./ClassOverviewModal";
import { StudentAcademicProfileModal } from "./StudentAcademicProfileModal";

export const PrincipalClassesView: React.FC = () => {
  const { school, classes, students, assignments, quizzesExams } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("all");
  const [activeClassModal, setActiveClassModal] = useState<EcosystemClass | null>(null);
  const [activeStudentModal, setActiveStudentModal] = useState<ClassStudent | null>(null);

  // School isolation
  const schoolClasses = classes.filter((c) => !c.school_id || c.school_id === school.id);
  const schoolStudents = students.filter((s) => !s.school_id || s.school_id === school.id);
  const schoolAssignments = assignments.filter((a) => !a.school_id || a.school_id === school.id);
  const schoolQuizzes = quizzesExams.filter((q) => !q.school_id || q.school_id === school.id);

  // Filter classes
  const filteredClasses = schoolClasses.filter((c) => {
    const matchSearch =
      searchQuery === "" ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.homeroom_teacher && c.homeroom_teacher.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchGrade = selectedGrade === "all" || c.grade === selectedGrade;

    return matchSearch && matchGrade;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:p-6 bg-white rounded-3xl border border-[#E7EAF0]">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-[#172033] flex items-center gap-2">
            <School className="w-5 h-5 text-emerald-600" />
            <span>Monitoring Rombongan Belajar (Kelas)</span>
          </h1>
          <p className="text-xs text-[#667085] mt-1">
            Pantau performa agregat, wali kelas, dan beban ketuntasan tugas masing-masing rombel
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-2xl bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
            {filteredClasses.length} Rombel Aktif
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
              placeholder="Cari nama kelas atau wali kelas..."
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-[#E7EAF0] text-xs text-[#172033] placeholder:text-[#667085] focus:outline-hidden focus:border-emerald-600 bg-[#F7F9FC]"
            />
          </div>

          <div>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-[#E7EAF0] text-xs text-[#172033] bg-[#F7F9FC] focus:outline-hidden focus:border-emerald-600"
            >
              <option value="all">Semua Tingkatan Kelas</option>
              <option value="Kelas 7">Kelas 7 (SMP)</option>
              <option value="Kelas 8">Kelas 8 (SMP)</option>
              <option value="Kelas 9">Kelas 9 (SMP)</option>
              <option value="Kelas 10">Kelas 10 (SMA/SMK)</option>
              <option value="Kelas 11">Kelas 11 (SMA/SMK)</option>
              <option value="Kelas 12">Kelas 12 (SMA/SMK)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Classes Grid */}
      {filteredClasses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredClasses.map((cls) => {
            const classStudents = schoolStudents.filter(
              (s) => s.class_id === cls.id || s.class_name === cls.name
            );
            const classAsg = schoolAssignments.filter(
              (a) => a.class_id === cls.id || a.class_name === cls.name
            );
            const classQz = schoolQuizzes.filter(
              (q) => q.class_id === cls.id || q.class_name === cls.name
            );

            const avgScore =
              classStudents.length > 0
                ? classStudents.reduce((acc, s) => acc + (s.average_score || 0), 0) / classStudents.length
                : cls.average_score || 0;

            const completionRate =
              classStudents.length > 0
                ? Math.round(
                    classStudents.reduce((acc, s) => acc + (s.overall_progress || 0), 0) /
                      classStudents.length
                  )
                : cls.task_completion_rate || 0;

            return (
              <div
                key={cls.id}
                onClick={() => setActiveClassModal(cls)}
                className="p-5 bg-white rounded-3xl border border-[#E7EAF0] shadow-xs hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {cls.grade}
                      </span>
                      <h3 className="text-base font-bold text-[#172033] mt-1 group-hover:text-emerald-700 transition-colors">
                        {cls.name}
                      </h3>
                      <p className="text-xs text-[#667085]">
                        Wali: <strong className="text-[#172033]">{cls.homeroom_teacher || "Belum Ditentukan"}</strong>
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xs border border-emerald-100 group-hover:scale-105 transition-transform">
                      <School className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E7EAF0]">
                    <div className="p-2 bg-[#F7F9FC] rounded-xl text-center">
                      <div className="text-[10px] text-[#667085] font-bold uppercase">Siswa</div>
                      <div className="text-sm font-extrabold text-[#172033] mt-0.5">
                        {classStudents.length} Siswa
                      </div>
                    </div>
                    <div className="p-2 bg-[#F7F9FC] rounded-xl text-center">
                      <div className="text-[10px] text-[#667085] font-bold uppercase">Rata-rata</div>
                      <div className="text-sm font-extrabold text-emerald-700 mt-0.5">
                        {avgScore > 0 ? avgScore.toFixed(1) : "0"}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-[#667085]">
                      <span>Penyelesaian Tugas</span>
                      <span className="font-bold text-[#1557D6]">{completionRate}%</span>
                    </div>
                    <div className="w-full bg-[#E7EAF0] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#1557D6] h-full rounded-full" style={{ width: `${completionRate}%` }} />
                    </div>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-[#E7EAF0] flex items-center justify-between text-xs font-bold text-emerald-700">
                  <span className="text-[11px] text-[#667085] font-normal">
                    {classAsg.length} Tugas • {classQz.length} Kuis
                  </span>
                  <span className="flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                    Buka Rombel <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-10 bg-white rounded-3xl border border-[#E7EAF0] text-center space-y-2">
          <School className="w-10 h-10 text-[#667085] mx-auto opacity-40" />
          <h4 className="text-sm font-bold text-[#172033]">
            {searchQuery || selectedGrade !== "all"
              ? "Tidak ada rombel yang sesuai dengan pencarian."
              : "Belum ada rombongan belajar terdaftar di sekolah ini."}
          </h4>
          <p className="text-xs text-[#667085]">
            Rombel akan muncul setelah didaftarkan dalam sistem akademik.
          </p>
        </div>
      )}

      {/* Class Overview Modal */}
      {activeClassModal && (
        <ClassOverviewModal
          cls={activeClassModal}
          onClose={() => setActiveClassModal(null)}
          students={schoolStudents}
          assignments={schoolAssignments}
          quizzesExams={schoolQuizzes}
          onSelectStudent={(s) => {
            setActiveClassModal(null);
            setActiveStudentModal(s);
          }}
        />
      )}

      {/* Student Academic Profile Modal if opened from Class modal */}
      {activeStudentModal && (
        <StudentAcademicProfileModal
          student={activeStudentModal}
          onClose={() => setActiveStudentModal(null)}
        />
      )}
    </div>
  );
};
