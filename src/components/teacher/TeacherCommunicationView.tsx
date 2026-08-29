import React, { useState } from "react";
import {
  MessageSquare,
  Send,
  Users,
  Search,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";
import { ClassStudent, EcosystemClass } from "../../types";

interface TeacherCommunicationViewProps {
  students: ClassStudent[];
  assignedClasses: EcosystemClass[];
  showToast: (msg: string) => void;
}

export const TeacherCommunicationView: React.FC<TeacherCommunicationViewProps> = ({
  students,
  assignedClasses,
  showToast,
}) => {
  const [selectedStudent, setSelectedStudent] = useState<ClassStudent | null>(
    students.length > 0 ? students[0] : null
  );
  const [messageInput, setMessageInput] = useState("");
  const [chatLog, setChatLog] = useState<{ sender: "guru" | "student" | "parent"; text: string; time: string }[]>([
    {
      sender: "parent",
      text: "Selamat pagi Bapak/Ibu Guru, kami ingin berkonsultasi mengenai perkembangan pengerjaan tugas matematika ananda.",
      time: "08:15",
    },
    {
      sender: "guru",
      text: "Selamat pagi Bapak/Ibu. Ananda belajar dengan sangat baik dan aktif di kelas. Saat ini kami sedang memperkuat pemahaman pada materi konsep barisan.",
      time: "08:20",
    },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !selectedStudent) return;

    setChatLog((prev) => [
      ...prev,
      {
        sender: "guru",
        text: messageInput,
        time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
      },
    ]);

    setMessageInput("");
    showToast("Pesan bimbingan terkirim.");
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 text-xs font-bold mb-2">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Saluran Konsultasi Edukatif</span>
          </div>
          <h1 className="text-xl font-bold text-[#172033]">
            Komunikasi & Pendampingan Siswa
          </h1>
          <p className="text-xs text-[#667085] leading-relaxed mt-0.5">
            Jalin koordinasi terarah bersama peserta didik dan wali murid untuk mendukung keberhasilan belajar.
          </p>
        </div>
      </div>

      {/* Main 2-column communication workspace */}
      {students.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-[#E7EAF0] text-center max-w-md mx-auto space-y-3">
          <div className="w-14 h-14 rounded-3xl bg-cyan-50 text-cyan-600 flex items-center justify-center mx-auto">
            <MessageSquare className="w-7 h-7" />
          </div>
          <h3 className="text-sm font-bold text-[#172033]">
            Belum ada kontak siswa atau wali murid.
          </h3>
          <p className="text-xs text-[#667085]">
            Kontak komunikasi akan aktif saat siswa terdaftar di rombel kelas Anda.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#E7EAF0] shadow-xs grid grid-cols-1 md:grid-cols-12 overflow-hidden h-[540px]">
          {/* Left: Contact list */}
          <div className="md:col-span-4 border-r border-[#E7EAF0] p-4 overflow-y-auto space-y-2 bg-[#F7F9FC]/50">
            <p className="text-[11px] font-bold text-[#667085] uppercase tracking-wider px-1">
              Siswa & Wali Murid
            </p>
            {students.map((s) => {
              const isSelected = selectedStudent && selectedStudent.id === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedStudent(s)}
                  className={`w-full p-3 rounded-2xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                    isSelected
                      ? "bg-white border-[#1557D6] ring-1 ring-[#1557D6] shadow-xs"
                      : "bg-white border-[#E7EAF0] hover:border-slate-300"
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-cyan-100 text-cyan-800 flex items-center justify-center text-xs font-bold shrink-0">
                    {s.full_name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-[#172033] truncate">
                      {s.full_name}
                    </h4>
                    <p className="text-[10px] text-[#667085] truncate">
                      Rombel {s.class_name}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Message dialogue */}
          <div className="md:col-span-8 flex flex-col justify-between overflow-hidden">
            {selectedStudent ? (
              <>
                <div className="p-4 border-b border-[#E7EAF0] bg-[#F7F9FC] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-cyan-100 text-cyan-800 flex items-center justify-center text-xs font-bold">
                      {selectedStudent.full_name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-[#172033]">
                        {selectedStudent.full_name}
                      </h3>
                      <p className="text-[10px] text-[#667085]">
                        Kelas {selectedStudent.class_name} • Jalur Bimbingan Guru
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex-1 p-5 overflow-y-auto space-y-3 bg-white">
                  {chatLog.map((c, i) => (
                    <div
                      key={i}
                      className={`flex flex-col ${c.sender === "guru" ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                          c.sender === "guru"
                            ? "bg-blue-600 text-white rounded-tr-xs"
                            : "bg-[#F7F9FC] text-[#172033] border border-[#E7EAF0] rounded-tl-xs"
                        }`}
                      >
                        <p>{c.text}</p>
                      </div>
                      <span className="text-[10px] text-[#98A2B3] mt-1 px-1">{c.time}</span>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSend} className="p-3.5 border-t border-[#E7EAF0] bg-[#F7F9FC] flex gap-2">
                  <input
                    type="text"
                    placeholder="Tuliskan pesan bimbingan belajar..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-white border border-[#E7EAF0] rounded-xl text-xs text-[#172033] focus:outline-none focus:border-blue-600"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Kirim</span>
                  </button>
                </form>
              </>
            ) : (
              <div className="p-12 text-center text-xs text-[#667085] my-auto">
                Pilih salah satu siswa di sebelah kiri untuk membuka sesi bimbingan.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
