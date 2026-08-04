"use client";

import { useState, useRef, useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Send, Loader2, Bot, User, MessageSquare } from "lucide-react";
import type { ChatMessage } from "@/lib/types";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface PRDChatPanelProps {
  messages: ChatMessage[];
  onChat: (message: string) => void;
  isStreaming: boolean;
  /** "right" (default) → border-l; "left" → border-r */
  side?: "left" | "right";
}

const CONVERSATION_STARTERS = [
  "Kenapa pakai tech stack ini?",
  "Jelaskan arsitektur sistemnya",
  "Apa yang kurang dari PRD ini?",
  "Bagaimana user flow untuk login?",
];

export function PRDChatPanel({
  messages,
  onChat,
  isStreaming,
  side = "right",
}: PRDChatPanelProps) {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming]);

  const handleSend = () => {
    if (!input.trim() || isStreaming) return;
    onChat(input.trim());
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  const applyStarter = (starter: string) => {
    setInput(starter);
    textareaRef.current?.focus();
  };

  const borderClass =
    side === "left"
      ? "border-r border-border-subtle"
      : "border-l border-border-subtle";

  return (
    <aside
      className={`w-80 shrink-0 ${borderClass} bg-surface-container-high flex flex-col overflow-hidden h-full`}
    >
      {/* Header */}
      <div className="sticky top-0 bg-surface-container-high border-b border-border-subtle px-5 py-4 z-10 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <MessageSquare className="w-3.5 h-3.5 text-primary" />
          </div>
          <h3 className="text-sm font-bold text-on-surface">Diskusi PRD</h3>
        </div>
        <p className="text-xs text-text-secondary mt-1">
          Tanya atau instruksikan perubahan pada PRD
        </p>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4 py-8">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-primary/50" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold text-on-surface">Belum ada diskusi</p>
              <p className="text-xs text-text-secondary leading-relaxed">
                Tanya tentang PRD atau instruksikan perubahan
              </p>
            </div>

            {/* Conversation Starters */}
            <div className="w-full mt-1 space-y-1.5">
              <p className="text-[10px] text-text-secondary/60 text-left">Coba tanyakan:</p>
              {CONVERSATION_STARTERS.map((s, i) => (
                <button
                  key={i}
                  onClick={() => applyStarter(s)}
                  className="w-full text-left text-xs text-text-secondary bg-surface-container hover:bg-surface-container-high border border-border-subtle hover:border-primary/30 rounded-lg px-3 py-2 transition-all cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <div key={msg.id} className="space-y-2">
                <div
                  className={`flex gap-2 animate-fade-in-up ${
                    msg.role === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      msg.role === "user"
                        ? "bg-primary/20 border border-primary/30"
                        : "bg-surface-container border border-border-subtle"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <User className="w-3 h-3 text-primary" />
                    ) : (
                      <Bot className="w-3 h-3 text-text-secondary" />
                    )}
                  </div>

                  {/* Bubble */}
                  <div
                    className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "bg-primary/15 border border-primary/25 text-on-surface"
                        : "bg-surface-container border border-border-subtle text-text-secondary"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <div className="prose prose-xs max-w-none [&>*]:text-xs [&>*]:text-text-secondary [&_strong]:text-on-surface">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {msg.content}
                        </ReactMarkdown>
                        {isStreaming && msg.id.startsWith("stream-") && (
                          <span className="inline-block w-1 h-3 bg-primary/60 animate-pulse ml-0.5 align-middle" />
                        )}
                      </div>
                    ) : (
                      msg.content
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isStreaming && messages[messages.length - 1]?.role === "user" && (
              <div className="flex gap-2 animate-fade-in-up">
                <div className="w-6 h-6 rounded-full bg-surface-container border border-border-subtle flex items-center justify-center shrink-0">
                  <Bot className="w-3 h-3 text-text-secondary" />
                </div>
                <div className="bg-surface-container border border-border-subtle rounded-xl px-3 py-2.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-text-secondary/50 animate-typing-dot" />
                  <span className="w-1.5 h-1.5 rounded-full bg-text-secondary/50 animate-typing-dot" />
                  <span className="w-1.5 h-1.5 rounded-full bg-text-secondary/50 animate-typing-dot" />
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border-subtle shrink-0 space-y-2">
        {messages.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {CONVERSATION_STARTERS.slice(0, 2).map((s, i) => (
              <button
                key={i}
                onClick={() => applyStarter(s)}
                className="text-[10px] text-text-secondary/70 bg-surface-container hover:bg-surface-container-high border border-border-subtle rounded-md px-2 py-1 transition-all cursor-pointer"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="flex gap-2 items-end">
          <Textarea
            ref={textareaRef}
            id="revision-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tanya atau instruksikan perubahan... (Ctrl+Enter)"
            className="min-h-[60px] max-h-[120px] resize-none text-xs bg-surface-container border-border-subtle focus:border-primary/40 placeholder:text-text-secondary/50 rounded-xl"
            disabled={isStreaming}
          />
          <Button
            id="send-revision-btn"
            size="sm"
            onClick={handleSend}
            disabled={!input.trim() || isStreaming}
            className="w-8 h-8 p-0 shrink-0 bg-primary hover:bg-primary/90 disabled:opacity-30 rounded-lg cursor-pointer"
          >
            {isStreaming ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
          </Button>
        </div>
        <p className="text-[10px] text-text-secondary/40 text-right">Ctrl+Enter untuk kirim</p>
      </div>
    </aside>
  );
}
