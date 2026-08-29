import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Users,
  BookOpen,
  FileCheck,
  Award,
  Plus,
  BarChart3,
  Bot,
  Sparkles,
  Search,
  CheckCircle2,
  Clock,
  ChevronRight,
  TrendingUp,
} from "lucide-react";

export const TeacherDashboard: React.FC = () => {
  const { currentUser, teacherProfile, showToast } = useApp();
  const [activeTab, setActiveTab] = useState<
    "overview" | "kelas" | "materi" | "tugas" | "analitik" | "ai_assistant"
  >("overview");

  const classesList = [
    { id: "c1", name: "Kelas 8-A", subject: "Matematika", studentsCount: 36, averageScore: 86.2, pendingSubmissions: 2 },
    { id: "c2", name: "Kelas 8-B", subject: "Matematika", studentsCount: 35, averageScore: 82.8, pendingSubmissions: 4 },
    { id: "c3", name: "Kelas 7-C", subject: "Informatika", studentsCount: 36, averageScore: 88.5, pendingSubmissions: 0 },
    { id: "c4", name: "Kelas 9-A", subject: "Matematika", studentsCount: 35, averageScore: 84.0, pendingSubmissions: 1 },
  ];

  const recentTasks = [
    { title: "Tugas 3: Relasi & Fungsi Linier", class: "Kelas 8-A", dueDate: "Besok, 23:59", submitted: "34/36 Siswa", status: "Aktif" },
    { title: "Kuis 2: Gradien Persamaan Garis", class: "Kelas 8-B", dueDate: "30 Agu 2026", submitted: "31/35 Siswa", status: "Aktif" },
    { title: "Praktikum: Berpikir Komputasional", class: "Kelas 7-C", dueDate: "1 Sep 2026", submitted: "36/36 Siswa", status: "Selesai Dinilai" },
  ];

  return (
    <div className="space-y-5 pb-20 md:pb-6">
      {/* 1. HEADER */}
      <div className="bg-white p-5 rounded-2xl border border-[#E7EAF0] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
              Portal Pendidik ARVORA
            </span>
            <h1 className="text-xl font-bold font-display text-[#172033] mt-1">
              Selamat datang, {currentUser.full_name}
            </h1>
            <p className="text-xs text-[#667085] mt-0.5">
              {teacherProfile.school_name} • NIP: {teacherProfile.nip}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => showToast("Membuka form pembuatan materi baru (Tahap 1)")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1557D6] hover:bg-[#1244A8] text-white text-xs font-bold shadow-2xs transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Buat Materi/Tugas</span>
            </button>
          </div>
        </div>

        {/* STATS 4 CARDS (Section 16: Total siswa, Kelas aktif, Tugas aktif, Rata-rata nilai) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="flex items-center justify-between text-[#667085] mb-1">
              <span className="text-[11px] font-semibold">Total Siswa Binaan</span>
              <Users className="w-4 h-4 text-[#1557D6]" />
            </div>
            <div className="text-xl font-bold font-display text-[#172033]">
              {teacherProfile.total_students} <span className="text-xs font-normal text-[#667085]">Siswa</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="flex items-center justify-between text-[#667085] mb-1">
              <span className="text-[11px] font-semibold">Kelas Aktif</span>
              <BookOpen className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-xl font-bold font-display text-[#172033]">
              {teacherProfile.active_classes} <span className="text-xs font-normal text-[#667085]">Rombel</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="flex items-center justify-between text-[#667085] mb-1">
              <span className="text-[11px] font-semibold">Tugas & Kuis Berjalan</span>
              <FileCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-xl font-bold font-display text-[#172033]">
              {teacherProfile.active_tasks} <span className="text-xs font-normal text-[#667085]">Tugas</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E7EAF0]">
            <div className="flex items-center justify-between text-[#667085] mb-1">
              <span className="text-[11px] font-semibold">Rata-rata Nilai</span>
              <Award className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-xl font-bold font-display text-[#172033]">
              {teacherProfile.average_student_score} <span className="text-xs font-normal text-emerald-600 font-bold">+2.4%</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SUB-NAVIGATION TABS */}
      <div className="bg-white p-1 rounded-xl border border-[#E7EAF0] flex overflow-x-auto shadow-2xs no-scrollbar">
        {[
          { id: "overview", label: "Ringkasan" },
          { id: "kelas", label: "Kelas Saya (4)" },
          { id: "tugas", label: "Tugas & Ujian" },
          { id: "analitik", label: "Analitik Belajar" },
          { id: "ai_assistant", label: "AI RPP & Modul Ajar" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg shrink-0 transition-all ${
              activeTab === tab.id
                ? "bg-[#1557D6] text-white shadow-2xs"
                : "text-[#667085] hover:text-[#172033]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 3. TAB CONTENT */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Kelas Aktif Card */}
          <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-[#172033]">Kelas Binaan Aktif</h3>
              <button
                onClick={() => setActiveTab("kelas")}
                className="text-xs font-bold text-[#1557D6] hover:underline"
              >
                Lihat Detail
              </button>
            </div>
            <div className="space-y-2.5">
              {classesList.map((c) => (
                <div
                  key={c.id}
                  className="p-3 rounded-xl border border-[#E7EAF0] bg-[#F7F9FC] flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-bold text-[#172033]">{c.name}</div>
                    <div className="text-[11px] text-[#667085]">
                      {c.subject} • {c.studentsCount} Siswa
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-[#1557D6] bg-blue-50 px-2 py-0.5 rounded">
                      Rata-rata: {c.averageScore}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tugas Terbaru Card */}
          <div className="bg-white p-4 rounded-2xl border border-[#E7EAF0] shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-[#172033]">Tugas & Kuis Berjalan</h3>
              <button
                onClick={() => setActiveTab("tugas")}
                className="text-xs font-bold text-[#1557D6] hover:underline"
              >
                Kelola Semua
              </button>
            </div>
            <div className="space-y-2.5">
              {recentTasks.map((t, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl border border-[#E7EAF0] bg-[#F7F9FC] flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-bold text-[#172033]">{t.title}</div>
                    <div className="text-[11px] text-[#667085]">
                      {t.class} • Tenggat: {t.dueDate}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {t.submitted}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "ai_assistant" && (
        <div className="bg-gradient-to-br from-purple-50 via-white to-blue-50 p-6 rounded-2xl border border-purple-200 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#6C4CE8] text-white flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#172033]">
                AI Assistant Guru: Pembuat RPP & Bank Soal Otomatis
              </h3>
              <p className="text-xs text-[#667085]">
                Bantu susun Modul Ajar Kurikulum Merdeka, rubrik penilaian, dan diferensiasi pembelajaran dalam hitungan detik.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <button
              onClick={() => showToast("Generator RPP siap dihubungkan ke Gemini pada Tahap 2")}
              className="p-4 rounded-xl border border-purple-200 bg-white hover:bg-purple-50/50 text-left transition-all shadow-2xs"
            >
              <Sparkles className="w-4 h-4 text-[#6C4CE8] mb-2" />
              <div className="text-xs font-bold text-[#172033]">Generate Modul Ajar</div>
              <p className="text-[10px] text-[#667085] mt-0.5">Sesuai Capaian Pembelajaran (CP & TP)</p>
            </button>

            <button
              onClick={() => showToast("Generator Bank Soal siap dihubungkan pada Tahap 2")}
              className="p-4 rounded-xl border border-blue-200 bg-white hover:bg-blue-50/50 text-left transition-all shadow-2xs"
            >
              <FileCheck className="w-4 h-4 text-[#1557D6] mb-2" />
              <div className="text-xs font-bold text-[#172033]">Bank Soal AKM & HOTS</div>
              <p className="text-[10px] text-[#667085] mt-0.5">Soal penalaran kognitif tingkat tinggi</p>
            </button>

            <button
              onClick={() => showToast("Analisis Kelemahan Siswa siap dihubungkan pada Tahap 2")}
              className="p-4 rounded-xl border border-emerald-200 bg-white hover:bg-emerald-50/50 text-left transition-all shadow-2xs"
            >
              <TrendingUp className="w-4 h-4 text-emerald-600 mb-2" />
              <div className="text-xs font-bold text-[#172033]">Diagnosa Remedial</div>
              <p className="text-[10px] text-[#667085] mt-0.5">Identifikasi topik yang perlu diperkuat</p>
            </button>
          </div>
        </div>
      )}

      {activeTab !== "overview" && activeTab !== "ai_assistant" && (
        <div className="bg-white p-6 rounded-2xl border border-[#E7EAF0] shadow-xs text-center">
          <h3 className="text-xs font-bold text-[#172033] mb-1">
            Data Terstruktur Guru ({activeTab.toUpperCase()})
          </h3>
          <p className="text-xs text-[#667085] max-w-md mx-auto">
            Struktur data dan arsitektur form sudah disiapkan sesuai spesifikasi Tahap 1.
          </p>
        </div>
      )}
    </div>
  );
};
