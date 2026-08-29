import React, { useState } from "react";
import {
  Bot,
  Sparkles,
  Send,
  Copy,
  Check,
  BookOpen,
  FileQuestion,
  Layers,
  Award,
  RefreshCw,
  Lightbulb,
  FileText,
} from "lucide-react";
import { EcosystemClass } from "../../types";

interface TeacherMentorAIViewProps {
  teacherSubject: string;
  assignedClasses: EcosystemClass[];
  showToast: (msg: string) => void;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

export const TeacherMentorAIView: React.FC<TeacherMentorAIViewProps> = ({
  teacherSubject,
  assignedClasses,
  showToast,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg_init",
      role: "assistant",
      text: `Halo! Saya **Mentor AI Asisten Guru ARVORA** 🎓\n\nSaya siap membantu Bapak/Ibu Guru dalam menyusun administrasi pembelajaran, bahan ajar Kurikulum Merdeka, butir soal kuis, serta rubrik penilaian.\n\nSilakan pilih salah satu menu cepat di bawah atau ketik langsung kebutuhan mengajar Anda.`,
      timestamp: "Baru saja",
    },
  ]);
  const [inputPrompt, setInputPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const quickTemplates = [
    {
      title: "📝 Generator 5 Soal & Pembahasan",
      desc: "Buat butir soal pilihan ganda HOTS lengkap dengan kunci jawaban",
      prompt: `Tolong buatkan 5 butir soal pilihan ganda tingkat kesulitan HOTS untuk mata pelajaran ${teacherSubject || "Matematika"} tingkat SMP/MTs, lengkap dengan opsi A-B-C-D, kunci jawaban, dan penjelasan/pembahasan langkah pengerjaan yang mudah dipahami siswa.`,
    },
    {
      title: "📖 Susun Modul Ajar (RPP Merdeka)",
      desc: "Rencana pelaksanaan pembelajaran berdiferensiasi 1 pertemuan",
      prompt: `Susunkan draf Modul Ajar / RPP Kurikulum Merdeka 1 pertemuan (2x40 menit) untuk topik esensial ${teacherSubject || "Matematika"} yang mencakup Tujuan Pembelajaran (TP), Profil Pelajar Pancasila, Pemahaman Bermakna, Pertanyaan Pemantik, Langkah Kegiatan (Pendahuluan, Inti Diferensiasi, Penutup), dan Asesmen Formatif.`,
    },
    {
      title: "🎯 Rubrik Penilaian Analitik",
      desc: "Kriteria penilaian tugas/proyek dengan skor 1-4",
      prompt: `Buatkan rubrik penilaian analitik untuk tugas presentasi dan penyelesaian proyek siswa pada mata pelajaran ${teacherSubject || "Matematika"}, dengan kriteria: Pemahaman Konsep, Kerapian Langkah Kerja, Kreativitas, dan Komunikasi/Penyampaian.`,
    },
    {
      title: "💡 Ide Kegiatan Belajar Interaktif",
      desc: "Aktivitas kelas seru dan kontekstual tanpa membuat jenuh",
      prompt: `Berikan 3 ide aktivitas pembelajaran interaktif (misalnya game edukasi kelompok, roleplay, atau problem-based discovery) untuk materi ${teacherSubject || "Matematika"} yang dapat diterapkan di ruang kelas agar siswa antusias dan aktif berkolaborasi.`,
    },
  ];

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || inputPrompt;
    if (!query.trim() || isGenerating) return;

    const userMsg: Message = {
      id: `usr_${Date.now()}`,
      role: "user",
      text: query,
      timestamp: "Baru saja",
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt("");
    setIsGenerating(true);

    setTimeout(() => {
      let aiReplyText = "";
      const qLower = query.toLowerCase();

      if (qLower.includes("soal") || qLower.includes("hots") || qLower.includes("pembahasan")) {
        aiReplyText = `### Bank Soal Asesmen Formatif (${teacherSubject || "Matematika"})\n\n**Soal 1 (C4 - Analisis)**\nSebuah fungsi dinyatakan dengan rumus f(x) = 3x - 5. Jika f(a) = 16, berapakah nilai dari a?\nA. 5\nB. 7\nC. 9\nD. 11\n\n*Kunci Jawaban: B*\n*Pembahasan:* 3a - 5 = 16 ➔ 3a = 21 ➔ a = 7.\n\n---\n\n**Soal 2 (C4 - Pemecahan Masalah)**\nDiketahui barisan aritmatika: 4, 9, 14, 19, ... Suku ke-15 dari barisan tersebut adalah...\nA. 70\nB. 74\nC. 79\nD. 84\n\n*Kunci Jawaban: B*\n*Pembahasan:* a = 4, b = 5. U15 = 4 + (14 × 5) = 4 + 70 = 74.\n\n---\n\n**Soal 3 (C5 - Evaluasi Konsep)**\nDalam suatu kelas terdapat 32 siswa. 20 siswa menyukai matematika, 15 menyukai sains, dan 5 menyukai keduanya. Berapa siswa yang tidak menyukai keduanya?\nA. 2 siswa\nB. 3 siswa\nC. 5 siswa\nD. 7 siswa\n\n*Kunci Jawaban: A*\n*Pembahasan:* Total suka = (20-5) + 5 + (15-5) = 15 + 5 + 10 = 30 siswa. Siswa tidak menyukai keduanya = 32 - 30 = 2 siswa.\n\n*Catatan Guru:* Soal di atas dapat langsung disalin atau diintegrasikan ke Bank Kuis ARVORA.`;
      } else if (qLower.includes("modul") || qLower.includes("rpp")) {
        aiReplyText = `### Draf Modul Ajar Kurikulum Merdeka\n**Mata Pelajaran:** ${teacherSubject || "Matematika"}\n**Fase/Kelas:** Fase D / Kelas VIII\n**Alokasi Waktu:** 2 JP (2 x 40 menit)\n\n#### 1. Tujuan Pembelajaran (TP)\n- Peserta didik mampu mengidentifikasi pola dan relasi secara mandiri dan bernalar kritis.\n- Peserta didik mampu menyelesaikan masalah kontekstual berkaitan dengan konsep dasar materi.\n\n#### 2. Profil Pelajar Pancasila\n- Mandiri & Bernalar Kritis\n- Gotong Royong (Diskusi Kelompok)\n\n#### 3. Pertanyaan Pemantik\n*"Bagaimana cara kita memperkirakan jumlah pola berikutnya tanpa harus menggambar satu per satu secara manual?"*\n\n#### 4. Langkah Pembelajaran\n1. **Pendahuluan (10 Menit):** Apersepsi, tujuan belajar, dan stimulus pertanyaan pemantik.\n2. **Inti - Diferensiasi Proses (60 Menit):**\n   - Pembagian kelompok berdasarkan tingkat kesiapan belajar (Kelompok Fondasi, Mandiri, dan Mahir).\n   - Eksplorasi lembar kerja interaktif.\n3. **Penutup (10 Menit):** Refleksi siswa, kesimpulan bersama, dan asesmen formatif kilat.`;
      } else if (qLower.includes("rubrik")) {
        aiReplyText = `### Rubrik Penilaian Analitik Asesmen Formatif\n\n| Kriteria | Skor 4 (Sangat Baik) | Skor 3 (Baik) | Skor 2 (Cukup) | Skor 1 (Perlu Bimbingan) |\n|---|---|---|---|---|\n| **Pemahaman Konsep** | Menerapkan seluruh konsep rumus dengan tepat dan tanpa kekeliruan | Menerapkan konsep dengan tepat, ada 1 kekeliruan minor | Memahami sebagian konsep dasar, butuh bantuan panduan | Belum mampu menerapkan konsep |\n| **Langkah Kerja** | Penulisan alur solusi sangat sistematis & terstruktur | Penulisan solusi rapi dan runtut | Langkah kerja melompat atau kurang lengkap | Solusi tidak mencantumkan langkah kerja |\n| **Kolaborasi & Sikap** | Aktif berkontribusi dan memotivasi rekan kelompok | Berpartisipasi aktif dalam pengerjaan | Kurang fokus dan pasif dalam kelompok | Tidak berpartisipasi dalam pengerjaan |`;
      } else {
        aiReplyText = `Berikut rekomendasi pedagogik terstruktur untuk: **"${query}"**\n\n1. **Pendekatan Diferensiasi:** Berikan variasi tingkat kesulitan soal agar siswa dengan pemahaman dasar tetap termotivasi dan siswa cepat tanggap mendapatkan pengayaan.\n2. **Pemanfaatan Fitur ARVORA:** Gunakan menu *Bank Kuis* untuk menguji pemahaman instan dan pantau hasilnya langsung di *Buku Nilai*.\n3. **Umpan Balik Positif:** Siswa lebih responsif ketika catatan tugas memberikan apresiasi terhadap usaha mereka sebelum memberikan koreksi teknis.`;
      }

      const aiMsg: Message = {
        id: `ai_${Date.now()}`,
        role: "assistant",
        text: aiReplyText,
        timestamp: "Baru saja",
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsGenerating(false);
    }, 800);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    showToast("Konten berhasil disalin ke clipboard.");
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-700 to-indigo-800 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-purple-100 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-purple-200" />
              <span>AI Pedagogik Assistant</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold">
              Mentor AI Asisten Guru
            </h1>
            <p className="text-xs text-purple-100/90 leading-relaxed">
              Bantu pendidik menyusun soal ujian, modul ajar RPP Merdeka, rubrik penilaian, dan strategi pembelajaran interaktif.
            </p>
          </div>

          <div className="px-3.5 py-2 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md text-xs text-purple-100 shrink-0">
            Mapel: <strong>{teacherSubject || "Semua Mapel"}</strong>
          </div>
        </div>
      </div>

      {/* Quick Templates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {quickTemplates.map((tpl, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(tpl.prompt)}
            className="p-4 rounded-3xl bg-white border border-[#E7EAF0] shadow-xs hover:shadow-md hover:border-purple-300 text-left transition-all group cursor-pointer"
          >
            <h3 className="text-xs font-bold text-[#172033] group-hover:text-purple-700 transition-colors">
              {tpl.title}
            </h3>
            <p className="text-[11px] text-[#667085] mt-1 line-clamp-2">
              {tpl.desc}
            </p>
          </button>
        ))}
      </div>

      {/* Chat Messages Card */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] shadow-xs flex flex-col h-[520px] overflow-hidden">
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-3 ${
                m.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {m.role === "assistant" && (
                <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-xl rounded-2xl p-4 text-xs leading-relaxed relative group ${
                  m.role === "user"
                    ? "bg-blue-600 text-white rounded-tr-xs"
                    : "bg-[#F7F9FC] text-[#172033] border border-[#E7EAF0] rounded-tl-xs"
                }`}
              >
                <p className="whitespace-pre-line">{m.text}</p>
                <div className="flex items-center justify-between gap-2 mt-2 pt-2 border-t border-black/5 text-[10px] opacity-70">
                  <span>{m.timestamp}</span>

                  {m.role === "assistant" && (
                    <button
                      onClick={() => handleCopy(m.id, m.text)}
                      className="inline-flex items-center gap-1 hover:text-purple-700 transition-colors cursor-pointer"
                    >
                      {copiedId === m.id ? (
                        <Check className="w-3 h-3 text-emerald-600" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      <span>{copiedId === m.id ? "Tersalin" : "Salin"}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {isGenerating && (
            <div className="flex items-center gap-3 text-xs text-[#667085]">
              <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center animate-spin">
                <RefreshCw className="w-4 h-4" />
              </div>
              <span>Mentor AI sedang merumuskan konten pembelajaran...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-[#E7EAF0] bg-[#F7F9FC]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Tanyakan topik ajar, pembuatan rubrik, atau ide kegiatan mengajar..."
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-white border border-[#E7EAF0] rounded-2xl text-xs text-[#172033] focus:outline-none focus:border-purple-600"
            />
            <button
              type="submit"
              disabled={!inputPrompt.trim() || isGenerating}
              className="w-10 h-10 rounded-2xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white flex items-center justify-center shadow-xs transition-all cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
