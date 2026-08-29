import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  EcosystemClass,
  Assignment,
  QuizExamItem,
  TeacherLessonModule,
  StudentSubmission,
  ClassStudent,
} from "../../types";

// Sub-components
import { TeacherHomeView } from "../teacher/TeacherHomeView";
import { TeacherClassesView } from "../teacher/TeacherClassesView";
import { TeacherClassWorkspaceView } from "../teacher/TeacherClassWorkspaceView";
import { TeacherMaterialsView } from "../teacher/TeacherMaterialsView";
import { TeacherAssignmentsView } from "../teacher/TeacherAssignmentsView";
import { TeacherQuizzesView } from "../teacher/TeacherQuizzesView";
import { TeacherGradesView } from "../teacher/TeacherGradesView";
import { TeacherStudentsView } from "../teacher/TeacherStudentsView";
import { TeacherProgressView } from "../teacher/TeacherProgressView";
import { TeacherMentorAIView } from "../teacher/TeacherMentorAIView";
import { TeacherScheduleView } from "../teacher/TeacherScheduleView";
import { TeacherAnnouncementsView } from "../teacher/TeacherAnnouncementsView";
import { TeacherCommunicationView } from "../teacher/TeacherCommunicationView";
import { TeacherAchievementsView } from "../teacher/TeacherAchievementsView";
import { TeacherAttendanceView } from "../teacher/TeacherAttendanceView";
import { TeacherReportsView } from "../teacher/TeacherReportsView";
import { TeacherNotificationsView } from "../teacher/TeacherNotificationsView";
import { TeacherSubscriptionView } from "../teacher/TeacherSubscriptionView";
import { TeacherProfileView } from "../teacher/TeacherProfileView";

// Modals
import { TeacherMoreMenuModal } from "../teacher/TeacherMoreMenuModal";
import { TeacherSubmissionModal } from "../teacher/TeacherSubmissionModal";
import { TeacherCreateClassModal } from "../teacher/TeacherCreateClassModal";
import { TeacherCreateTaskModal } from "../teacher/TeacherCreateTaskModal";
import { TeacherCreateMaterialModal } from "../teacher/TeacherCreateMaterialModal";
import { TeacherCreateQuizModal } from "../teacher/TeacherCreateQuizModal";
import { TeacherAddStudentModal } from "../teacher/TeacherAddStudentModal";

