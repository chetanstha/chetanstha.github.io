"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  XMarkIcon,
  PaperAirplaneIcon,
  ArrowPathIcon,
  GlobeAltIcon,
  StopIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import { SparkleIcon } from "../ui/icons";
import Markdown from "./Markdown";
import { offlineAnswer } from "./offline";
import { profile } from "../../data/profile";
import { callGemini, readGeminiStream } from "../../data/assistant";

// Backends, in order of preference:
//  1. NEXT_PUBLIC_CHAT_API_URL: the Cloudflare Worker (key stays secret)
//  2. NEXT_PUBLIC_GEMINI_API_KEY: call Gemini straight from the browser (key is public!)
//  3. neither: offline answers from the resume data
const API_URL = (process.env.NEXT_PUBLIC_CHAT_API_URL || "").replace(/\/$/, "");
const DIRECT_KEY = API_URL ? "" : process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
const DIRECT_MODEL = process.env.NEXT_PUBLIC_GEMINI_MODEL || undefined;
const HAS_AI = Boolean(API_URL || DIRECT_KEY);
const STORAGE_KEY = "chat-history-v1";
const MAX_HISTORY = 12;

const SUGGESTIONS = [
  "What does Chetan work on at the University of Wyoming?",
  "Summarize his Generative AI experience",
  "What has he published?",
  "Is he open to opportunities?",
];

