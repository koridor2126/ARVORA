import React, { useState } from "react";
import {
  Bot,
  User,
  Sparkles,
  Link2,
  Image as ImageIcon,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Award,
  BookOpen,
  HelpCircle,
  Copy,
  Check,
  ArrowRight,
  Calculator,
  Layers,
  X,
  Clock,
  Trash2,
  Plus,
  MessageSquare,
  ChevronRight,
} from "lucide-react";
import { ChatAttachment, ChatEvaluationScore, ChatMessage, ChatSession } from "../../types";

// =========================================================================
// 1. EVALUATION SCORE CARD (For student practice/answer submissions)
// =========================================================================
interface EvaluationScoreCardProps {
  scoreText: string;
}

export const EvaluationScoreCard: React.FC<EvaluationScoreCardProps> = ({ scoreText }) => {
  // Extract score numbers if available
  const scoreMatch = scoreText.match(/(\d{1,3})\s*(?:\/|\s*dari\s*)\s*100/i) || scoreText.match(/skor\s*:\s*(\d{1,3})/i);
  const scoreNum = scoreMatch ? parseInt(scoreMatch[1], 10) : 85;

  const getScoreColor = (s: number) => {
    if (s >= 80) return "text-emerald-600 bg-emerald-50 border-emerald-200";
    if (s >= 65) return "text-blue-600 bg-blue-50 border-blue-200";
    return "text-amber-600 bg-amber-50 border-amber-200";
  };

  return (
    <div className="my-3 p-4 rounded-2xl bg-gradient-to-br from-white to-slate-50 border border-slate-200/90 shadow-sm">
      <div className="flex items-center justify-between gap-3 mb-3 pb-2.5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-600">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800">Evaluasi Pemahaman Jawaban</h4>
            <p className="text-[10px] text-slate-500">Analisis pengerjaan latihan mandiri siswa</p>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-xl text-xs font-black border ${getScoreColor(scoreNum)} flex items-center gap-1`}>
          <Sparkles className="w-3 h-3" />
          <span>{scoreNum} / 100</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-3 text-center">
        <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
          <span className="text-[10px] text-slate-500 font-semibold block">Ketepatan</span>
          <span className="text-xs font-bold text-slate-800">90%</span>
        </div>
        <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
          <span className="text-[10px] text-slate-500 font-semibold block">Konsep</span>
          <span className="text-xs font-bold text-slate-800">85%</span>
        </div>
        <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
          <span className="text-[10px] text-slate-500 font-semibold block">Langkah</span>
          <span className="text-xs font-bold text-slate-800">80%</span>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 2. PEDAGOGICAL STRUCTURED MESSAGE RENDERER
// =========================================================================
interface FormattedAIMessageProps {
  text: string;
  onCopy?: () => void;
}

export const FormattedAIMessage: React.FC<FormattedAIMessageProps> = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Check if text has evaluation score pattern
  const isEvaluation =
    text.includes("🎯 **Pemahaman") ||
    text.includes("Skor: ") ||
    text.includes("Rincian Evaluasi");

  // Parse lines into structured sections
  const lines = text.split("\n");

  const renderFormattedLine = (line: string, index: number) => {
    const trimmed = line.trim();

    if (!trimmed) {
      return <div key={index} className="h-2" />;
    }

    // 1. Heading 3 / Section Marker (e.g. ### 🧩 Yang Diketahui)
    if (trimmed.startsWith("### ")) {
      const headingText = trimmed.replace("### ", "").trim();
      const isKnown = headingText.includes("Diketahui") || headingText.includes("Konsep") || headingText.includes("Bahan");
      const isSteps = headingText.includes("Langkah") || headingText.includes("Uraian") || headingText.includes("Reaksi") || headingText.includes("Rumus");
      const isAnswer = headingText.includes("Jawaban") || headingText.includes("Hasil") || headingText.includes("Petunjuk");
      const isWhy = headingText.includes("Kenapa") || headingText.includes("Penjelasan") || headingText.includes("Poin") || headingText.includes("Tips");

      let badgeBg = "bg-blue-50 text-blue-700 border-blue-200";
      let icon = <BookOpen className="w-3.5 h-3.5 shrink-0" />;

      if (isKnown) {
        badgeBg = "bg-indigo-50 text-indigo-700 border-indigo-200";
        icon = <Layers className="w-3.5 h-3.5 shrink-0" />;
      } else if (isSteps) {
        badgeBg = "bg-amber-50 text-amber-700 border-amber-200";
        icon = <Calculator className="w-3.5 h-3.5 shrink-0" />;
      } else if (isAnswer) {
        badgeBg = "bg-emerald-50 text-emerald-700 border-emerald-200";
        icon = <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />;
      } else if (isWhy) {
        badgeBg = "bg-sky-50 text-sky-700 border-sky-200";
        icon = <Lightbulb className="w-3.5 h-3.5 shrink-0" />;
      }

      return (
        <div key={index} className="mt-3.5 mb-1.5 flex items-center gap-2">
          <div className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${badgeBg} flex items-center gap-1.5 shadow-2xs`}>
            {icon}
            <span>{headingText}</span>
          </div>
        </div>
      );
    }

    // 2. Math Formula block (e.g. $$...$$)
    if (trimmed.startsWith("$$") && trimmed.endsWith("$$")) {
      const formula = trimmed.replace(/\$\$/g, "").replace(/\\mathbf\{/g, "").replace(/\}/g, "").replace(/\\text\{/g, "").replace(/\\xrightarrow\{[^}]*\}/g, "➔");
      return (
        <div key={index} className="my-2.5 p-3 rounded-xl bg-slate-900 text-emerald-400 font-mono text-xs sm:text-sm font-semibold border border-slate-800 shadow-inner flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-slate-400 font-sans uppercase font-bold tracking-wider bg-slate-800 px-2 py-0.5 rounded">RUMUS</span>
            <span className="tracking-wide">{formula}</span>
          </div>
        </div>
      );
    }

    // 3. Bullet points (• or *)
    if (trimmed.startsWith("• ") || trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
      const content = trimmed.substring(2);
      return (
        <div key={index} className="flex items-start gap-2 my-1 pl-1 text-slate-700 text-xs sm:text-[13px] leading-relaxed">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
          <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(content) }} />
        </div>
      );
    }

    // 4. Numbered list (1. 2. 3.)
    const numberMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
    if (numberMatch) {
      const num = numberMatch[1];
      const content = numberMatch[2];
      return (
        <div key={index} className="flex items-start gap-2.5 my-1.5 p-2 rounded-xl bg-slate-50/70 border border-slate-100 text-slate-700 text-xs sm:text-[13px] leading-relaxed">
          <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[11px] font-black flex items-center justify-center shrink-0 shadow-2xs mt-0.5">
            {num}
          </span>
          <span className="flex-1 pt-0.5" dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(content) }} />
        </div>
      );
    }

    // 5. Standard paragraph with inline formatting
    return (
      <p
        key={index}
        className="my-1 text-slate-700 text-xs sm:text-[13px] leading-relaxed"
        dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(trimmed) }}
      />
    );
  };

  return (
    <div className="relative group">
      {/* Optional copy button */}
      <button
        onClick={handleCopy}
        className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-700 transition-all text-xs flex items-center gap-1 shadow-2xs cursor-pointer"
        title="Salin Penjelasan"
      >
        {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
      </button>

      {/* Main Formatted Content */}
      <div className="space-y-0.5">
        {lines.map((line, idx) => renderFormattedLine(line, idx))}
      </div>
    </div>
  );
};

