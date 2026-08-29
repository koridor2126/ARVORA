import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { ChatAttachment, ChatMessage, ChatSession } from "../../types";
import {
  Bot,
  Send,
  Paperclip,
  Image as ImageIcon,
  Link2,
  Mic,
  MicOff,
  MoreVertical,
  Search,
  CheckCheck,
  ArrowLeft,
  X,
  Share2,
  Trash2,
  ChevronDown,
  Maximize2,
  Minimize2,
  Plus,
  History,
  Sparkles,
  ExternalLink,
  BookOpen,
} from "lucide-react";
import { MentorAIRobot3DIllustration } from "./StudentVisuals";
import {
  FormattedAIMessage,
  ChatHistoryDrawer,
  LinkAttachmentModal,
  EvaluationScoreCard,
} from "./MentorAIChatComponents";

const STORAGE_KEY = "arvora_mentor_chat_sessions_v2";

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
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Multimodal & Attachments state
  const [attachedImage, setAttachedImage] = useState<{ url: string; name: string } | null>(null);
  const [attachedLink, setAttachedLink] = useState<string | null>(null);
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);

  // Voice recording state
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Sessions state
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string>("");
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getInitialWelcomeMessage = (subjectName: string): ChatMessage => ({
    id: `msg_welcome_${Date.now()}`,
    sender: "ai",
    text: `Halo ${studentProfile.grade || "Siswa"}! 👋\n\nAku **Mentor AI ARVORA**, tutor belajarmu untuk materi **${subjectName}** (${studentProfile.education_level.toUpperCase()} - ${studentProfile.grade}).\n\nTuliskan pertanyaan, ketik soal matematika/sains, atau lampirkan foto tangkapan layar soal yang ingin kita bedah bersama ya! 🚀`,
    timestamp: getCurrentTime(),
    learning_context: {
      subject: subjectName,
      level: studentProfile.education_level,
      grade: studentProfile.grade,
    },
  });

  // Load Sessions from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: ChatSession[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSessions(parsed);
          setCurrentSessionId(parsed[0].id);
          setMessages(parsed[0].messages);
          if (parsed[0].subject) {
            setSelectedSubject(parsed[0].subject);
          }
          return;
        }
      }
    } catch (e) {
      console.warn("Failed to load saved mentor sessions:", e);
    }

    // Default initial session if none exist
    const initialSessId = `sess_${Date.now()}`;
    const initialWelcome = [getInitialWelcomeMessage(selectedSubject)];
    const newSession: ChatSession = {
      id: initialSessId,
      title: `Diskusi ${selectedSubject}`,
      subject: selectedSubject,
      lastMessage: "Memulai sesi belajar baru...",
      updatedAt: "Hari ini",
      messages: initialWelcome,
    };
    setSessions([newSession]);
    setCurrentSessionId(initialSessId);
    setMessages(initialWelcome);
  }, []);

  const [messages, setMessages] = useState<ChatMessage[]>([]);

  // Save sessions to localStorage whenever messages or sessions change
  const saveCurrentSession = (updatedMessages: ChatMessage[]) => {
    if (!currentSessionId) return;

    setSessions((prev) => {
      const updated = prev.map((s) => {
        if (s.id === currentSessionId) {
          const lastMsg = updatedMessages[updatedMessages.length - 1]?.text || "Obrolan belajar";
          const firstUserMsg = updatedMessages.find((m) => m.sender === "user");
          const title = firstUserMsg
            ? `${selectedSubject}: ${firstUserMsg.text.slice(0, 24)}...`
            : `Diskusi ${selectedSubject}`;
          return {
            ...s,
            title,
            subject: selectedSubject,
            lastMessage: lastMsg.slice(0, 45) + (lastMsg.length > 45 ? "..." : ""),
            updatedAt: getCurrentTime(),
            messages: updatedMessages,
          };
        }
        return s;
      });

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (err) {
        console.warn("Error persisting sessions:", err);
      }
      return updated;
    });
  };

  // Start a new chat session
  const handleStartNewChat = () => {
    const newId = `sess_${Date.now()}`;
    const welcome = [getInitialWelcomeMessage(selectedSubject)];
    const newSession: ChatSession = {
      id: newId,
      title: `Diskusi ${selectedSubject}`,
      subject: selectedSubject,
      lastMessage: "Sesi percakapan baru dimulai",
      updatedAt: getCurrentTime(),
      messages: welcome,
    };

    setSessions((prev) => {
      const updated = [newSession, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (err) {}
      return updated;
    });

    setCurrentSessionId(newId);
    setMessages(welcome);
    setInputText("");
    setAttachedImage(null);
    setAttachedLink(null);
    showToast("Mulai sesi obrolan baru dengan Mentor AI.");
  };

  // Switch chat session
  const handleSelectSession = (sessionId: string) => {
    const target = sessions.find((s) => s.id === sessionId);
    if (target) {
      setCurrentSessionId(target.id);
      setMessages(target.messages);
      if (target.subject) {
        setSelectedSubject(target.subject);
      }
      showToast(`Membuka percakapan "${target.title}"`);
    }
  };

  // Delete chat session
  const handleDeleteSession = (sessionId: string) => {
    const remaining = sessions.filter((s) => s.id !== sessionId);
    setSessions(remaining);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(remaining));
    } catch (e) {}

    if (currentSessionId === sessionId) {
      if (remaining.length > 0) {
        handleSelectSession(remaining[0].id);
      } else {
        handleStartNewChat();
      }
    }
    showToast("Riwayat obrolan telah dihapus.");
  };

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

  // Multimodal file upload handler
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showToast("Harap pilih file gambar (JPG, PNG, WebP).");
      return;
    }

    // Limit 10MB
    if (file.size > 10 * 1024 * 1024) {
      showToast("Ukuran gambar maksimal 10MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setAttachedImage({
        url: reader.result as string,
        name: file.name,
      });
      setShowAttachMenu(false);
      showToast("Gambar soal berhasil dilampirkan. Tulis pertanyaanmu!");
      inputRef.current?.focus();
    };
    reader.readAsDataURL(file);
  };

  // Web Speech API Voice Recognition
  const toggleVoiceInput = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      showToast("Fitur suara tidak didukung browser ini. Silakan ketik pertanyaan.");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = "id-ID";
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
        showToast("Mendengarkan suaramu... Silakan bicara.");
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0]?.transcript || "";
        if (transcript) {
          setInputText((prev) => (prev ? `${prev} ${transcript}` : transcript));
          showToast("Suara berhasil diubah menjadi teks!");
        }
        setIsListening(false);
      };

      recognition.onerror = (err: any) => {
        console.warn("Speech recognition error:", err);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      console.warn("Voice error:", e);
      setIsListening(false);
    }
  };

  // Send message
  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if ((!text && !attachedImage && !attachedLink) || isTyping) return;

    const timeNow = getCurrentTime();

    let attachmentPayload: ChatAttachment | undefined = undefined;
    if (attachedImage) {
      attachmentPayload = {
        type: "image",
        url: attachedImage.url,
        name: attachedImage.name,
      };
    } else if (attachedLink) {
      attachmentPayload = {
        type: "link",
        url: attachedLink,
      };
    }

    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: "user",
      text: text || (attachedImage ? "Tolong jelaskan soal pada gambar ini" : `Tolong jelaskan materi dari link: ${attachedLink}`),
      timestamp: timeNow,
      attachment: attachmentPayload,
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    saveCurrentSession(newMessages);

    // Reset input fields
    if (!textToSend) setInputText("");
    const sentAttachment = attachmentPayload;
    setAttachedImage(null);
    setAttachedLink(null);
    setIsTyping(true);
    setShowAttachMenu(false);

    try {
      const res = await fetch("/api/gemini/mentor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
          attachment: sentAttachment,
          history: newMessages.slice(-6),
          context: {
            subject: selectedSubject,
            level: studentProfile.education_level,
            grade: studentProfile.grade,
          },
        }),
      });

      let replyText = "";
      if (res.ok) {
        const data = await res.json();
        if (data.reply) {
          replyText = data.reply;
        }
      }

      if (!replyText) {
        replyText = `Maaf, aku sedang menganalisis materi ${selectedSubject}. Mari kita bahas konsep dasar atau langkah penyelesaiannya bersama ya!`;
      }

      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: "ai",
        text: replyText,
        timestamp: getCurrentTime(),
        learning_context: {
          subject: selectedSubject,
          level: studentProfile.education_level,
          grade: studentProfile.grade,
        },
      };

      const finalMessages = [...newMessages, aiMsg];
      setMessages(finalMessages);
      saveCurrentSession(finalMessages);
    } catch (err) {
      console.error("Mentor AI error:", err);
      const fallbackMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: "ai",
        text: `Maaf, Mentor AI sedang mengalami kendala jaringan. Coba ajukan kembali pertanyaanmu atau periksa koneksi internet ya! 🚀`,
        timestamp: getCurrentTime(),
      };
      const finalMessages = [...newMessages, fallbackMsg];
      setMessages(finalMessages);
      saveCurrentSession(finalMessages);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearChat = () => {
    const welcome = [getInitialWelcomeMessage(selectedSubject)];
    setMessages(welcome);
    saveCurrentSession(welcome);
    setShowMoreMenu(false);
    showToast("Riwayat obrolan sesi ini telah direset.");
  };

  const filteredMessages = messages.filter((m) => {
    if (!searchQuery.trim()) return true;
    return m.text.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div
      className={`flex flex-col select-none overflow-hidden bg-[#F8FAFC] transition-all duration-300 ${
        isFullscreen
          ? "fixed inset-0 z-50 w-screen h-screen rounded-none border-none shadow-2xl"
          : "w-full h-[calc(100vh-80px)] md:h-[calc(100vh-90px)] rounded-2xl md:rounded-3xl border border-slate-200/90 shadow-sm"
      }`}
    >
      {/* Hidden File Input for Image/Screenshot Upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />

      {/* History Drawer Modal */}
      <ChatHistoryDrawer
        isOpen={isHistoryDrawerOpen}
        onClose={() => setIsHistoryDrawerOpen(false)}
        sessions={sessions}
        currentSessionId={currentSessionId}
        onSelectSession={handleSelectSession}
        onNewChat={handleStartNewChat}
        onDeleteSession={handleDeleteSession}
      />

      {/* Link Attachment Modal */}
      <LinkAttachmentModal
        isOpen={isLinkModalOpen}
        onClose={() => setIsLinkModalOpen(false)}
        onSubmit={(url) => {
          setAttachedLink(url);
          showToast("Link materi berhasil dilampirkan!");
          inputRef.current?.focus();
        }}
      />

      {/* ========================================================================= */}
      {/* 1. TOP BAR / HEADER */}
      {/* ========================================================================= */}
      <div className="bg-white text-slate-900 px-3.5 sm:px-5 py-3 flex items-center justify-between border-b border-slate-200 shadow-2xs z-20 shrink-0">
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
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
            title={isFullscreen ? "Keluar Layar Penuh" : "Kembali ke Beranda"}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* AI Robot Avatar with Online Status */}
          <div className="relative">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-0.5 flex items-center justify-center overflow-hidden shadow-sm">
              <MentorAIRobot3DIllustration className="w-full h-full object-cover" />
            </div>
            <span
              className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${
                isTyping ? "bg-amber-400 animate-ping" : "bg-emerald-500"
              }`}
            />
          </div>

          {/* Title & Level Info */}
          <div>
            <div className="flex items-center gap-1.5">
              <h2 className="text-sm font-bold tracking-tight text-slate-900 flex items-center gap-1">
                Mentor AI ARVORA
                <span className="text-[10px] bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded-md font-bold border border-blue-200">
                  TUTOR
                </span>
              </h2>
            </div>

            {/* Subtitle / Status */}
            <div className="text-[11px] font-medium flex items-center gap-1.5 h-4">
              {isTyping ? (
                <span className="text-blue-600 font-bold flex items-center gap-1 animate-pulse">
                  <span>sedang menganalisis</span>
                  <span className="inline-flex gap-0.5">
                    <span className="w-1 h-1 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1 h-1 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1 h-1 bg-blue-600 rounded-full animate-bounce" />
                  </span>
                </span>
              ) : (
                <span className="text-slate-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Online • {studentProfile.education_level.toUpperCase()} {studentProfile.grade}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Subject Switcher Pill */}
          <div className="relative hidden sm:block">
            <select
              value={selectedSubject}
              onChange={(e) => {
                const newSub = e.target.value;
                setSelectedSubject(newSub);
                showToast(`Fokus materi beralih ke ${newSub}`);
              }}
              className="text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-150 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-2xs cursor-pointer appearance-none pr-7 max-w-[150px] truncate border border-slate-200"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* History Drawer Trigger */}
          <button
            onClick={() => setIsHistoryDrawerOpen(true)}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer flex items-center gap-1 text-xs font-semibold"
            title="Riwayat Percakapan"
          >
            <History className="w-4 h-4" />
            <span className="hidden md:inline">Riwayat</span>
          </button>

          {/* New Chat Button */}
          <button
            onClick={handleStartNewChat}
            className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition-colors cursor-pointer flex items-center gap-1 border border-blue-200"
            title="Mulai Chat Baru"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Chat Baru</span>
          </button>

          {/* Search Button */}
          <button
            onClick={() => setIsSearching(!isSearching)}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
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
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer hidden sm:flex"
            title={isFullscreen ? "Perkecil Tampilan" : "Tampilan Layar Penuh"}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* More Menu Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowMoreMenu(!showMoreMenu)}
              className="p-2 rounded-xl hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
              title="Menu Lainnya"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {showMoreMenu && (
              <div className="absolute right-0 top-11 w-52 bg-white rounded-2xl shadow-xl border border-slate-200 py-1.5 z-50 text-slate-800 text-xs font-semibold animate-in fade-in zoom-in-95">
                <button
                  onClick={() => {
                    setIsFullscreen(!isFullscreen);
                    setShowMoreMenu(false);
                  }}
                  className="w-full px-3.5 py-2 text-left hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                >
                  {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5 text-blue-600" />}
                  {isFullscreen ? "Keluar Layar Penuh" : "Mode Layar Penuh"}
                </button>
                <button
                  onClick={handleClearChat}
                  className="w-full px-3.5 py-2 text-left hover:bg-rose-50 text-rose-600 flex items-center gap-2 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Bersihkan Chat Sesi Ini
                </button>
                <div className="border-t border-slate-100 my-1" />
                <div className="px-3.5 py-1 text-[10px] text-slate-400">
                  Kurikulum Merdeka 2026
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Search Bar Overlay */}
      {isSearching && (
        <div className="bg-white px-4 py-2 border-b border-slate-200 flex items-center gap-2 shrink-0 z-10">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Cari kata kunci dalam riwayat obrolan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 text-xs text-slate-800 focus:outline-none placeholder-slate-400"
            autoFocus
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-xs text-slate-500 hover:text-slate-800 font-semibold"
            >
              Hapus
            </button>
          )}
          <button
            onClick={() => {
              setIsSearching(false);
              setSearchQuery("");
            }}
            className="p-1 text-slate-400 hover:text-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. CHAT MESSAGES AREA (SPACIOUS & MODERN) */}
      {/* ========================================================================= */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-5 md:p-6 space-y-4 relative bg-[#F8FAFC]">
        {/* Date Tag */}
        <div className="flex flex-col items-center gap-1.5 my-1">
          <span className="bg-white text-slate-600 text-[10px] font-bold px-3 py-1 rounded-full shadow-2xs uppercase tracking-wider border border-slate-200">
            Fokus: {selectedSubject} • {studentProfile.grade}
          </span>
        </div>

        {/* Messages List */}
        {filteredMessages.map((msg) => {
          const isAI = msg.sender === "ai";

          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 sm:gap-3 ${
                isAI ? "justify-start" : "justify-end"
              }`}
            >
              {/* AI Avatar */}
              {isAI && (
                <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-2xs mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              {/* Message Bubble */}
              <div
                className={`relative max-w-[92%] sm:max-w-[85%] md:max-w-[78%] rounded-2xl px-4 py-3.5 text-xs sm:text-[13.5px] leading-relaxed shadow-2xs ${
                  isAI
                    ? "bg-white text-slate-800 rounded-tl-xs border border-slate-200/90"
                    : "bg-blue-600 text-white rounded-tr-xs"
                }`}
              >
                {/* AI Header Tag */}
                {isAI && (
                  <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-slate-100">
                    <span className="text-[11px] font-bold text-blue-700 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Mentor AI ARVORA
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400">
                      {msg.learning_context?.subject || selectedSubject}
                    </span>
                  </div>
                )}

                {/* User Attachment Preview (If sent by user) */}
                {msg.attachment && (
                  <div className="mb-2.5">
                    {msg.attachment.type === "image" && (
                      <div className="rounded-xl overflow-hidden border border-white/20 max-w-xs shadow-sm bg-black/5">
                        <img
                          src={msg.attachment.url}
                          alt="Lampiran Soal"
                          className="w-full h-auto max-h-48 object-cover"
                        />
                        {msg.attachment.name && (
                          <div className="p-1.5 text-[10px] truncate bg-slate-900/60 text-white">
                            📷 {msg.attachment.name}
                          </div>
                        )}
                      </div>
                    )}

                    {msg.attachment.type === "link" && (
                      <a
                        href={msg.attachment.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`p-2 rounded-xl flex items-center gap-2 text-xs font-semibold underline break-all ${
                          isAI ? "bg-blue-50 text-blue-700 border border-blue-100" : "bg-white/10 text-white"
                        }`}
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        <span>{msg.attachment.url}</span>
                      </a>
                    )}
                  </div>
                )}

                {/* Formatted Content Body */}
                {isAI ? (
                  <FormattedAIMessage text={msg.text} />
                ) : (
                  <div className="whitespace-pre-line font-medium leading-relaxed">
                    {msg.text}
                  </div>
                )}

                {/* Timestamp + Status */}
                <div
                  className={`flex items-center justify-end gap-1 mt-2 text-[10px] select-none ${
                    isAI ? "text-slate-400" : "text-blue-100"
                  }`}
                >
                  <span>{msg.timestamp}</span>
                  {!isAI && <CheckCheck className="w-3.5 h-3.5 stroke-[2.5]" />}
                </div>
              </div>

              {/* User Avatar Placeholder for symmetry */}
              {!isAI && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center shrink-0 shadow-2xs mt-1 text-xs font-bold">
                  S
                </div>
              )}
            </div>
          );
        })}

        {/* Typing Loading Indicator */}
        {isTyping && (
          <div className="flex items-start gap-2.5 sm:gap-3 animate-in fade-in duration-300">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-2xs mt-1">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white rounded-2xl rounded-tl-xs px-4 py-3 shadow-2xs border border-slate-200/90 max-w-[85%] space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-blue-700">
                  Mentor AI sedang menganalisis materi...
                </span>
              </div>
              <div className="flex items-center gap-1.5 py-1">
                <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" />
                <span className="text-[11px] font-medium text-slate-500 ml-2">
                  Menyusun langkah & konsep {selectedSubject}
                </span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* ========================================================================= */}
      {/* 3. ATTACHMENT PREVIEW STRIP (IF USER SELECTED IMAGE / LINK) */}
      {/* ========================================================================= */}
      {(attachedImage || attachedLink) && (
        <div className="bg-white px-4 py-2 border-t border-slate-200 flex items-center gap-3 shrink-0 animate-in slide-in-from-bottom-2">
          {attachedImage && (
            <div className="relative flex items-center gap-2 p-1.5 pr-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-xs">
              <img
                src={attachedImage.url}
                alt="Preview"
                className="w-9 h-9 rounded-lg object-cover border border-blue-200"
              />
              <div className="max-w-[180px] sm:max-w-xs truncate">
                <span className="font-bold block truncate">{attachedImage.name}</span>
                <span className="text-[10px] text-blue-600">Foto soal siap dianalisis</span>
              </div>
              <button
                type="button"
                onClick={() => setAttachedImage(null)}
                className="p-1 rounded-lg hover:bg-blue-100 text-blue-600 ml-1 cursor-pointer"
                title="Batalkan Lampiran"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {attachedLink && (
            <div className="relative flex items-center gap-2 p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs max-w-sm">
              <Link2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="truncate font-semibold">{attachedLink}</span>
              <button
                type="button"
                onClick={() => setAttachedLink(null)}
                className="p-1 rounded-lg hover:bg-emerald-100 text-emerald-600 ml-1 cursor-pointer"
                title="Batalkan Link"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. MODERN STICKY COMPOSER */}
      {/* ========================================================================= */}
      <div className="bg-white p-3 sm:p-4 border-t border-slate-200 shrink-0 relative">
        {/* Attachment Options Popover */}
        {showAttachMenu && (
          <div className="absolute bottom-16 left-4 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-30 flex flex-col gap-1 w-64 animate-in fade-in zoom-in-95">
            <button
              type="button"
              onClick={() => {
                fileInputRef.current?.click();
                setShowAttachMenu(false);
              }}
              className="px-3 py-2.5 rounded-xl hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer text-left"
            >
              <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <ImageIcon className="w-4 h-4" />
              </div>
              <div>
                <span>Foto / Tangkapan Layar Soal</span>
                <p className="text-[10px] text-slate-400 font-normal">Kirim screenshot PR atau buku</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsLinkModalOpen(true);
                setShowAttachMenu(false);
              }}
              className="px-3 py-2.5 rounded-xl hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer text-left"
            >
              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Link2 className="w-4 h-4" />
              </div>
              <div>
                <span>Tautkan Link Materi</span>
                <p className="text-[10px] text-slate-400 font-normal">Artikel, video, atau modul</p>
              </div>
            </button>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2 sm:gap-3"
        >
          {/* Attachment Paperclip Button */}
          <button
            type="button"
            onClick={() => setShowAttachMenu(!showAttachMenu)}
            className={`p-2.5 rounded-xl transition-all cursor-pointer ${
              showAttachMenu || attachedImage || attachedLink
                ? "bg-blue-50 text-blue-700 border border-blue-200"
                : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
            }`}
            title="Lampirkan Gambar atau Link"
          >
            <Paperclip className="w-5 h-5" />
          </button>

          {/* Main Input Text Field */}
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isTyping}
              placeholder={`Tulis pertanyaanmu di sini... (contoh: 'Jelaskan rumus Pythagoras' atau lampirkan foto)`}
              className="w-full bg-slate-100 hover:bg-slate-150/70 focus:bg-white text-slate-900 placeholder-slate-400 text-xs sm:text-sm px-4 py-3 rounded-2xl border border-transparent focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 shadow-2xs transition-all"
            />
          </div>

          {/* Voice Input Button */}
          <button
            type="button"
            onClick={toggleVoiceInput}
            className={`p-2.5 rounded-xl transition-all cursor-pointer ${
              isListening
                ? "bg-rose-500 text-white animate-pulse shadow-md"
                : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
            }`}
            title={isListening ? "Sedang mendengarkan... Klik untuk berhenti" : "Bicara dengan suara"}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          {/* Send Button */}
          <button
            type="submit"
            disabled={isTyping || (!inputText.trim() && !attachedImage && !attachedLink)}
            className="w-11 h-11 rounded-2xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white flex items-center justify-center shadow-md transition-all cursor-pointer shrink-0 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
            title="Kirim Pertanyaan"
          >
            <Send className="w-4 h-4 ml-0.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