export const TeacherDashboard: React.FC = () => {
  const {
    currentUser,
    updateCurrentUser,
    teacherProfile,
    school,
    classes,
    students,
    assignments,
    quizzesExams,
    teacherModules,
    submissions,
    announcements,
    activeTab,
    setActiveTab,
    setActiveStudentDetail,
    createAssignment,
    deleteAssignment,
    createQuizExam,
    deleteQuizExam,
    createTeacherModule,
    deleteTeacherModule,
    createAnnouncement,
    deleteAnnouncement,
    gradeSubmission,
    addClass,
    addStudentToClass,
    deleteStudent,
    updateStudentInClass,
    logout,
    showToast,
  } = useApp();

  const teacherSubject =
    teacherProfile?.subject ||
    (teacherProfile?.subjects && teacherProfile.subjects[0]) ||
    "Matematika";

  // Selected Class for Detailed Workspace
  const [selectedClassWorkspaceId, setSelectedClassWorkspaceId] = useState<string | null>(null);

  // Modals state
  const [isCreateClassOpen, setIsCreateClassOpen] = useState(false);
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
  const [isCreateMaterialOpen, setIsCreateMaterialOpen] = useState(false);
  const [isCreateQuizOpen, setIsCreateQuizOpen] = useState(false);
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [modalDefaultClassId, setModalDefaultClassId] = useState<string | undefined>(undefined);

  // Grading Modal state
  const [selectedAssignmentForGrading, setSelectedAssignmentForGrading] = useState<Assignment | null>(null);
  const [isGradingModalOpen, setIsGradingModalOpen] = useState(false);

  // Ensure teacher sees their assigned classes (or all school classes if homeroom/teacher match)
  const assignedClasses = (classes || []).filter(
    (c) => c.homeroom_teacher_id === currentUser.id || !c.homeroom_teacher_id || (classes || []).length > 0
  );

  const teacherClassIds = new Set(assignedClasses.map((c) => c.id));
  const assignedStudents = (students || []).filter((s) => teacherClassIds.has(s.class_id));
  const assignedAssignments = (assignments || []).filter((a) => teacherClassIds.has(a.class_id));
  const assignedQuizzes = (quizzesExams || []).filter((q) => teacherClassIds.has(q.class_id));
  const assignedModules = (teacherModules || []).filter((m) => !m.class_id || teacherClassIds.has(m.class_id));
  const assignedSubmissions = (submissions || []).filter((s) => teacherClassIds.has(s.class_id));

  // Handlers for Opening Workspace
  const handleOpenClassWorkspace = (classId: string) => {
    setSelectedClassWorkspaceId(classId);
    setActiveTab("workspace");
  };

  // Handlers for Quick Create Buttons
  const handleOpenCreateTask = (classId?: string) => {
    setModalDefaultClassId(classId);
    setIsCreateTaskOpen(true);
  };

  const handleOpenCreateMaterial = (classId?: string) => {
    setModalDefaultClassId(classId);
    setIsCreateMaterialOpen(true);
  };

  const handleOpenCreateQuiz = (classId?: string) => {
    setModalDefaultClassId(classId);
    setIsCreateQuizOpen(true);
  };

  const handleOpenAddStudent = (classId?: string) => {
    setModalDefaultClassId(classId);
    setIsAddStudentOpen(true);
  };

  // Open grading modal for an assignment
  const handleOpenGradingForAssignment = (assignment: Assignment) => {
    setSelectedAssignmentForGrading(assignment);
    setIsGradingModalOpen(true);
  };

  // Submission Grading callback
  const handleGradeSubmission = (submissionId: string, score: number, feedback?: string) => {
    gradeSubmission(submissionId, score, feedback);
    showToast("Nilai dan umpan balik tugas berhasil disimpan.");
  };

  // Add Student Notes
  const handleUpdateStudentNotes = (studentId: string, notes: string) => {
    updateStudentInClass(studentId, { teacher_notes: notes });
  };

  // Update Profile
  const handleUpdateProfile = (data: Partial<typeof teacherProfile & { full_name: string; email: string }>) => {
    updateCurrentUser({
      full_name: data.full_name,
      email: data.email,
    });
  };

  // Render Workspace if activeTab is "workspace" or selectedClassWorkspaceId is active
  if (activeTab === "workspace" && selectedClassWorkspaceId) {
    const currentClass = assignedClasses.find((c) => c.id === selectedClassWorkspaceId) || assignedClasses[0];

    if (!currentClass) {
      return (
        <div className="p-8 text-center">
          <p className="text-sm text-[#667085]">Kelas tidak ditemukan.</p>
          <button
            onClick={() => setActiveTab("kelas_saya")}
            className="mt-4 px-4 py-2 bg-[#1557D6] text-white rounded-xl text-xs font-bold"
          >
            Kembali ke Daftar Kelas
          </button>
        </div>
      );
    }

    return (
      <div className="min-h-[calc(100vh-140px)] pb-24 md:pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <TeacherClassWorkspaceView
          currentClass={currentClass}
          students={assignedStudents}
          assignments={assignedAssignments}
          quizzes={assignedQuizzes}
          modules={assignedModules}
          submissions={assignedSubmissions}
          onBack={() => {
            setSelectedClassWorkspaceId(null);
            setActiveTab("kelas_saya");
          }}
          onOpenCreateTaskModal={handleOpenCreateTask}
          onOpenCreateMaterialModal={handleOpenCreateMaterial}
          onOpenCreateQuizModal={handleOpenCreateQuiz}
          onOpenAddStudentModal={handleOpenAddStudent}
          onOpenGradingModal={handleOpenGradingForAssignment}
          onSelectStudentDetail={(student) => setActiveStudentDetail(student)}
          onDeleteStudent={deleteStudent}
          onDeleteAssignment={deleteAssignment}
          onDeleteQuiz={deleteQuizExam}
          onDeleteModule={deleteTeacherModule}
        />

        {/* Global Modals */}
        <TeacherSubmissionModal
          isOpen={isGradingModalOpen && !!selectedAssignmentForGrading}
          assignment={selectedAssignmentForGrading}
          submissions={assignedSubmissions}
          students={assignedStudents}
          onClose={() => {
            setIsGradingModalOpen(false);
            setSelectedAssignmentForGrading(null);
          }}
          onGradeSubmission={handleGradeSubmission}
        />

        <TeacherCreateTaskModal
          isOpen={isCreateTaskOpen}
          onClose={() => setIsCreateTaskOpen(false)}
          assignedClasses={assignedClasses}
          teacherSubject={teacherSubject}
          defaultClassId={modalDefaultClassId || selectedClassWorkspaceId}
          onCreateAssignment={createAssignment}
          showToast={showToast}
        />

        <TeacherCreateMaterialModal
          isOpen={isCreateMaterialOpen}
          onClose={() => setIsCreateMaterialOpen(false)}
          assignedClasses={assignedClasses}
          teacherSubject={teacherSubject}
          defaultClassId={modalDefaultClassId || selectedClassWorkspaceId}
          onCreateModule={createTeacherModule}
          showToast={showToast}
        />

        <TeacherCreateQuizModal
          isOpen={isCreateQuizOpen}
          onClose={() => setIsCreateQuizOpen(false)}
          assignedClasses={assignedClasses}
          teacherSubject={teacherSubject}
          defaultClassId={modalDefaultClassId || selectedClassWorkspaceId}
          onCreateQuiz={createQuizExam}
          showToast={showToast}
        />

        <TeacherAddStudentModal
          isOpen={isAddStudentOpen}
          onClose={() => setIsAddStudentOpen(false)}
          assignedClasses={assignedClasses}
          defaultClassId={modalDefaultClassId || selectedClassWorkspaceId}
          onAddStudent={addStudentToClass}
          showToast={showToast}
        />
      </div>
    );
  }

  // Handle "lainnya" tab trigger
  const effectiveTab = activeTab === "lainnya" ? "beranda" : activeTab;

  return (
    <div className="min-h-[calc(100vh-140px)] pb-24 md:pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Route matching for Teacher Tabs */}
      {(effectiveTab === "beranda" || effectiveTab === "dashboard_guru") && (
        <TeacherHomeView
          currentUser={currentUser}
          school={school}
          teacherSubject={teacherSubject}
          assignedClasses={assignedClasses}
          assignedStudents={assignedStudents}
          teacherAssignments={assignedAssignments}
          teacherQuizzes={assignedQuizzes}
          teacherSubmissions={assignedSubmissions}
          onNavigateTab={(tab) => {
            if (tab === "workspace" && assignedClasses.length > 0) {
              handleOpenClassWorkspace(assignedClasses[0].id);
            } else {
              setActiveTab(tab);
            }
          }}
          onOpenClassWorkspace={handleOpenClassWorkspace}
          onOpenCreateTaskModal={() => handleOpenCreateTask()}
          onOpenCreateMaterialModal={() => handleOpenCreateMaterial()}
          onOpenCreateQuizModal={() => handleOpenCreateQuiz()}
          onOpenGradingModal={(assignment) => handleOpenGradingForAssignment(assignment)}
        />
      )}

      {(effectiveTab === "kelas_saya" || effectiveTab === "kelas_guru" || effectiveTab === "classes") && (
        <TeacherClassesView
          assignedClasses={assignedClasses}
          students={assignedStudents}
          assignments={assignedAssignments}
          quizzes={assignedQuizzes}
          onOpenClassWorkspace={handleOpenClassWorkspace}
          onOpenCreateClassModal={() => setIsCreateClassOpen(true)}
        />
      )}

      {(effectiveTab === "materi_guru" || effectiveTab === "materi" || effectiveTab === "materials") && (
        <TeacherMaterialsView
          modules={assignedModules}
          assignedClasses={assignedClasses}
          onOpenCreateMaterialModal={() => handleOpenCreateMaterial()}
          onDeleteModule={deleteTeacherModule}
          showToast={showToast}
        />
      )}

      {(effectiveTab === "tugas_guru" || effectiveTab === "tugas" || effectiveTab === "assignments") && (
        <TeacherAssignmentsView
          assignments={assignedAssignments}
          assignedClasses={assignedClasses}
          submissions={assignedSubmissions}
          students={assignedStudents}
          onOpenCreateTaskModal={() => handleOpenCreateTask()}
          onDeleteAssignment={deleteAssignment}
          onGradeSubmission={handleGradeSubmission}
        />
      )}

      {(effectiveTab === "kuis_guru" || effectiveTab === "kuis" || effectiveTab === "quizzes") && (
        <TeacherQuizzesView
          quizzes={assignedQuizzes}
          assignedClasses={assignedClasses}
          onOpenCreateQuizModal={() => handleOpenCreateQuiz()}
          onDeleteQuiz={deleteQuizExam}
        />
      )}

      {(effectiveTab === "analitik_guru" || effectiveTab === "nilai" || effectiveTab === "grades") && (
        <TeacherGradesView
          students={assignedStudents}
          assignedClasses={assignedClasses}
          teacherSubject={teacherSubject}
        />
      )}

      {(effectiveTab === "siswa_guru" || effectiveTab === "siswa" || effectiveTab === "students") && (
        <TeacherStudentsView
          students={assignedStudents}
          assignedClasses={assignedClasses}
          submissions={assignedSubmissions}
          onUpdateStudentNotes={handleUpdateStudentNotes}
          showToast={showToast}
        />
      )}

      {(effectiveTab === "progress_guru" || effectiveTab === "progress") && (
        <TeacherProgressView
          assignedClasses={assignedClasses}
          students={assignedStudents}
          modules={assignedModules}
          assignments={assignedAssignments}
          quizzes={assignedQuizzes}
          onOpenClassWorkspace={handleOpenClassWorkspace}
        />
      )}

      {(effectiveTab === "mentor_ai_guru" || effectiveTab === "mentor_ai") && (
        <TeacherMentorAIView
          teacherSubject={teacherSubject}
          assignedClasses={assignedClasses}
          showToast={showToast}
        />
      )}

      {(effectiveTab === "jadwal_guru" || effectiveTab === "jadwal") && (
        <TeacherScheduleView
          assignedClasses={assignedClasses}
          teacherSubject={teacherSubject}
          onOpenClassWorkspace={handleOpenClassWorkspace}
          showToast={showToast}
        />
      )}

      {(effectiveTab === "pengumuman_guru" || effectiveTab === "pengumuman") && (
        <TeacherAnnouncementsView
          announcements={(announcements || []).filter((a) => a.author_role === "guru" || a.author_role === "kepala_sekolah")}
          assignedClasses={assignedClasses}
          onCreateAnnouncement={createAnnouncement}
          onDeleteAnnouncement={deleteAnnouncement}
          showToast={showToast}
        />
      )}

      {(effectiveTab === "komunikasi_guru" || effectiveTab === "komunikasi") && (
        <TeacherCommunicationView
          students={assignedStudents}
          assignedClasses={assignedClasses}
          showToast={showToast}
        />
      )}

      {(effectiveTab === "prestasi_guru" || effectiveTab === "prestasi") && (
        <TeacherAchievementsView
          students={assignedStudents}
          assignedClasses={assignedClasses}
          showToast={showToast}
        />
      )}

      {(effectiveTab === "presensi_guru" || effectiveTab === "presensi") && (
        <TeacherAttendanceView
          students={assignedStudents}
          assignedClasses={assignedClasses}
          showToast={showToast}
        />
      )}

      {(effectiveTab === "laporan_guru" || effectiveTab === "laporan") && (
        <TeacherReportsView
          assignedClasses={assignedClasses}
          students={assignedStudents}
          assignments={assignedAssignments}
          quizzes={assignedQuizzes}
          teacherSubject={teacherSubject}
          showToast={showToast}
        />
      )}

      {(effectiveTab === "notifikasi_guru" || effectiveTab === "notifikasi") && (
        <TeacherNotificationsView
          submissions={assignedSubmissions}
          showToast={showToast}
        />
      )}

      {(effectiveTab === "langganan_guru" || effectiveTab === "langganan") && (
        <TeacherSubscriptionView
          school={school}
          showToast={showToast}
        />
      )}

      {(effectiveTab === "profil" || effectiveTab === "profil_guru") && (
        <TeacherProfileView
          currentUser={currentUser}
          teacherProfile={teacherProfile}
          school={school}
          assignedClasses={assignedClasses}
          onUpdateTeacherProfile={handleUpdateProfile}
          onLogout={logout}
          showToast={showToast}
        />
      )}

      {/* Floating or bottom trigger for More Menu on mobile/desktop */}
      {activeTab === "lainnya" && (
        <TeacherMoreMenuModal
          isOpen={true}
          onClose={() => setActiveTab("beranda")}
          onNavigate={(tab) => {
            setActiveTab(tab);
          }}
          activeTab={activeTab}
        />
      )}

      {/* Global Modals */}
      <TeacherSubmissionModal
        isOpen={isGradingModalOpen && !!selectedAssignmentForGrading}
        assignment={selectedAssignmentForGrading}
        submissions={assignedSubmissions}
        students={assignedStudents}
        onClose={() => {
          setIsGradingModalOpen(false);
          setSelectedAssignmentForGrading(null);
        }}
        onGradeSubmission={handleGradeSubmission}
      />

      <TeacherCreateClassModal
        isOpen={isCreateClassOpen}
        onClose={() => setIsCreateClassOpen(false)}
        onCreateClass={addClass}
        teacherSubject={teacherSubject}
        showToast={showToast}
      />

      <TeacherCreateTaskModal
        isOpen={isCreateTaskOpen}
        onClose={() => setIsCreateTaskOpen(false)}
        assignedClasses={assignedClasses}
        teacherSubject={teacherSubject}
        defaultClassId={modalDefaultClassId}
        onCreateAssignment={createAssignment}
        showToast={showToast}
      />

      <TeacherCreateMaterialModal
        isOpen={isCreateMaterialOpen}
        onClose={() => setIsCreateMaterialOpen(false)}
        assignedClasses={assignedClasses}
        teacherSubject={teacherSubject}
        defaultClassId={modalDefaultClassId}
        onCreateModule={createTeacherModule}
        showToast={showToast}
      />

      <TeacherCreateQuizModal
        isOpen={isCreateQuizOpen}
        onClose={() => setIsCreateQuizOpen(false)}
        assignedClasses={assignedClasses}
        teacherSubject={teacherSubject}
        defaultClassId={modalDefaultClassId}
        onCreateQuiz={createQuizExam}
        showToast={showToast}
      />

      <TeacherAddStudentModal
        isOpen={isAddStudentOpen}
        onClose={() => setIsAddStudentOpen(false)}
        assignedClasses={assignedClasses}
        defaultClassId={modalDefaultClassId}
        onAddStudent={addStudentToClass}
        showToast={showToast}
      />
    </div>
  );
};
