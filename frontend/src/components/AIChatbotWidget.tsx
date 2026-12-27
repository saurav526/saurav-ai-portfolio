import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Bot,
  MessageSquareCode,
  RotateCcw,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { PortfolioData } from '../types/portfolio';
import { generateLocalAssistantAnswer } from '../services/api';

interface AIChatbotWidgetProps {
  portfolio: PortfolioData;
  isOpen: boolean;
  onToggle: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mode?: string;
  sources?: string[];
}

const INITIAL_SUGGESTIONS = [
  "Tell me about Saurav's flagship AI projects",
  'Explain the Clinical Risk & Patient Outcome Intelligence System',
  "What are Saurav's Generative AI and Agentic AI skills?",
  "Tell me about Saurav's Data Science Internship",
  'How can I contact Saurav?',
];

export const AIChatbotWidget: React.FC<AIChatbotWidgetProps> = ({
  portfolio,
  isOpen,
  onToggle,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Ask about **${portfolio.profile.name}**'s projects, skills, EduSkills internship, degree, or contact details.`,
      mode: 'verified_knowledge_engine',
      sources: ['Verified Resume', 'Portfolio Database'],
    },
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming, isOpen]);

  const sendMessage = async (questionText?: string) => {
    const query = (questionText ?? input).trim();
    if (!query || isStreaming) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query,
    };

    const assistantMsgId = `assistant-${Date.now() + 1}`;
    setMessages((prev) => [
      ...prev,
      userMsg,
      {
        id: assistantMsgId,
        role: 'assistant',
        content: '',
        mode: 'streaming',
      },
    ]);
    setInput('');
    setIsStreaming(true);

    const historyPayload = messages.slice(-6).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    try {
      const resp = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          session_id: 'visitor-web-session',
          history: historyPayload,
        }),
      });

      if (resp.ok && resp.body) {
        const reader = resp.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = '';
        let buffer = '';

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (!line.startsWith('data:')) continue;
            const rawJson = line.replace(/^data:\s*/, '').trim();
            if (!rawJson) continue;
            try {
              const event = JSON.parse(rawJson);
              if (event.type === 'token') {
                accumulated += event.content;
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantMsgId ? { ...m, content: accumulated } : m
                  )
                );
              } else if (event.type === 'done') {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantMsgId
                      ? {
                          ...m,
                          mode: event.mode,
                          sources: event.sources,
                        }
                      : m
                  )
                );
                if (
                  Array.isArray(event.suggested_followups) &&
                  event.suggested_followups.length > 0
                ) {
                  setSuggestions(event.suggested_followups);
                }
              }
            } catch {
              // ignore malformed SSE chunk
            }
          }
        }
        setIsStreaming(false);
        return;
      }
    } catch {
      // Fallback to local verified RAG with simulated streaming
    }

    const fallback = generateLocalAssistantAnswer(query, portfolio);
    const words = fallback.reply.split(' ');
    let currentText = '';

    for (let i = 0; i < words.length; i += 3) {
      currentText +=
        (i === 0 ? '' : ' ') + words.slice(i, i + 3).join(' ');
      const snapshot = currentText;
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId
            ? {
                ...m,
                content: snapshot,
                mode: fallback.mode,
                sources: fallback.sources,
              }
            : m
        )
      );
      await new Promise((r) => setTimeout(r, 18));
    }

    setSuggestions(fallback.suggested_followups);
    setIsStreaming(false);
  };

  const resetChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        role: 'assistant',
        content: `Conversation cleared. Ask me anything about **${portfolio.profile.name}'s** AI systems, technical skills, education, or internship!`,
        mode: 'verified_knowledge_engine',
        sources: ['Verified Resume'],
      },
    ]);
    setSuggestions(INITIAL_SUGGESTIONS);
  };

  const renderFormattedText = (text: string, isUser: boolean) => {
    return text.split('\n').map((line, i) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={i} className={line.trim() === '' ? 'h-2' : 'leading-relaxed'}>
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong
                  key={j}
                  className="font-semibold text-white"
                >
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return <span key={j}>{part}</span>;
          })}
        </p>
      );
    });
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <motion.button
        type="button"
        onClick={onToggle}
        whileHover={prefersReduced ? undefined : { scale: 1.04 }}
        whileTap={prefersReduced ? undefined : { scale: 0.96 }}
        aria-label="Toggle Saurav AI Assistant"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2.5 px-3.5 sm:px-4 min-h-[46px] sm:min-h-[48px] rounded-2xl bg-gradient-to-r from-orange-600 via-red-600 to-red-500 text-white font-semibold text-xs shadow-[0_12px_35px_rgba(239,68,68,0.38)] border border-white/30"
      >
        <div className="relative">
          <Bot className="w-5 h-5 text-white" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-white animate-ping" />
        </div>
        <span className="hidden sm:inline">Ask Saurav AI</span>
      </motion.button>

      {/* Assistant Modal Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={
              prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.96 }
            }
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'bottom right' }}
            className="fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[430px] max-h-[78vh] flex flex-col rounded-2xl border border-orange-400/40 bg-[#120a09]/98 backdrop-blur-2xl shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-white/[0.1] bg-gradient-to-r from-[#1e0d0b] via-[#150b0a] to-[#1a0b0d] flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-orange-500/16 border border-orange-400/40 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5 text-orange-300" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-display font-bold text-white flex items-center gap-1.5">
                    <span>Saurav AI</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-red-500/15 text-red-200 border border-red-400/35">
                      RAG Grounded
                    </span>
                  </div>
                  <div className="text-[11px] text-stone-300 truncate">
                    Verified Portfolio Knowledge Assistant
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={resetChat}
                  title="Reset Conversation"
                  aria-label="Reset Conversation"
                  className="p-2 rounded-lg text-stone-300 hover:text-white hover:bg-white/10 transition"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onToggle}
                  title="Close Assistant"
                  aria-label="Close Assistant"
                  className="p-2 rounded-lg text-stone-300 hover:text-white hover:bg-white/10 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Container */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-3.5 max-h-[46vh]"
            >
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-2.5 ${
                      isUser ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {!isUser && (
                      <div className="w-7 h-7 rounded-lg bg-orange-500/16 border border-orange-400/35 flex items-center justify-center shrink-0 mt-0.5">
                        <Sparkles className="w-3.5 h-3.5 text-red-300" />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs ${
                        isUser
                          ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white font-medium'
                          : 'bg-[#1a100e] border border-white/[0.1] text-stone-100'
                      }`}
                    >
                      {msg.content ? (
                        renderFormattedText(msg.content, isUser)
                      ) : (
                        <div className="flex items-center gap-1.5 py-1 text-orange-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce" />
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-bounce [animation-delay:150ms]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-bounce [animation-delay:300ms]" />
                          <span className="ml-1 font-mono text-[10px]">
                            Synthesizing verified portfolio data...
                          </span>
                        </div>
                      )}

                      {!isUser && msg.sources && msg.sources.length > 0 && (
                        <div className="mt-2 pt-2 border-t border-white/[0.1] flex flex-wrap items-center gap-1">
                          <span className="text-[10px] font-mono text-stone-300">
                            Sources:
                          </span>
                          {msg.sources.map((src, idx) => (
                            <span
                              key={idx}
                              className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-red-500/12 text-red-200 border border-red-400/25"
                            >
                              {src}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {isUser && (
                      <div className="w-7 h-7 rounded-lg bg-white/10 border border-white/25 flex items-center justify-center shrink-0 mt-0.5">
                        <User className="w-3.5 h-3.5 text-white" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Suggested Follow-up Chips */}
            <div className="px-4 py-2 border-t border-white/[0.08] bg-[#0e0807]">
              <div className="text-[10px] font-mono text-stone-300 mb-1.5 flex items-center gap-1">
                <MessageSquareCode className="w-3 h-3 text-orange-400" />
                <span>SUGGESTED QUERIES:</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pb-0.5">
                {suggestions.slice(0, 3).map((sug, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={isStreaming}
                    onClick={() => sendMessage(sug)}
                    className="text-left text-[11px] px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-orange-500/15 border border-white/12 hover:border-orange-400/45 text-stone-200 hover:text-white transition"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 border-t border-white/[0.1] bg-[#0e0807] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Saurav's projects, skills, RAG, MCP..."
                className="flex-1 min-w-0 min-h-[40px] bg-white/[0.05] border border-white/15 focus:border-orange-400/70 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-stone-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isStreaming}
                aria-label="Send message"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-600 to-red-600 hover:brightness-110 disabled:opacity-40 text-white transition shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
