import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, X, Sparkles } from "lucide-react";
import { useUI } from "../../contexts/UIContext";
import { useToast } from "../../contexts/ToastContext";
import { cn } from "../../utils/cn";
import {
  streamChat,
  getLocalFallback,
  isAIConfigured,
  buildSystemPrompt,
  getAIConfig,
  type AIChatMessage,
} from "../../services/ai";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const quickActions = [
  "What projects do you have?",
  "What skills do you have?",
  "Show me your experience",
  "How do I contact you?",
  "What's your tech stack?",
  "Tell me about blockchain work",
];

const greeting =
  "Hi! I'm your AI assistant. I can answer questions about my portfolio, skills, projects, experience, and how to contact me. What would you like to know?";

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={i}
          className="rounded bg-base-raised px-1 py-0.5 font-mono text-[0.85em] text-signal-amber"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function AIAssistant() {
  const { isAIAssistantOpen, toggleAIAssistant } = useUI();
  const { addToast } = useToast();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: greeting,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const configured = isAIConfigured();

  useEffect(() => {
    messagesEndRef.current?.scrollTo({
      top: messagesEndRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const sendMessage = async (raw: string) => {
    const text = raw.trim();
    if (!text || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    const assistantId = (Date.now() + 1).toString();

    setMessages((prev) => [...prev, userMessage]);
    setMessages((prev) => [
      ...prev,
      { id: assistantId, role: "assistant", content: "", timestamp: new Date() },
    ]);
    setInput("");
    setIsTyping(true);

    const appendToken = (token: string) => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId ? { ...m, content: m.content + token } : m
        )
      );
    };

    try {
      let final = "";
      if (configured) {
        const history: AIChatMessage[] = [
          { role: "system", content: buildSystemPrompt() },
          ...messages
            .concat(userMessage)
            .map((m) => ({ role: m.role, content: m.content })),
        ];
        abortRef.current?.abort();
        abortRef.current = new AbortController();
        final = await streamChat(history, appendToken, abortRef.current.signal);
      } else {
        await new Promise((r) => setTimeout(r, 600));
        final = getLocalFallback(text);
        appendToken(final);
      }

      setMessages((prev) =>
        prev.map((m) => (m.id === assistantId ? { ...m, content: final || m.content } : m))
      );
      if (configured) {
        addToast({ message: "Response ready", type: "info", duration: 1500 });
      }
    } catch (err) {
      const isAbort = err instanceof Error && err.name === "AbortError";
      const errorText = isAbort
        ? ""
        : err instanceof Error
          ? err.message
          : "Sorry, something went wrong. Please try again.";
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId ? { ...m, content: errorText } : m
        )
      );
      if (errorText) {
        addToast({
          message: "AI request failed",
          type: "error",
          duration: 4000,
        });
      }
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickAction = (action: string) => sendMessage(action);

  return (
    <AnimatePresence>
      {isAIAssistantOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "tween", duration: 0.3 }}
          className="fixed inset-y-0 right-0 z-[100] flex w-full max-w-md flex-col border-l border-base-border bg-base-surface/95 shadow-2xl backdrop-blur-xl"
        >
          <div className="border-b border-base-border p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-base-border bg-gradient-to-br from-signal-indigo/20 to-emerald/20">
                  <Bot size={18} className="text-signal-indigo" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-ink">
                    AI Assistant
                  </h3>
                  <p className="flex items-center gap-1.5 font-mono text-xs text-ink-faint">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        configured ? "bg-emerald" : "bg-signal-amber"
                      )}
                    />
                    {configured
                      ? getAIConfig().model
                      : "Demo mode — add an API key"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={toggleAIAssistant}
                aria-label="Close AI assistant"
                className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-base-raised hover:text-ink"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div
            ref={messagesEndRef}
            className="flex-1 overflow-y-auto p-4"
          >
            <div className="space-y-4">
              {messages.map((msg) =>
                msg.role === "assistant" && msg.content === "" ? null : (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex gap-3",
                      msg.role === "user" && "justify-end"
                    )}
                  >
                    {msg.role === "assistant" && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-base-border bg-gradient-to-br from-signal-indigo/20 to-emerald/20">
                        <Bot size={14} className="text-signal-indigo" />
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-[80%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm",
                        msg.role === "user"
                          ? "bg-gradient-amber text-[#151008]"
                          : "border border-base-border bg-base-raised/60 text-ink"
                      )}
                    >
                      {renderInline(msg.content)}
                    </div>
                    {msg.role === "user" && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-base-border bg-signal-amber/20">
                        <User size={14} className="text-signal-amber" />
                      </div>
                    )}
                  </div>
                )
              )}

              {isTyping && (
                <div className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-base-border bg-gradient-to-br from-signal-indigo/20 to-emerald/20">
                    <Bot size={14} className="text-signal-indigo" />
                  </div>
                  <div className="rounded-2xl border border-base-border bg-base-raised/60 px-4 py-3">
                    <div className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-muted"></span>
                      <span
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-muted"
                        style={{ animationDelay: "0.2s" }}
                      ></span>
                      <span
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-muted"
                        style={{ animationDelay: "0.4s" }}
                      ></span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {messages.length === 1 && !isTyping && (
            <div className="border-t border-base-border p-4">
              <p className="mb-2 font-mono text-xs text-ink-faint">
                Quick questions:
              </p>
              <div className="flex flex-wrap gap-2">
                {quickActions.map((action) => (
                  <button
                    key={action}
                    onClick={() => handleQuickAction(action)}
                    className="rounded-lg border border-base-border bg-base-raised/60 px-3 py-1.5 text-xs text-ink-muted transition-all duration-200 hover:border-signal-amber/30 hover:bg-signal-amber/5 hover:text-signal-amber"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!configured && (
            <div className="flex items-center gap-2 border-t border-base-border bg-signal-amber/5 px-4 py-2.5">
              <Sparkles size={14} className="shrink-0 text-signal-amber" />
              <p className="font-mono text-xs text-ink-muted">
                No API key found — using local demo answers. Set
                VITE_OPENAI_API_KEY in a .env file for real AI responses.
              </p>
            </div>
          )}

          <div className="border-t border-base-border p-4">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") sendMessage(input);
                }}
                placeholder="Ask about the portfolio..."
                className="flex-1 rounded-lg border border-base-border bg-base-raised/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-signal-amber/20"
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="rounded-lg bg-signal-amber p-2 text-[#151008] transition-all duration-200 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function AIAssistantButton() {
  const { toggleAIAssistant } = useUI();
  return (
    <motion.button
      whileHover={{ scale: 1.05, rotate: 2 }}
      whileTap={{ scale: 0.97 }}
      onClick={toggleAIAssistant}
      className="fixed bottom-24 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-base-border bg-gradient-to-br from-signal-indigo to-purple-600 text-white shadow-lg shadow-signal-indigo/25 transition-all duration-300 hover:shadow-signal-indigo/40"
      aria-label="Open AI Assistant"
    >
      <Bot size={20} />
    </motion.button>
  );
}
