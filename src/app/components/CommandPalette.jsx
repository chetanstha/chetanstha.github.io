"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MagnifyingGlassIcon,
  HashtagIcon,
  SunIcon,
  SparklesIcon,
  EnvelopeIcon,
  ArrowDownTrayIcon,
  ClipboardDocumentIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";
import { navLinks } from "./Navbar";
import { profile } from "../data/profile";
import { useTheme } from "./ui/useTheme";
import { openChat } from "./ui/primitives";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef(null);
  const { toggle } = useTheme();

  const commands = useMemo(
    () => [
      ...navLinks.map((l) => ({
        label: `Go to ${l.title}`,
        group: "Navigate",
        Icon: HashtagIcon,
        run: () => document.getElementById(l.id)?.scrollIntoView({ behavior: "smooth" }),
      })),
      { label: "Ask the AI assistant", group: "Actions", Icon: SparklesIcon, run: () => openChat() },
      { label: "Toggle light / dark theme", group: "Actions", Icon: SunIcon, run: toggle },
      { label: "Open resume (PDF)", group: "Actions", Icon: ArrowDownTrayIcon, run: () => window.open(profile.resumeUrl, "_blank") },
      { label: "Copy email address", group: "Actions", Icon: ClipboardDocumentIcon, run: () => navigator.clipboard?.writeText(profile.email) },
      { label: "Send an email", group: "Actions", Icon: EnvelopeIcon, run: () => (window.location.href = `mailto:${profile.email}`) },
      { label: "Open GitHub", group: "Links", Icon: ArrowTopRightOnSquareIcon, run: () => window.open(profile.github, "_blank") },
      { label: "Open LinkedIn", group: "Links", Icon: ArrowTopRightOnSquareIcon, run: () => window.open(profile.linkedin, "_blank") },
    ],
    [toggle]
  );

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const run = (c) => {
    setOpen(false);
    setTimeout(c.run, 60);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/40 px-4 pt-[15vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.96, y: -10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: -10 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Command palette"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-ink-900"
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 dark:border-white/10">
              <MagnifyingGlassIcon className="h-5 w-5 text-slate-400" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setIdx(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setIdx((i) => Math.min(i + 1, filtered.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setIdx((i) => Math.max(i - 1, 0));
                  } else if (e.key === "Enter" && filtered[idx]) {
                    e.preventDefault();
                    run(filtered[idx]);
                  }
                }}
                placeholder="Type a command or search…"
                className="h-14 flex-1 bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none dark:text-white"
              />
              <kbd className="rounded border border-slate-300 px-1.5 py-0.5 text-[10px] text-slate-500 dark:border-white/15">ESC</kbd>
            </div>
            <ul className="scrollbar-thin max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-slate-500">No results</li>}
              {filtered.map((c, i) => (
                <li key={c.label}>
                  {(i === 0 || filtered[i - 1].group !== c.group) && (
                    <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">{c.group}</p>
                  )}
                  <button
                    onMouseEnter={() => setIdx(i)}
                    onClick={() => run(c)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm ${
                      i === idx ? "bg-primary-500/10 text-primary-700 dark:text-primary-200" : "text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <c.Icon className="h-4 w-4" />
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