const greeting = {
  role: "assistant",
  content: `Hi! 👋 I'm ${profile.shortName}'s AI assistant. Ask me anything about his experience, projects, research or skills. I answer from his resume and can search the web for public info.`,
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([greeting]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState(HAS_AI ? "ai" : "offline");
  const abortRef = useRef(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  // restore / persist history for this tab
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null");
      if (Array.isArray(saved) && saved.length) setMessages(saved);
    } catch {}
  }, []);
  useEffect(() => {
    if (busy) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {}
  }, [messages, busy]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150);
  }, [open]);

  const updateLast = (fn) =>
    setMessages((m) => {
      const copy = m.slice();
      copy[copy.length - 1] = fn(copy[copy.length - 1]);
      return copy;
    });

  const send = useCallback(
    async (text) => {
      const q = (text ?? input).trim();
      if (!q || busy) return;
      setInput("");
      const history = [...messages, { role: "user", content: q }];
      setMessages([...history, { role: "assistant", content: "", pending: true }]);
      setBusy(true);

      if (!HAS_AI) {
        await new Promise((r) => setTimeout(r, 350));
        updateLast(() => ({ role: "assistant", content: offlineAnswer(q), offline: true }));
        setBusy(false);
        return;
      }

      const controller = new AbortController();
      abortRef.current = controller;
      try {
        const payload = history
          .filter((m) => m !== greeting && m.content && !m.error)
          .slice(-MAX_HISTORY)
          .map(({ role, content }) => ({ role, content: content.slice(0, 2000) }));
        // the API expects the conversation to start with the user
        while (payload.length && payload[0].role !== "user") payload.shift();

        const apply = (data) => {
          if (data.type === "meta") updateLast((m) => ({ ...m, webSearch: data.webSearch }));
          else if (data.type === "text") updateLast((m) => ({ ...m, content: m.content + data.text }));
          else if (data.type === "sources")
            updateLast((m) => ({ ...m, sources: data.sources, queries: data.queries, searchEntryPoint: data.searchEntryPoint }));
          else if (data.type === "error")
            updateLast((m) => ({ ...m, content: m.content || data.message, error: !m.content }));
        };

        if (DIRECT_KEY) {
          // direct mode: browser -> Gemini
          const { res, webSearch } = await callGemini({
            apiKey: DIRECT_KEY,
            model: DIRECT_MODEL,
            messages: payload,
            signal: controller.signal,
          });
          if (!res.ok || !res.body) {
            throw Object.assign(new Error(res.status === 429 ? "The AI is busy right now. Please try again shortly." : `HTTP ${res.status}`), {
              status: res.status === 429 ? 429 : 502,
            });
          }
          setMode("ai");
          apply({ type: "meta", webSearch });
          await readGeminiStream(res.body, apply);
        } else {
          // Worker mode: browser -> Cloudflare Worker -> Gemini
          const res = await fetch(`${API_URL}/chat`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages: payload }),
            signal: controller.signal,
          });
          if (!res.ok || !res.body) {
            const err = await res.json().catch(() => ({}));
            throw Object.assign(new Error(err.error || `HTTP ${res.status}`), { status: res.status });
          }
          setMode("ai");

          const reader = res.body.getReader();
          const dec = new TextDecoder();
          let buf = "";
          for (;;) {
            const { value, done } = await reader.read();
            if (done) break;
            buf += dec.decode(value, { stream: true });
            let idx;
            while ((idx = buf.indexOf("\n\n")) >= 0) {
              const evt = buf.slice(0, idx);
              buf = buf.slice(idx + 2);
              const line = evt.split("\n").find((l) => l.startsWith("data:"));
              if (!line) continue;
              try {
                apply(JSON.parse(line.slice(5)));
              } catch {}
            }
          }
        }
        updateLast((m) => ({ ...m, pending: false, content: m.content || "Sorry, I didn't get a response. Please try again." }));
      } catch (err) {
        if (err.name === "AbortError") {
          updateLast((m) => ({ ...m, pending: false, content: m.content || "_Stopped._" }));
        } else if (err.status && err.status !== 502) {
          // a real answer from the backend (rate limit, validation): show it
          updateLast(() => ({ role: "assistant", content: err.message, error: true }));
        } else {
          // network failure or AI unavailable: answer from the resume instead
          setMode("offline");
          updateLast(() => ({ role: "assistant", content: offlineAnswer(q), offline: true }));
        }
      } finally {
        abortRef.current = null;
        setBusy(false);
      }
    },
    [input, busy, messages]
  );

  // open from other components (hero button, project "Ask AI", command palette)
  useEffect(() => {
    const onOpen = (e) => {
      setOpen(true);
      if (e.detail?.prompt) setTimeout(() => send(e.detail.prompt), 200);
    };
    window.addEventListener("open-chat", onOpen);
    return () => window.removeEventListener("open-chat", onOpen);
  }, [send]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const reset = () => {
    abortRef.current?.abort();
    setMessages([greeting]);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  const showSuggestions = messages.length <= 1 && !busy;

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-600 to-secondary-500 py-3 pl-4 pr-5 font-semibold text-white shadow-2xl shadow-primary-500/40"
            aria-label="Open AI chat"
          >
            <span className="relative">
              <SparkleIcon className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 animate-ping rounded-full bg-white/80" />
            </span>
            <span className="text-sm">Ask AI</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            role="dialog"
            aria-label="AI assistant chat"
            className="fixed inset-x-3 bottom-3 z-50 flex h-[min(640px,calc(100dvh-1.5rem))] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white/95 shadow-2xl backdrop-blur-2xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[400px] dark:border-white/10 dark:bg-ink-900/95"
          >
            {/* header */}
            <div className="flex items-center gap-3 border-b border-slate-200 bg-gradient-to-r from-primary-600/10 to-secondary-500/10 px-4 py-3 dark:border-white/10">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-primary-600 to-secondary-500 text-white">
                <SparkleIcon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-slate-900 dark:text-white">Chetan&apos;s AI Assistant</p>
                <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <span className={`h-1.5 w-1.5 rounded-full ${mode === "ai" ? "bg-emerald-500" : "bg-amber-500"}`} />
                  {mode === "ai" ? "Powered by Gemini" : "Offline mode · answers from resume"}
                </p>
              </div>
              <button onClick={reset} className="rounded-full p-2 text-slate-500 hover:bg-black/5 dark:text-slate-400 dark:hover:bg-white/10" aria-label="New chat" title="New chat">
                <ArrowPathIcon className="h-5 w-5" />
              </button>
              <button onClick={() => setOpen(false)} className="rounded-full p-2 text-slate-500 hover:bg-black/5 dark:text-slate-400 dark:hover:bg-white/10" aria-label="Close chat">
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>

            {/* messages */}
            <div ref={scrollRef} className="scrollbar-thin flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.map((m, i) => (
                <Message key={i} m={m} />
              ))}

              {showSuggestions && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="rounded-full border border-primary-500/30 bg-primary-500/5 px-3 py-1.5 text-left text-xs font-medium text-primary-700 transition hover:bg-primary-500/15 dark:text-primary-200"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="border-t border-slate-200 p-3 dark:border-white/10"
            >
              <div className="flex items-end gap-2 rounded-2xl border border-slate-300 bg-white px-3 py-2 focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-500/20 dark:border-white/10 dark:bg-ink-950">
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  maxLength={1000}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send();
                    }
                  }}
                  placeholder="Ask about Chetan…"
                  className="max-h-28 flex-1 resize-none bg-transparent py-1.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none dark:text-white"
                  aria-label="Message"
                />
                {busy && abortRef.current ? (
                  <button type="button" onClick={() => abortRef.current?.abort()} className="grid h-9 w-9 place-items-center rounded-xl bg-slate-200 text-slate-700 dark:bg-white/10 dark:text-white" aria-label="Stop">
                    <StopIcon className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim() || busy}
                    className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-r from-primary-600 to-secondary-500 text-white transition disabled:opacity-40"
                    aria-label="Send"
                  >
                    <PaperAirplaneIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
              <p className="mt-2 text-center text-[11px] text-slate-400">AI can make mistakes. Check important details with Chetan.</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Message({ m }) {
  const isUser = m.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? "rounded-br-md bg-gradient-to-r from-primary-600 to-secondary-500 text-white"
            : m.error
            ? "rounded-bl-md border border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
            : "rounded-bl-md bg-slate-100 text-slate-800 dark:bg-white/[0.06] dark:text-slate-200"
        }`}
      >
        {m.pending && !m.content ? (
          <span className="flex items-center gap-1 py-1" aria-label="Thinking">
            {[0, 1, 2].map((d) => (
              <motion.span
                key={d}
                className="h-2 w-2 rounded-full bg-slate-400"
                animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 0.9, delay: d * 0.15 }}
              />
            ))}
          </span>
        ) : isUser ? (
          <p className="whitespace-pre-wrap">{m.content}</p>
        ) : (
          <Markdown text={m.content} />
        )}

        {!isUser && m.sources?.length > 0 && (
          <div className="mt-3 border-t border-slate-200 pt-2 dark:border-white/10">
            <p className="mb-1.5 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <GlobeAltIcon className="h-3.5 w-3.5" /> Sources
            </p>
            <div className="flex flex-wrap gap-1.5">
              {m.sources.map((s, i) => (
                <a
                  key={s.uri}
                  href={s.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="max-w-full truncate rounded-full border border-slate-300 bg-white px-2 py-0.5 text-[11px] text-slate-600 hover:border-primary-400 hover:text-primary-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300"
                  title={s.title}
                >
                  {i + 1}. {s.title}
                </a>
              ))}
            </div>
          </div>
        )}
        {!isUser && m.searchEntryPoint && <SearchSuggestions html={m.searchEntryPoint} />}

        {!isUser && !m.pending && (m.offline || (m.webSearch === false && !m.sources?.length)) && !m.error && m.content && (
          <p className="mt-2 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
            <DocumentTextIcon className="h-3.5 w-3.5" /> Answered from resume data
          </p>
        )}
      </div>
    </div>
  );
}

// Google requires grounded answers to show its "Search Suggestions" chip.
// It's rendered in a sandboxed iframe so its HTML/CSS can't touch the page.
function SearchSuggestions({ html }) {
  const [h, setH] = useState(64);
  return (
    <iframe
      title="Google Search suggestions"
      sandbox="allow-popups allow-popups-to-escape-sandbox"
      srcDoc={`<!doctype html><html><head><base target="_blank"><style>body{margin:0;background:transparent}</style></head><body>${html}</body></html>`}
      onLoad={(e) => {
        try {
          setH(Math.min(160, e.currentTarget.contentDocument?.body?.scrollHeight || 64));
        } catch {}
      }}
      className="mt-2 w-full rounded-lg border-0"
      style={{ height: h }}
    />
  );
}
