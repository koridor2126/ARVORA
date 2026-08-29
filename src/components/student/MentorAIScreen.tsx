import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { ChatMessage } from "../../types";
import {
  Bot,
  Send,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import {
  MentorAIRobot3DIllustration,
  StudentGirl3DAvatar,
} from "./StudentVisuals";

export const MentorAIScreen: React.FC = () => {
  const { studentProfile, subjects } = useApp();
  const [selectedSubject, setSelectedSubject] = useState<string>(
    subjects[0]?.name || "Matematika"
  );
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialMessages: ChatMessage[] = [
    {
      id: "msg_1",
      sender: "ai",
      text: `Halo ${studentProfile.grade}! Saya **Mentor AI ARVORA**, asisten belajar pribadimu. Saya siap membantu memahami materi kurikulum **${studentProfile.education_level.toUpperCase()} - ${studentProfile.grade}**. Apa yang ingin kamu diskusikan hari ini?`,
      timestamp: "Baru saja",
      suggested_prompts: [
        "Jelaskan rumus Pythagoras",
        "Bantu saya memahami fotosintesis",
        "Buat rangkuman materi PKN",
      ],
      learning_context: {
        subject: selectedSubject,
        level: studentProfile.education_level,
        grade: studentProfile.grade,
      },
    },
  ];

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const quickPrompts = [
    "Jelaskan rumus Pythagoras",
    "Bantu saya memahami fotosintesis",
    "Buat rangkuman materi PKN",
    "Berikan 2 latihan soal",
  ];

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: "user",
      text: text.trim(),
      timestamp: "Sekarang",
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      let replyText = "";
      if (text.toLowerCase().includes("pythagoras")) {
        replyText = `**Teorema Pythagoras** berlaku untuk segitiga siku-siku:\n\n$$a^2 + b^2 = c^2$$\n\n- $a$ dan $b$ adalah sisi penyiku (sisi tegak dan mendatar).\n- $c$ adalah sisi miring (hipotenusa), yaitu sisi terpanjang di depan sudut siku-siku.\n\n*Contoh:* Jika sisi tegak $3\\text{ cm}$ dan sisi mendatar $4\\text{ cm}$, maka sisi miringnya adalah $\\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5\\text{ cm}$.`;
      } else if (text.toLowerCase().includes("fotosintesis")) {
        replyText = `**Fotosintesis** adalah proses tumbuhan hijau membuat makanan menggunakan energi cahaya matahari:\n\n$$\\text{Karbon Dioksida} + \\text{Air} \\xrightarrow{\\text{Cahaya & Klorofil}} \\text{Glukosa} + \\text{Oksigen}$$\n\n- **Bahan baku:** $CO_2$ dari udara dan $H_2O$ dari tanah.\n- **Hasil:** Glukosa ($C_6H_{12}O_6$) untuk energi tumbuhan dan $O_2$ yang dilepaskan ke udara.`;
      } else if (text.toLowerCase().includes("pkn") || text.toLowerCase().includes("rangkuman")) {
        replyText = `**Rangkuman Nilai-Nilai Pancasila (Jenjang ${studentProfile.education_level.toUpperCase()}):**\n\n1. **Sila 1:** Toleransi antarumat beragama dan rasa syukur.\n2. **Sila 2:** Menjunjung hak asasi manusia dan kesetaraan derajat.\n3. **Sila 3:** Menjaga persatuan dan cinta tanah air (Bhinneka Tunggal Ika).\n4. **Sila 4:** Musyawarah mufakat dalam pengambilan keputusan bersama.\n5. **Sila 5:** Keadilan sosial dan gotong royong bagi seluruh rakyat.`;
      } else {
        replyText = `Tentu! Untuk materi **${selectedSubject} (${studentProfile.grade})**:\n\nMari kita telaah langkah demi langkah. Konsep intinya adalah memahami pola dan prinsip dasar sebelum masuk ke perhitungan rumit.\n\nApakah ada bagian definisi atau rumus tertentu yang ingin kamu tanyakan lebih jauh?`;
      }

      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: "ai",
        text: replyText,
        timestamp: "Baru saja",
        suggested_prompts: [
          "Bisa berikan 1 contoh soalnya?",
          "Bagaimana cara mudah mengingat rumus ini?",
        ],
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="space-y-4 pb-24 md:pb-8 flex flex-col h-[calc(100vh-130px)] min-h-[580px] max-w-4xl mx-auto select-none">
      {/* 1. MENTOR AI FEATURED BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#9333EA] via-[#8B5CF6] to-[#A855F7] text-white p-5 sm:p-6 shadow-sm shrink-0">
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-white/20 text-white backdrop-blur-xs">
                Mentor AI Aktif
              </span>
              <span className="text-xs text-purple-100 font-medium">
                {studentProfile.education_level.toUpperCase()} • {studentProfile.grade}
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold font-display text-white">
              ✨ Teman Belajar & Tanya Materi
            </h1>
            <p className="text-xs sm:text-sm text-white/90 mt-1 max-w-md">
              Tanyakan rumus, konsep sulit, atau minta latihan soal terpandu kapan saja.
            </p>

            {/* Subject Context Selector */}
            <div className="flex items-center gap-2 mt-3">
              <span className="text-xs font-semibold text-white/80">Fokus:</span>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="text-xs font-bold text-[#111827] bg-white rounded-full px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-purple-300 shadow-xs cursor-pointer"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="shrink-0 flex items-center justify-center">
            <MentorAIRobot3DIllustration className="w-16 h-16 sm:w-20 sm:h-20" />
          </div>
        </div>
      </div>

      {/* 2. QUICK ACTION CHIPS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 shrink-0 no-scrollbar">
        {quickPrompts.map((prompt, i) => (
          <button
            key={i}
            onClick={() => handleSendMessage(prompt)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E7EB] text-xs font-semibold text-[#111827] hover:border-[#8B5CF6] hover:text-[#7C3AED] hover:bg-purple-50/50 shrink-0 transition-all shadow-2xs cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span>&ldquo;{prompt}&rdquo;</span>
          </button>
        ))}
      </div>

      {/* 3. CHAT MESSAGES STREAM */}
      <div className="flex-1 bg-white rounded-3xl border border-[#E5E7EB] p-4 sm:p-5 shadow-xs overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.sender === "user" ? "items-end" : "items-start"
            }`}
          >
            <div className="flex items-start gap-2.5 max-w-[90%] sm:max-w-[80%]">
              {msg.sender === "ai" && (
                <div className="w-8 h-8 rounded-full bg-purple-50 border border-purple-200 text-[#7C3AED] flex items-center justify-center shrink-0 mt-1 shadow-2xs">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div>
                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-[#1557D6] text-white rounded-tr-none shadow-xs"
                      : "bg-[#F8FAFC] text-[#111827] border border-[#E2E8F0] rounded-tl-none"
                  }`}
                >
                  <div className="whitespace-pre-line">{msg.text}</div>
                </div>

                {/* Suggested Follow-up Prompts */}
                {msg.suggested_prompts && msg.suggested_prompts.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {msg.suggested_prompts.map((p, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(p)}
                        className="text-[11px] font-semibold text-[#7C3AED] bg-purple-50/80 hover:bg-purple-100 px-3 py-1 rounded-full border border-purple-200 transition-colors cursor-pointer"
                      >
                        💡 {p}
                      </button>
                    ))}
                  </div>
                )}

                <div
                  className={`text-[10px] text-[#9CA3AF] mt-1 px-1 ${
                    msg.sender === "user" ? "text-right" : "text-left"
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>

              {msg.sender === "user" && (
                <div className="w-8 h-8 rounded-full overflow-hidden border border-[#DBEAFE] bg-blue-50 flex items-center justify-center shrink-0 mt-1 shadow-2xs">
                  <StudentGirl3DAvatar className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-[#7C3AED] font-semibold p-2">
            <div className="w-6 h-6 rounded-full bg-purple-50 flex items-center justify-center animate-spin">
              <RefreshCw className="w-3.5 h-3.5 text-[#7C3AED]" />
            </div>
            <span>Mentor AI sedang menyusun penjelasan...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* 4. MESSAGE INPUT BAR */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="bg-white p-2 sm:p-2.5 rounded-full border border-[#E5E7EB] shadow-sm flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={`Tanya apapun tentang ${selectedSubject} (${studentProfile.grade})...`}
          className="flex-1 px-4 py-2 text-xs sm:text-sm text-[#111827] placeholder:text-[#9CA3AF] bg-transparent focus:outline-none"
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className="px-4 sm:px-5 py-2.5 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] disabled:opacity-40 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
        >
          <span>Kirim</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
