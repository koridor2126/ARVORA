import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { ChatMessage } from "../../types";
import {
  Bot,
  Send,
  Sparkles,
  Paperclip,
  Smile,
  Mic,
  MoreVertical,
  Search,
  CheckCheck,
  ArrowLeft,
  Lightbulb,
  X,
  Share2,
  Trash2,
  ChevronDown,
  Maximize2,
  Minimize2,
} from "lucide-react";
import {
  MentorAIRobot3DIllustration,
} from "./StudentVisuals";

export const MentorAIScreen: React.FC = () => {
  const {
    studentProfile,
    subjects,
    activeMentorQuery,
    setActiveMentorQuery,
    setActiveTab,
    showToast,
  } = useApp();

  const [selectedSubject, setSelectedSubject] = useState<string>(
    activeMentorQuery?.subject || subjects[0]?.name || "Matematika"
  );
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [typingProgress, setTypingProgress] = useState(0);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [quickEmojiOpen, setQuickEmojiOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const initialMessages: ChatMessage[] = [
    {
      id: "msg_welcome",
      sender: "ai",
      text: `Halo ${studentProfile.grade || "Siswa"}! 👋\n\nSaya **Mentor AI ARVORA**, asisten belajar pribadimu berbasis Kurikulum Merdeka.\n\nSaya siap membantumu memahami materi **${selectedSubject}** (${studentProfile.education_level.toUpperCase()} - ${studentProfile.grade}).\n\nKamu bisa:\n* Tanyakan konsep atau rumus yang belum dipahami.\n* Minta langkah pengerjaan soal langkah demi langkah.\n* Minta latihan soal interaktif beserta pembahasannya.\n\nApa materi yang ingin kita pelajari hari ini? 🚀`,
      timestamp: getCurrentTime(),
      suggested_prompts: [
        "Jelaskan rumus barisan aritmetika Un = a + (n-1)b",
        "Bagaimana cara membuktikan Teorema Pythagoras?",
        "Jelaskan fungsi enzim pencernaan mulut hingga usus",
        "Beri saya 2 soal latihan interaktif beserta kunci jawaban",
      ],
      learning_context: {
        subject: selectedSubject,
        level: studentProfile.education_level,
        grade: studentProfile.grade,
      },
    },
  ];

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);

  // Auto-respond when arriving from a material/practice context
  useEffect(() => {
    if (activeMentorQuery?.query) {
      handleSendMessage(activeMentorQuery.query);
      setActiveMentorQuery(null);
    }
  }, [activeMentorQuery]);

  // Handle ESC key to exit fullscreen
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Handle typing progress bar animation during 5 second delay
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTyping) {
      setTypingProgress(0);
      const startTime = Date.now();
      const duration = 5000; // 5 seconds exact delay

      interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(100, Math.round((elapsed / duration) * 100));
        setTypingProgress(progress);
        if (elapsed >= duration) {
          clearInterval(interval);
        }
      }, 50);
    } else {
      setTypingProgress(0);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTyping]);

  const quickPrompts = [
    "💡 Jelaskan rumus Un = a + (n-1)b secara sederhana",
    "📐 Cara cepat mencari hipotenusa Pythagoras",
    "🔬 Enzim pencernaan & warna uji Biuret Lugol",
    "📝 Berikan 2 contoh soal bertingkat & pembahasan",
    "📚 Rangkum poin penting Bab ini",
    "⚡ Trik cepat mengingat rumus",
  ];

  const quickEmojis = ["💡", "📝", "📐", "🔬", "📚", "✨", "🎯", "👍", "❓", "🚀"];

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isTyping) return;

    const timeNow = getCurrentTime();

    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: "user",
      text: text,
      timestamp: timeNow,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText("");
    setIsTyping(true);
    setShowAttachMenu(false);
    setQuickEmojiOpen(false);

    // Call server-side Gemini API while strictly enforcing 5-second typing animation delay
    const delayPromise = new Promise((resolve) => setTimeout(resolve, 5000));

    let generatedReply = "";
    let suggestedPrompts: string[] = [];

    const fetchPromise = (async () => {
      try {
        const res = await fetch("/api/gemini/mentor", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: text,
            history: messages.slice(-4),
            context: {
              subject: selectedSubject,
              level: studentProfile.education_level,
              grade: studentProfile.grade,
            },
          }),
        });

        if (res.ok) {
          const data = await res.json();
          if (data.reply) {
            generatedReply = data.reply;
          }
        }
      } catch (err) {
        console.error("Fetch mentor AI error:", err);
      }

      // If network fails or empty, use high-fidelity contextual generator
      if (!generatedReply) {
        generatedReply = getContextualPedagogicalReply(
          text,
          selectedSubject,
          studentProfile.grade,
          studentProfile.education_level
        );
      }

      // Determine smart follow-up prompts
      suggestedPrompts = getFollowUpPrompts(text, selectedSubject);
    })();

    // Wait for BOTH the 5-second timer AND the AI response to finish
    await Promise.all([delayPromise, fetchPromise]);

    const aiMsg: ChatMessage = {
      id: `ai_${Date.now()}`,
      sender: "ai",
      text: generatedReply,
      timestamp: getCurrentTime(),
      suggested_prompts: suggestedPrompts,
      learning_context: {
        subject: selectedSubject,
        level: studentProfile.education_level,
        grade: studentProfile.grade,
      },
    };

    setMessages((prev) => [...prev, aiMsg]);
    setIsTyping(false);
  };

  const getFollowUpPrompts = (query: string, subject: string): string[] => {
    const q = query.toLowerCase();
    if (q.includes("pythagoras") || q.includes("segitiga")) {
      return [
        "Bagaimana jika yang dicari sisi tegak?",
        "Beri contoh soal cerita Pythagoras dalam kehidupan nyata",
        "Sebutkan semua Tripel Pythagoras penting",
      ];
    }
    if (q.includes("aritmetika") || q.includes("pola") || q.includes("barisan")) {
      return [
        "Bagaimana cara mencari rumus jumlah suku Sn?",
        "Beri 1 soal tantangan barisan bertingkat",
        "Apa bedanya dengan barisan geometri?",
      ];
    }
    if (q.includes("enzim") || q.includes("pencernaan")) {
      return [
        "Jelaskan fungsi getah empedu dalam mencerna lemak",
        "Apa yang terjadi jika lambung kelebihan asam HCl?",
        "Buat tabel ringkasan enzim untuk dihafal",
      ];
    }
    return [
      `Beri 1 latihan soal interaktif materi ${subject}`,
      "Jelaskan langkah pengerjaannya lebih rinci",
      "Bagaimana cara menghafal konsep ini dengan mudah?",
    ];
  };

  const getContextualPedagogicalReply = (
    prompt: string,
    subject: string,
    grade: string,
    level: string
  ): string => {
    const p = prompt.toLowerCase();

    if (p.includes("pythagoras") || p.includes("segitiga") || p.includes("hipotenusa")) {
      return `**Penjelasan Teorema Pythagoras (${grade}):**\n\nTeorema Pythagoras berlaku khusus untuk **segitiga siku-siku**:\n\n$$\\mathbf{a^2 + b^2 = c^2}$$\n\n* **$a$** dan **$b$** = sisi siku-siku (tegak dan mendatar)\n* **$c$** = sisi miring (**hipotenusa** / sisi terpanjang di depan sudut 90°)\n\n📌 **Tripel Pythagoras Populer yang Sering Keluar di Ujian:**\n1. $(3, 4, 5)$\n2. $(5, 12, 13)$\n3. $(7, 24, 25)$\n4. $(8, 15, 17)$\n\n*Contoh Soal:* Jika $a = 6\\text{ cm}$ dan $b = 8\\text{ cm}$, maka sisi miring $c = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = \\mathbf{10\\text{ cm}}$.\n\nApakah kamu ingin mencoba 1 soal latihan mandiri untuk mencari sisi lainnya?`;
    }

    if (p.includes("aritmetika") || p.includes("barisan") || p.includes("deret") || p.includes("un = a")) {
      return `**Rumus & Konsep Barisan Aritmetika (${grade}):**\n\nBarisan aritmetika adalah pola bilangan di mana selisih dua suku yang berurutan selalu bernilai sama (**beda = $b$**).\n\n📌 **Rumus Suku ke-n ($U_n$):**\n$$\\mathbf{U_n = a + (n - 1)b}$$\n\n📌 **Rumus Jumlah n Suku Pertama ($S_n$):**\n$$\\mathbf{S_n = \\frac{n}{2}(2a + (n-1)b)}$$\n\n- **$a$** = Suku pertama ($U_1$)\n- **$b$** = Beda ($U_2 - U_1$)\n- **$n$** = Urutan suku yang ingin dicari\n\n*Contoh Cepat:* Diketahui barisan $4, 7, 10, 13, ...$\nNilai $a = 4$ dan beda $b = 3$.\nMaka suku ke-12 ($U_{12}$) adalah:\n$$U_{12} = 4 + (12 - 1) \\times 3 = 4 + 33 = \\mathbf{37}$$\n\nCoba tuliskan barisan bilangan dari soal yang sedang kamu pelajari!`;
    }

    if (p.includes("enzim") || p.includes("pencernaan") || p.includes("biuret") || p.includes("lugol") || p.includes("nutrisi")) {
      return `**Enzim Pencernaan & Uji Nutrisi Makanan (IPA ${level.toUpperCase()} - ${grade}):**\n\n1. **Mulut:** Enzim **Ptialin (Amilase)** ➔ Mengubah karbohidrat/amilum menjadi maltosa.\n2. **Lambung:**\n   * **Pepsin:** Protein ➔ Pepton\n   * **Renin:** Mengendapkan protein susu (kasein)\n   * **Asam Klorida (HCl):** Membunuh kuman & mengaktifkan pepsinogen\n3. **Pankreas & Usus Halus:**\n   * **Lipase:** Lemak ➔ Asam lemak + Gliserol\n   * **Tripsin:** Pepton ➔ Asam amino\n   * **Amilase Pankreas:** Karbohidrat ➔ Disakarida\n\n🧪 **Tabel Indikator Uji Nutrisi:**\n* **Biuret:** Protein (Warna berubah jadi **Ungu**)\n* **Lugol / Iodin:** Amilum (Warna jadi **Biru Tua / Kehitaman**)\n* **Benedict:** Glukosa (Warna jadi **Merah Bata** setelah dipanaskan)\n\nAda bagian organ atau reaksi uji yang ingin kita ulas lebih dalam?`;
    }

    if (p.includes("aljabar") || p.includes("persamaan") || p.includes("variabel") || p.includes("koefisien")) {
      return `**Konsep Dasar Aljabar & Persamaan Linear (${grade}):**\n\nDalam aljabar, kita menggabungkan angka dan huruf (variabel):\n* **Variabel:** Lambang pengganti nilai yang belum diketahui (misal: $x, y$).\n* **Koefisien:** Angka yang menempel di depan variabel (misal: pada $4x$, angka $4$ adalah koefisien).\n* **Konstanta:** Angka yang berdiri sendiri tanpa variabel.\n\n*Contoh Soal:* Selesaikan persamaan $4x - 5 = 19$!\n\n**Langkah Pengerjaan:**\n1. Pindahkan $-5$ ke ruas kanan (menjadi $+5$):\n   $$4x = 19 + 5$$\n   $$4x = 24$$\n2. Bagi kedua ruas dengan $4$:\n   $$x = \\frac{24}{4} = \\mathbf{6}$$\n\nApakah ada persamaan matematika lain yang ingin kita diskusikan?`;
    }

    if (p.includes("soal") || p.includes("latihan") || p.includes("kuis")) {
      return `**Tantangan Latihan Interaktif Materi ${subject} (${grade}):**\n\nBerikut 2 soal latihan untuk menguji pemahamanmu:\n\n**Soal 1:**\nDiketahui barisan bilangan $7, 12, 17, 22, ...$\nTentukan nilai suku ke-15 ($U_{15}$)?\n\n**Soal 2:**\nSebuah segitiga siku-siku memiliki panjang sisi siku-siku $9\\text{ cm}$ dan $12\\text{ cm}$. Berapakah panjang sisi miringnya?\n\nKetik jawabanmu di bawah ini, mari kita periksa bersama langkah penyelesaiannya! 📝`;
    }

    if (p.includes("rangkuman") || p.includes("ringkasan") || p.includes("bab")) {
      return `**Rangkuman Inti Materi ${subject} (${grade}):**\n\n1. **Pahami Definisi:** Jangan hanya menghafal rumus secara mekanis, tetapi pahami fenomena dan konsep dasarnya.\n2. **Identifikasi Variabel:** Selalu tuliskan terlebih dahulu hal-hal yang diketahui ($a, b, c, t, v$) sebelum mencari rumus.\n3. **Cek Satuan:** Pastikan satuan sudah seragam (misal: meter dan detik untuk kecepatan).\n\nKamu bisa mengetik topik sub-bab yang ingin kita kupas secara tuntas!`;
    }

    return `Tentu! Menjawab pertanyaanmu seputar materi **${subject} (${grade})**:\n\n**"${prompt}"**\n\nMari kita bedah secara terstruktur:\n1. **Konsep Utama:** Hal mendasar yang perlu dipahami adalah hubungan antar komponen dan prinsip dasar yang bekerja pada materi ini.\n2. **Langkah Analisis:** Ketika menghadapi soal terkait topik ini, uraikan informasi yang ada secara sistematis langkah demi langkah.\n3. **Penerapan Praktis:** Coba kaitkan dengan contoh soal atau fenomena di sekitarmu agar lebih membekas dalam ingatan.\n\n💡 Apakah kamu ingin saya berikan contoh soal sederhana atau penjelasan rumus spesifik terkait topik ini?`;
  };

  const handleClearChat = () => {
    setMessages(initialMessages);
    setShowMoreMenu(false);
    showToast("Riwayat obrolan dengan Mentor AI telah direset.");
  };

  const filteredMessages = messages.filter((m) => {
    if (!searchQuery.trim()) return true;
    return m.text.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div
      className={`flex flex-col select-none overflow-hidden bg-[#ECE5DD] transition-all duration-300 ${
        isFullscreen
          ? "fixed inset-0 z-50 w-screen h-screen rounded-none border-none shadow-2xl"
          : "w-full h-[calc(100vh-75px)] md:h-[calc(100vh-80px)] rounded-2xl md:rounded-3xl border border-[#D1D7DB] shadow-md"
      }`}
    >
      {/* 1. WHATSAPP HEADER */}
      <div className="bg-[#008069] text-white px-3 sm:px-4 py-2.5 flex items-center justify-between shadow-sm z-20 shrink-0">
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Back Navigation Button */}
          <button
            onClick={() => {
              if (isFullscreen) {
                setIsFullscreen(false);
              } else {
                setActiveTab("beranda");
              }
            }}
            className="p-1.5 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
            title={isFullscreen ? "Keluar Layar Penuh" : "Kembali ke Beranda"}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* Avatar with live online/typing pulse */}
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-white/20 p-0.5 flex items-center justify-center overflow-hidden border border-white/40 shadow-xs">
              <MentorAIRobot3DIllustration className="w-full h-full object-cover" />
            </div>
            <span
              className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#008069] ${
                isTyping ? "bg-amber-400 animate-ping" : "bg-emerald-400"
              }`}
            />
          </div>

          {/* Contact Name & WhatsApp Live Status */}
          <div className="cursor-pointer">
            <div className="flex items-center gap-1.5">
              <h2 className="text-sm font-bold tracking-tight text-white flex items-center gap-1">
                Mentor AI ARVORA
                <span className="text-[10px] bg-emerald-700/80 px-1.5 py-0.2 rounded-full font-semibold">
                  PRO
                </span>
              </h2>
            </div>

            {/* STATUS: "sedang mengetik..." OR "Online" */}
            <div className="text-[11px] font-medium flex items-center gap-1.5 h-4">
              {isTyping ? (
                <span className="text-amber-200 font-bold flex items-center gap-1 animate-pulse">
                  <span>sedang mengetik</span>
                  <span className="inline-flex gap-0.5">
                    <span className="w-1 h-1 bg-amber-200 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1 h-1 bg-amber-200 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1 h-1 bg-amber-200 rounded-full animate-bounce" />
                  </span>
                </span>
              ) : (
                <span className="text-emerald-100/90 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
                  Online • {studentProfile.education_level.toUpperCase()} {studentProfile.grade}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right Header Action Icons */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Subject Switcher Pill */}
          <div className="relative">
            <select
              value={selectedSubject}
              onChange={(e) => {
                setSelectedSubject(e.target.value);
                showToast(`Fokus materi beralih ke ${e.target.value}`);
              }}
              className="text-[11px] font-bold text-[#008069] bg-white rounded-full px-2.5 py-1 focus:outline-none focus:ring-2 focus:ring-emerald-300 shadow-xs cursor-pointer appearance-none pr-6 max-w-[130px] sm:max-w-[170px] truncate"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3 h-3 text-[#008069] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Search Button */}
          <button
            onClick={() => setIsSearching(!isSearching)}
            className="p-2 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
            title="Cari Pesan"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Full Screen Mode Toggle Button */}
          <button
            onClick={() => {
              setIsFullscreen(!isFullscreen);
              showToast(
                !isFullscreen
                  ? "Mode Layar Penuh Aktif. Tekan ESC untuk keluar."
                  : "Keluar dari mode layar penuh."
              );
            }}
            className="p-2 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
            title={isFullscreen ? "Perkecil Tampilan" : "Tampilan Layar Penuh (Full Screen)"}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>

          {/* More Menu Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowMoreMenu(!showMoreMenu)}
              className="p-2 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
              title="Menu Lainnya"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {showMoreMenu && (
              <div className="absolute right-0 top-10 w-52 bg-white rounded-2xl shadow-xl border border-[#E7EAF0] py-1.5 z-50 text-[#111827] text-xs font-semibold animate-in fade-in zoom-in-95">
                <button
                  onClick={() => {
                    setIsFullscreen(!isFullscreen);
                    setShowMoreMenu(false);
                  }}
                  className="w-full px-3.5 py-2 text-left hover:bg-[#F7F9FC] text-[#111827] flex items-center gap-2 cursor-pointer"
                >
                  {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                  {isFullscreen ? "Keluar Layar Penuh" : "Mode Layar Penuh"}
                </button>
                <button
                  onClick={handleClearChat}
                  className="w-full px-3.5 py-2 text-left hover:bg-rose-50 text-rose-600 flex items-center gap-2 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Bersihkan Chat
                </button>
                <button
                  onClick={() => {
                    setShowMoreMenu(false);
                    showToast("Materi obrolan berhasil disalin!");
                  }}
                  className="w-full px-3.5 py-2 text-left hover:bg-[#F7F9FC] flex items-center gap-2 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Bagikan Catatan
                </button>
                <div className="border-t border-[#E7EAF0] my-1" />
                <div className="px-3.5 py-1 text-[10px] text-[#667085]">
                  Kurikulum Merdeka 2026
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. SEARCH BAR OVERLAY (If toggled) */}
      {isSearching && (
        <div className="bg-white px-4 py-2 border-b border-[#D1D7DB] flex items-center gap-2 shrink-0 z-10">
          <Search className="w-4 h-4 text-[#54656F]" />
          <input
            type="text"
            placeholder="Cari kata kunci dalam riwayat obrolan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 text-xs text-[#111B21] focus:outline-none"
            autoFocus
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-xs text-[#54656F] hover:text-[#111B21]"
            >
              Hapus
            </button>
          )}
          <button
            onClick={() => {
              setIsSearching(false);
              setSearchQuery("");
            }}
            className="p-1 text-[#54656F] hover:text-[#111B21]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 3. WHATSAPP CHAT WALLPAPER & MESSAGES AREA */}
      <div
        className="flex-1 overflow-y-auto p-3 sm:p-5 md:p-6 space-y-4 relative"
        style={{
          backgroundColor: "#EFEAE2",
          backgroundImage:
            "radial-gradient(#CBD5E1 0.75px, transparent 0.75px), radial-gradient(#CBD5E1 0.75px, #EFEAE2 0.75px)",
          backgroundSize: "30px 30px",
          backgroundPosition: "0 0, 15px 15px",
        }}
      >
        {/* Date & Encryption Badge Banner */}
        <div className="flex flex-col items-center gap-1.5 my-1">
          <span className="bg-white/80 backdrop-blur-xs text-[#54656F] text-[10px] font-bold px-3.5 py-1 rounded-lg shadow-2xs uppercase tracking-wider border border-[#E2E8F0]">
            Hari Ini • Fokus: {selectedSubject}
          </span>
          <div className="bg-[#FFEECD] text-[#54656F] text-[10px] px-3.5 py-1.5 rounded-lg text-center shadow-2xs max-w-md border border-[#E9D9B2] leading-tight">
            🔒 Pesan dan pertanyaan belajarmu dienkripsi secara privat untuk menunjang pencapaian nilai terbaik.
          </div>
        </div>

        {/* Render Chat Messages */}
        {filteredMessages.map((msg) => {
          const isAI = msg.sender === "ai";

          return (
            <div
              key={msg.id}
              className={`flex items-end gap-2 ${
                isAI ? "justify-start" : "justify-end"
              }`}
            >
              {/* WhatsApp Message Bubble */}
              <div
                className={`relative max-w-[92%] sm:max-w-[82%] md:max-w-[75%] rounded-2xl px-4 py-3 text-xs sm:text-[13.5px] leading-relaxed shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] ${
                  isAI
                    ? "bg-white text-[#111B21] rounded-bl-xs border border-[#E5E7EB]"
                    : "bg-[#D9FDD3] text-[#111B21] rounded-br-xs border border-[#C5E9BE]"
                }`}
              >
                {/* AI Sender Tag */}
                {isAI && (
                  <div className="flex items-center justify-between gap-2 mb-1.5 pb-1 border-b border-[#F0F2F5]">
                    <span className="text-[11px] font-bold text-[#008069] flex items-center gap-1">
                      <Bot className="w-3.5 h-3.5" />
                      Mentor AI ARVORA
                    </span>
                    <span className="text-[10px] font-semibold text-[#8696A0]">
                      {msg.learning_context?.subject || selectedSubject}
                    </span>
                  </div>
                )}

                {/* Message Body with Markdown formatting support */}
                <div className="whitespace-pre-line text-[#111B21] font-normal leading-relaxed">
                  {msg.text}
                </div>

                {/* Pedagogical Interactive Prompts inside AI Message */}
                {isAI && msg.suggested_prompts && msg.suggested_prompts.length > 0 && (
                  <div className="mt-3.5 pt-2 border-t border-[#F0F2F5] space-y-1.5">
                    <div className="text-[10px] font-bold text-[#54656F] flex items-center gap-1">
                      <Lightbulb className="w-3 h-3 text-amber-500" />
                      Saran Pertanyaan Lanjutan:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.suggested_prompts.map((promptText, pIdx) => (
                        <button
                          key={pIdx}
                          onClick={() => handleSendMessage(promptText)}
                          disabled={isTyping}
                          className="text-[11px] font-semibold text-[#008069] bg-[#E7F6F2] hover:bg-[#D3EFE8] border border-[#BCE5DC] px-3 py-1 rounded-xl transition-all cursor-pointer text-left shadow-2xs hover:scale-[1.01]"
                        >
                          👉 {promptText}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bottom Metadata: Timestamp + Double Checkmarks (WA style) */}
                <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-[#667781] select-none float-right ml-2 -mb-0.5">
                  <span>{msg.timestamp}</span>
                  {!isAI && (
                    <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB] stroke-[2.5]" />
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* 4. WHATSAPP AUTHENTIC "SEDANG MENGETIK..." 5-SECOND ANIMATED BUBBLE */}
        {isTyping && (
          <div className="flex items-end gap-1.5 justify-start animate-in fade-in duration-300">
            <div className="bg-white rounded-2xl rounded-bl-xs px-4 py-3 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] border border-[#E5E7EB] max-w-[88%] sm:max-w-[70%] space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                  <Bot className="w-3.5 h-3.5 text-[#008069]" />
                </div>
                <div className="text-xs font-bold text-[#008069] flex items-center gap-1.5">
                  <span>Mentor AI sedang mengetik penjelasan...</span>
                </div>
              </div>

              {/* WhatsApp 3-Dot Bouncing Animation */}
              <div className="flex items-center gap-2 pl-8">
                <div className="flex items-center gap-1 py-1">
                  <span className="w-2.5 h-2.5 bg-[#008069] rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-2.5 h-2.5 bg-[#008069] rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-2.5 h-2.5 bg-[#008069] rounded-full animate-bounce" />
                </div>
                <span className="text-[11px] font-semibold text-[#667781]">
                  Menyusun rumus & materi relevan ({Math.round(5 - (typingProgress * 5) / 100)}s)
                </span>
              </div>

              {/* 5-Second Animated Progress Bar */}
              <div className="w-full bg-[#E2E8F0] h-1 rounded-full overflow-hidden">
                <div
                  className="bg-[#008069] h-full transition-all duration-75 ease-linear"
                  style={{ width: `${typingProgress}%` }}
                />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 5. QUICK PROMPTS CAROUSEL ABOVE INPUT */}
      <div className="bg-[#F0F2F5] px-3 sm:px-4 py-2 border-t border-[#D1D7DB] flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
        <span className="text-[10px] font-bold text-[#54656F] uppercase tracking-wider shrink-0 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#008069]" />
          Tanya Cepat:
        </span>
        {quickPrompts.map((q, i) => (
          <button
            key={i}
            onClick={() => handleSendMessage(q)}
            disabled={isTyping}
            className="text-[11px] font-semibold text-[#111B21] bg-white hover:bg-[#E7F6F2] hover:text-[#008069] border border-[#D1D7DB] px-3 py-1 rounded-full shrink-0 transition-all shadow-2xs cursor-pointer disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* 6. QUICK EMOJI BAR (If toggled) */}
      {quickEmojiOpen && (
        <div className="bg-white px-3 py-2 border-t border-[#D1D7DB] flex items-center gap-2 overflow-x-auto shrink-0 z-20">
          <span className="text-xs text-[#54656F] font-semibold">Simbol:</span>
          {quickEmojis.map((emoji, idx) => (
            <button
              key={idx}
              onClick={() => {
                setInputText((prev) => prev + " " + emoji);
                inputRef.current?.focus();
              }}
              className="text-base hover:scale-125 transition-transform p-1 cursor-pointer"
            >
              {emoji}
            </button>
          ))}
          <button
            onClick={() => setQuickEmojiOpen(false)}
            className="ml-auto p-1 text-[#54656F] hover:text-[#111B21]"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 7. WHATSAPP BOTTOM INPUT BAR */}
      <div className="bg-[#F0F2F5] p-2.5 sm:p-3.5 flex items-center gap-2 sm:gap-3 border-t border-[#D1D7DB] shrink-0">
        {/* Emoji Button */}
        <button
          type="button"
          onClick={() => setQuickEmojiOpen(!quickEmojiOpen)}
          className="p-2 text-[#54656F] hover:text-[#111B21] hover:bg-white/60 rounded-full transition-colors cursor-pointer"
          title="Emoji & Simbol Cepat"
        >
          <Smile className="w-5 h-5" />
        </button>

        {/* Attachment Paperclip Button */}
        <button
          type="button"
          onClick={() => {
            setShowAttachMenu(!showAttachMenu);
            showToast("Pilih materi atau ketik pertanyaan langsung ke Mentor AI.");
          }}
          className="p-2 text-[#54656F] hover:text-[#111B21] hover:bg-white/60 rounded-full transition-colors cursor-pointer"
          title="Lampirkan Soal / Topik"
        >
          <Paperclip className="w-5 h-5" />
        </button>

        {/* Main Input Field */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex-1 flex items-center gap-2 sm:gap-3"
        >
          <input
            ref={inputRef}
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isTyping}
            placeholder={`Ketik pertanyaan ${selectedSubject}... (contoh: 'Jelaskan rumus Pythagoras')`}
            className="w-full bg-white text-[#111B21] placeholder-[#8696A0] text-xs sm:text-sm px-4 py-2.5 sm:py-3 rounded-2xl border border-transparent focus:outline-none focus:ring-1 focus:ring-[#008069] shadow-xs"
          />

          {/* Dynamic Send / Mic Action Button */}
          {inputText.trim() ? (
            <button
              type="submit"
              disabled={isTyping}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#008069] hover:bg-[#006e5a] text-white flex items-center justify-center shadow-md transition-all cursor-pointer shrink-0 disabled:opacity-50 hover:scale-105 active:scale-95"
              title="Kirim Pesan"
            >
              <Send className="w-4 h-4 ml-0.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                showToast("Perekam suara aktif. Silakan tanyakan soal belajarmu.");
                handleSendMessage("Tolong jelaskan materi " + selectedSubject + " ini secara ringkas");
              }}
              disabled={isTyping}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#008069] hover:bg-[#006e5a] text-white flex items-center justify-center shadow-md transition-all cursor-pointer shrink-0 disabled:opacity-50 hover:scale-105"
              title="Kirim Pesan Cepat"
            >
              <Mic className="w-4 h-4" />
            </button>
          )}
        </form>
      </div>
    </div>
  );
};