// Helper for bold and simple markdown rendering
function formatInlineMarkdown(text: string): string {
  let res = text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em class="italic text-slate-800">$1</em>')
    .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-slate-100 text-blue-700 font-mono text-[11px]">$1</code>')
    .replace(/\$([^$]+)\$/g, '<span class="font-mono font-semibold text-blue-700">$1</span>');
  return res;
}

// =========================================================================
// 3. CHAT SESSIONS HISTORY DRAWER
// =========================================================================
interface ChatHistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: ChatSession[];
  currentSessionId: string;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
}

export const ChatHistoryDrawer: React.FC<ChatHistoryDrawerProps> = ({
  isOpen,
  onClose,
  sessions,
  currentSessionId,
  onSelectSession,
  onNewChat,
  onDeleteSession,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-start bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-xs sm:max-w-sm h-full bg-white shadow-2xl flex flex-col border-r border-slate-200 animate-in slide-in-from-left duration-200">
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Riwayat Percakapan</h3>
              <p className="text-[11px] text-slate-500">Mentor AI Siswa</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Action: New Chat */}
        <div className="p-3 border-b border-slate-100">
          <button
            onClick={() => {
              onNewChat();
              onClose();
            }}
            className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Mulai Obrolan Baru</span>
          </button>
        </div>

        {/* Session List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {sessions.length === 0 ? (
            <div className="text-center py-12 px-4 text-slate-400">
              <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-xs font-semibold">Belum ada riwayat obrolan tersimpan.</p>
              <p className="text-[10px] mt-1">Mulai tanyakan soal atau konsep untuk menyimpannya.</p>
            </div>
          ) : (
            sessions.map((sess) => {
              const isCurrent = sess.id === currentSessionId;
              return (
                <div
                  key={sess.id}
                  onClick={() => {
                    onSelectSession(sess.id);
                    onClose();
                  }}
                  className={`group relative p-3 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-2 ${
                    isCurrent
                      ? "bg-blue-50/70 border-blue-200 text-blue-900"
                      : "bg-white hover:bg-slate-50 border-slate-150 text-slate-800"
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200/80 text-blue-600 shrink-0">
                        {sess.subject}
                      </span>
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" />
                        {sess.updatedAt}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold truncate group-hover:text-blue-600 transition-colors">
                      {sess.title || "Percakapan Belajar"}
                    </h4>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">
                      {sess.lastMessage || "Membahas materi pelajaran..."}
                    </p>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteSession(sess.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all cursor-pointer"
                    title="Hapus percakapan ini"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 4. LINK ATTACHMENT MODAL
// =========================================================================
interface LinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (url: string) => void;
}

export const LinkAttachmentModal: React.FC<LinkModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [url, setUrl] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    onSubmit(url.trim());
    setUrl("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white rounded-3xl p-5 shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Link2 className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Tautkan Link Materi Belajar</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">
              URL Website / Video Pembelajaran / Referensi
            </label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://id.wikipedia.org/... atau link materi lainnya"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
              autoFocus
              required
            />
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            💡 Mentor AI akan menganalisis intisari materi dari link yang kamu berikan dan menjelaskannya dengan bahasa yang ramah siswa.
          </p>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm cursor-pointer"
            >
              Lampirkan Link
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
