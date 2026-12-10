"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import type { FormEvent } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  Bot,
  X,
  Send,
  Sparkles,
  RotateCcw,
  User,
  Loader2,
  BookOpen,
  Clock,
  AlertCircle,
} from "lucide-react";

import {
  sendChatMessage,
  clearChatSession,
} from "@/services/chat";

import type { ChatMessage } from "@/types/chat";

const suggestedQuestions = [
  "Tell me about Hrishi.",
  "Explain IncidentPilot AI.",
  "What is Project LOOP?",
  "What is his technical experience?",
  "What are his qualifications?",
];

const welcomeMessage: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hello! I'm Hrishi's AI portfolio assistant. Ask me about his projects, technical skills, education, certifications or professional experience.",
};

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState<
    ChatMessage[]
  >([welcomeMessage]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sessionRef = useRef<string | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);

  const requestRef =
    useRef<AbortController | null>(null);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      requestRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    bottomRef.current?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "nearest",
    });
  }, [messages, loading, isOpen, reducedMotion]);

  useEffect(() => {
    if (!isOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [isOpen]);

  function getSessionId() {
    if (!sessionRef.current) {
      sessionRef.current = crypto.randomUUID();
    }

    return sessionRef.current;
  }

  async function sendMessage(
    rawMessage: string
  ) {
    const message = rawMessage.trim();

    if (
      !message ||
      message.length > 1500 ||
      requestRef.current
    ) {
      return;
    }

    const sessionId = getSessionId();

    const controller = new AbortController();

    requestRef.current = controller;

    const timeout = window.setTimeout(() => {
      controller.abort();
    }, 120000);

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: message,
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await sendChatMessage(
        message,
        sessionId,
        controller.signal
      );

      if (requestRef.current !== controller) {
        return;
      }

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response.answer,
        sources: response.sources,
        latency: response.latency_ms,
        model: response.model,
      };

      setMessages((previous) => [
        ...previous,
        assistantMessage,
      ]);
    } catch {
      if (requestRef.current !== controller) {
        return;
      }

      setMessages((previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            "I'm temporarily unable to respond. Please try again, or explore Hrishi's projects and resume directly from the portfolio.",
          error: true,
        },
      ]);
    } finally {
      window.clearTimeout(timeout);

      if (requestRef.current === controller) {
        requestRef.current = null;
        setLoading(false);
      }
    }
  }

  async function resetConversation() {
    const previousSession = sessionRef.current;

    requestRef.current?.abort();
    requestRef.current = null;

    sessionRef.current = crypto.randomUUID();

    setMessages([welcomeMessage]);
    setInput("");
    setLoading(false);

    if (previousSession) {
      try {
        await clearChatSession(previousSession);
      } catch {
        // The new conversation remains independent.
      }
    }
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    void sendMessage(input);
  }

  function closeAssistant() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <>
      {/* Floating chatbot button */}

      <AnimatePresence>
        {!isOpen && (
          <motion.button
            ref={triggerRef}
            type="button"
            initial={
              reducedMotion
                ? false
                : { scale: 0, opacity: 0 }
            }
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open AI portfolio assistant"
            aria-expanded={isOpen}
            className="fixed bottom-5 right-5 z-[90] flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-2xl shadow-indigo-500/30 sm:bottom-7 sm:right-7"
          >
            <Bot size={30} />

            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#050509] bg-emerald-500">
              <Sparkles size={10} />
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat window */}

      <AnimatePresence>
        {isOpen && (
          <motion.aside
            aria-label="Hrishi AI assistant"
            initial={
              reducedMotion
                ? false
                : {
                    opacity: 0,
                    y: 30,
                    scale: 0.95,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 20,
              scale: 0.95,
            }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-2 bottom-2 z-[100] flex h-[calc(100dvh-1rem)] max-h-[760px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b14] shadow-2xl sm:inset-x-auto sm:bottom-7 sm:right-7 sm:h-[650px] sm:max-h-[85dvh] sm:w-[420px]"
          >
            {/* Header */}

            <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-gradient-to-r from-indigo-950 to-violet-950 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
                  <Bot size={24} />
                </div>

                <div className="min-w-0">
                  <h2 className="truncate font-bold text-white">
                    Hrishi AI
                  </h2>

                  <p className="mt-1 text-xs text-indigo-300">
                    RAG Portfolio Assistant
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  onClick={() =>
                    void resetConversation()
                  }
                  className="rounded-lg p-2.5 text-slate-300 hover:bg-white/10"
                >
                  <RotateCcw size={18} />
                </button>

                <button
                  type="button"
                  aria-label="Close assistant"
                  onClick={closeAssistant}
                  className="rounded-lg p-2.5 text-slate-300 hover:bg-white/10"
                >
                  <X size={21} />
                </button>
              </div>
            </header>

            {/* Messages */}

            <div
              role="log"
              aria-live="polite"
              className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-4"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start gap-2.5 ${
                    message.role === "user"
                      ? "flex-row-reverse"
                      : ""
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      message.role === "user"
                        ? "bg-indigo-600 text-white"
                        : "bg-violet-500/15 text-violet-300"
                    }`}
                  >
                    {message.role === "user" ? (
                      <User size={17} />
                    ) : (
                      <Bot size={18} />
                    )}
                  </div>

                  <div className="min-w-0 max-w-[85%]">
                    <div
                      className={`break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        message.role === "user"
                          ? "bg-indigo-600 text-white"
                          : "border border-white/10 bg-white/5 text-slate-200"
                      }`}
                    >
                      {message.error && (
                        <AlertCircle
                          size={18}
                          className="mb-2 text-yellow-400"
                        />
                      )}

                      {message.role === "user" ? (
                        <p className="whitespace-pre-wrap">
                          {message.content}
                        </p>
                      ) : (
                        <div className="chat-markdown">
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                              a: ({ children }) => (
                                <span>{children}</span>
                              ),
                              img: () => null,
                            }}
                          >
                            {message.content}
                          </ReactMarkdown>
                        </div>
                      )}
                    </div>

                    {/* Source citations */}

                    {message.sources &&
                      message.sources.length > 0 && (
                        <div className="mt-3 space-y-2">
                          <p className="flex items-center gap-1.5 text-xs text-indigo-300">
                            <BookOpen size={13} />
                            Knowledge Sources
                          </p>

                          {message.sources.map(
                            (source) => (
                              <div
                                key={source.id}
                                className="rounded-lg border border-indigo-500/15 bg-indigo-500/5 p-2.5 text-xs"
                              >
                                <p className="font-medium text-indigo-300">
                                  Source {source.id} ·{" "}
                                  {source.section}
                                </p>

                                <p className="mt-1 text-slate-400">
                                  Resume · Page{" "}
                                  {source.page_number}
                                </p>
                              </div>
                            )
                          )}
                        </div>
                      )}

                    {/* Performance information */}

                    {typeof message.latency ===
                      "number" && (
                      <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500">
                        <Clock size={11} />

                        {(
                          message.latency / 1000
                        ).toFixed(2)}
                        s response time
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Suggested questions */}

              {messages.length === 1 && (
                <div className="space-y-2">
                  <p className="font-mono text-xs text-slate-500">
                    SUGGESTED QUESTIONS
                  </p>

                  {suggestedQuestions.map(
                    (question) => (
                      <button
                        key={question}
                        type="button"
                        disabled={loading}
                        onClick={() =>
                          void sendMessage(question)
                        }
                        className="w-full rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-4 py-3 text-left text-xs text-indigo-300 transition hover:bg-indigo-500/15 disabled:opacity-50"
                      >
                        {question}
                      </button>
                    )
                  )}
                </div>
              )}

              {/* Loading indicator */}

              {loading && (
                <div
                  role="status"
                  className="flex items-center gap-3 rounded-xl bg-white/5 p-4 text-sm text-slate-400"
                >
                  <Loader2
                    size={18}
                    className="animate-spin text-indigo-400"
                  />

                  Retrieving knowledge...
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Message input */}

            <form
              onSubmit={handleSubmit}
              className="shrink-0 border-t border-white/10 bg-[#0d0d17] p-3"
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(event) =>
                    setInput(event.target.value)
                  }
                  placeholder="Ask about Hrishi..."
                  aria-label="Your question"
                  maxLength={1500}
                  className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white outline-none focus:border-indigo-500 sm:text-sm"
                />

                <button
                  type="submit"
                  disabled={
                    loading || !input.trim()
                  }
                  aria-label="Send message"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-40"
                >
                  {loading ? (
                    <Loader2
                      size={19}
                      className="animate-spin"
                    />
                  ) : (
                    <Send size={19} />
                  )}
                </button>
              </div>

              <p className="mt-3 text-center text-[10px] text-slate-500">
                AI-generated answers may contain
                mistakes. Avoid sharing sensitive
                information.
              </p>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}