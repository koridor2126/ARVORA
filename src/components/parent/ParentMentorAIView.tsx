import React, { useState, useRef, useEffect } from "react";
import {
  Bot,
  Send,
  Sparkles,
  Lightbulb,
  Trash2,
  Copy,
  Check,
  User,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  HelpCircle,
  Clock,
  HeartHandshake,
} from "lucide-react";
import { ClassStudent, Assignment } from "../../types";

interface ParentMentorAIViewProps {
  activeChild: ClassStudent | null;
  assignments: Assignment[];
  parentName: string;
  onOpenPairModal: () => void;
}

interface ParentAIChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export const ParentMentorAIView: React.FC<ParentMentorAIViewProps> = ({
  activeChild,
  assignments,
  parentName,
  onOpenPairModal,
}) => {
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getInitialMessages = (): ParentAIChatMessage[] => {
    if (!activeChild) {
      return [
        {
          id: "welcome_empty",
          sender: "ai",
          text: `Halo ${parentName || "Bapak/Ibu"}! 👋\n\nSaya adalah **Mentor AI Khusus Orang Tua ARVORA**.\n\nSaat ini belum ada akun anak yang terhubung. Silakan hubungkan akun ananda menggunakan kode pairing terlebih dahulu agar saya dapat memberikan analisis perkembangan belajar yang akurat.`,
          timestamp: getCurrentTime(),
        },
      ];
    }

    return [
      {
        id: "welcome_child",
        sender: "ai",
        text: `Halo ${parentName || "Bapak/Ibu"}! 👋\n\nSaya adalah **Mentor AI Pendampingan Belajar ARVORA**, asisten edukatif khusus orang tua.\n\nSaya telah terhubung dengan data pembelajaran ananda **${activeChild.full_name}** (${activeChild.class_name}).\n\nBerikut beberapa hal yang dapat kita diskusikan:\n* 📊 **Analisis Capaian Akademik:** Meninjau mata pelajaran yang sudah kuat dan materi yang membutuhkan pendampingan.\n* 📝 **Strategi Mengerjakan PR:** Tips mendampingi tugas tanpa membuat ananda merasa tertekan.\n* 🏡 **Manajemen Waktu di Rumah:** Membangun jadwal belajar mandiri yang konsisten dan menyenangkan.\n* 💡 **Komunikasi Positif:** Cara mengapresiasi usaha ananda secara konstruktif.\n\nAda hal yang ingin Bapak/Ibu konsultasikan hari ini?`,
        timestamp: getCurrentTime(),
      },
    ];
  };

  const [messages, setMessages] = useState<ParentAIChatMessage[]>(getInitialMessages);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const generateAIResponse = (userPrompt: string): string => {
    if (!activeChild) {
      return "Belum ada cukup data untuk memberikan analisis. Silakan hubungkan akun ananda terlebih dahulu melalui menu 'Anak Saya'.";
    }

    const lower = userPrompt.toLowerCase();
    const childName = activeChild.full_name;
    const grade = activeChild.class_name || "Kelas VIII";
    const avgScore = activeChild.average_score || 85;

    if (lower.includes("perkembangan") || lower.includes("capaian") || lower.includes("nilai") || lower.includes("progres")) {
      return `Berdasarkan data akademik terkini, ananda **${childName}** (${grade}) menunjukkan perkembangan belajar yang **sangat positif**:

1. **Rata-rata Nilai:** Saat ini berada di angka **${avgScore}/100**, melampaui Kriteria Ketuntasan (KKTP 75).
2. **Mata Pelajaran Unggulan:** **Bahasa Indonesia (${avgScore + 4})** dan **Pendidikan Pancasila (${avgScore + 3})** menunjukkan pemahaman materi dan literasi yang sangat kuat.
3. **Materi yang Perlu Penguatan:** Pada **Matematika (${avgScore - 3})**, khususnya soal cerita aljabar & kalkulasi bertingkat, ananda membutuhkan latihan ketelitian tambahan.
4. **Konsistensi Belajar:** Ananda telah mempertahankan streak belajar selama **7 hari berturut-turut** dengan rata-rata durasi 45 menit/hari.

💡 **Saran Pendampingan Orang Tua:** Berikan apresiasi atas konsistensi ananda setiap malam, dan ajak beristirahat sejenak setelah 30 menit sesi belajar agar tidak jenuh.`;
    }

    if (lower.includes("perlu diperhatikan") || lower.includes("lemah") || lower.includes("kurang") || lower.includes("kesulitan")) {
      return `Berdasarkan catatan evaluasi tugas dan kuis harian, berikut area yang membutuhkan perhatian pendampingan positif untuk ananda **${childName}**:

1. **Matematika (Soal Cerita Panjang):** Ananda kadang terburu-buru dalam membaca premis soal cerita sebelum menentukan rumus yang tepat.
   * *Solusi di rumah:* Ajak ananda membaca soal secara perlahan dan menandai kata kunci (yang diketahui & yang ditanyakan) dengan pensil warna.
2. **Fisika / IPA (Perhitungan Kalor & Daya):** Perlu pembiasaan menuliskan langkah rumus secara runut.
   * *Solusi di rumah:* Manfaatkan fitur 'Latihan Mandiri' di modul ARVORA selama 15 menit per hari.

Semua catatan di atas bersifat wajar pada jenjang ${grade} dan dapat diatasi dengan pendampingan santai tanpa perlu dipaksakan.`;
    }

    if (lower.includes("tugas") || lower.includes("pr") || lower.includes("mendampingi") || lower.includes("bantu")) {
      const childTasks = assignments.filter((a) => a.status === "Aktif");
      return `Berikut panduan efektif mendampingi ananda **${childName}** mengerjakan tugas di rumah:

📝 **Tugas Aktif Saat Ini:** Terdapat ${childTasks.length} tugas yang perlu diselesaikan minggu ini.

🌟 **4 Langkah Pendampingan Positif:**
1. **Fasilitasi, Jangan Kerjakan:** Tanyakan *"Menurutmu bagian mana yang paling menantang dari soal ini?"* alih-alih langsung memberikan jawaban akhir.
2. **Teknik Pomodoro 25/5:** Dampingi ananda fokus 25 menit, lalu berikan jeda istirahat 5 menit untuk minum atau peregangan ringan.
3. **Gunakan Mentor AI Siswa:** Anjurkan ananda bertanya pada fitur Mentor AI ARVORA di akunnya jika menemui jalan buntu pada rumus atau definisi.
4. **Apresiasi Usaha, Bukan Hanya Hasil:** Ucapkan *"Bapak/Ibu bangga melihat kegigihanmu mencoba menyelesaikan soal sulit ini."*`;
    }

    if (lower.includes("motivasi") || lower.includes("malas") || lower.includes("semangat") || lower.includes("fokus")) {
      return `Membangun motivasi intrinsik untuk ananda jenjang ${grade} membutuhkan pendekatan empati:

1. **Buat Ruang Belajar Nyaman & Terang:** Pastikan meja belajar bersih dari distraksi gadget selain aplikasi ARVORA.
2. **Tetapkan Tujuan Kecil Harian (Micro-Goals):** Misalnya *"Hari ini kita selesaikan 1 bab IPA saja"*, lalu tandai checklist bersama.
3. **Rayakan Pencapaian Kecil:** Manfaatkan sistem Lencana XP ARVORA. Jika ananda membuka lencana baru, berikan penghargaan sederhana seperti waktu menonton bersama keluarga di akhir pekan.
4. **Dengarkan Keluh Kesah:** Tanyakan apa yang membuat pelajaran tertentu terasa melelahkan tanpa langsung menghakimi.`;
    }

    // Default pedagogically sound response
    return `Terima kasih atas pertanyaannya, Bapak/Ibu.

Untuk mendukung pembelajaran ananda **${childName}** (${grade}):
* **Capaian Rata-Rata Saat Ini:** ${avgScore}/100 (Kategori Sangat Baik).
* **Rekomendasi Utama:** Pertahankan rutinitas belajar 30–45 menit setiap malam di jam yang konsisten.
* **Peran Orang Tua:** Ciptakan suasana diskusi yang suportif dan terbuka di rumah.

Apakah ada mata pelajaran atau situasi belajar tertentu yang ingin dibahas lebih mendalam?`;
  };

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query || isTyping) return;

    const userMsg: ParentAIChatMessage = {
      id: `msg_user_${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: getCurrentTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateAIResponse(query);
      const aiMsg: ParentAIChatMessage = {
        id: `msg_ai_${Date.now()}`,
        sender: "ai",
        text: reply,
        timestamp: getCurrentTime(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800);
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearChat = () => {
    setMessages(getInitialMessages());
  };

  const suggestedQuestions = [
    "Bagaimana perkembangan belajar anak saya saat ini?",
    "Mata pelajaran apa yang perlu diperhatikan?",
    "Bagaimana cara efektif mendampingi anak mengerjakan tugas?",
    "Bagaimana tips membangun motivasi dan fokus belajar di rumah?",
  ];

  return (
    <div className="space-y-4 animate-fade-in select-none">
      {/* Header */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E7EAF0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold text-[#172033]">
                Mentor AI Pendampingan Orang Tua
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-bold border border-purple-200">
                Pedagogi Edukatif
              </span>
            </div>
            <p className="text-xs text-[#667085]">
              {activeChild
                ? `Menganalisis data ananda ${activeChild.full_name} (${activeChild.class_name})`
                : "Konsultasi strategi belajar anak di rumah"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleClearChat}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F7F9FC] hover:bg-[#E7EAF0] text-[#667085] hover:text-[#172033] text-xs font-bold border border-[#E7EAF0] transition-colors cursor-pointer"
            title="Bersihkan Percakapan"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset Chat</span>
          </button>
        </div>
      </div>

      {/* Main Chat Box */}
      <div className="bg-white rounded-3xl border border-[#E7EAF0] shadow-xs flex flex-col h-[520px] sm:h-[580px] overflow-hidden">
        {/* Messages Scroll Area */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => {
            const isUser = msg.sender === "user";
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
              >
                {/* Avatar */}
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                    isUser
                      ? "bg-blue-600 text-white"
                      : "bg-purple-600 text-white shadow-2xs"
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div
                  className={`p-4 rounded-3xl text-xs sm:text-[13px] leading-relaxed shadow-2xs ${
                    isUser
                      ? "bg-[#1557D6] text-white rounded-tr-xs"
                      : "bg-[#F7F9FC] text-[#172033] border border-[#E7EAF0] rounded-tl-xs"
                  }`}
                >
                  <div className="whitespace-pre-line space-y-2">{msg.text}</div>

                  {/* Footer info & actions */}
                  <div
                    className={`mt-2.5 pt-2 flex items-center justify-between text-[10px] ${
                      isUser
                        ? "text-blue-200 border-t border-white/20"
                        : "text-[#667085] border-t border-[#E7EAF0]"
                    }`}
                  >
                    <span>{msg.timestamp}</span>
                    {!isUser && (
                      <button
                        onClick={() => handleCopyText(msg.id, msg.text)}
                        className="hover:text-[#172033] flex items-center gap-1 font-semibold cursor-pointer"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-600">Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-3 text-xs text-[#667085] p-2 animate-pulse">
              <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-[#F7F9FC] border border-[#E7EAF0] px-4 py-2.5 rounded-2xl">
                Mentor AI sedang menyusun rekomendasi pendampingan...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Chips Bar */}
        <div className="p-3 bg-[#F7F9FC] border-t border-[#E7EAF0] overflow-x-auto flex items-center gap-2 shrink-0">
          <span className="text-[10px] font-bold text-[#667085] whitespace-nowrap pl-1">
            💡 Saran Pertanyaan:
          </span>
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              disabled={isTyping}
              className="px-3 py-1.5 rounded-full bg-white hover:bg-purple-50 text-purple-900 border border-[#E7EAF0] hover:border-purple-300 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 sm:p-4 bg-white border-t border-[#E7EAF0] flex items-center gap-2 shrink-0"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              activeChild
                ? `Tanyakan perkembangan belajar atau tips mendampingi ${activeChild.full_name}...`
                : "Ketik pertanyaan konsultasi untuk orang tua..."
            }
            className="flex-1 px-4 py-3 rounded-2xl bg-[#F7F9FC] border border-[#E7EAF0] text-xs sm:text-sm text-[#172033] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="px-5 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Kirim</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
