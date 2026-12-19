"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bars3Icon, XMarkIcon, SunIcon, MoonIcon, CommandLineIcon } from "@heroicons/react/24/outline";
import { useTheme } from "./ui/useTheme";

export const navLinks = [
  { title: "About", id: "about" },
  { title: "Experience", id: "experience" },
  { title: "Projects", id: "projects" },
  { title: "Skills", id: "skills" },
  { title: "Research", id: "research" },
  { title: "Contact", id: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const openPalette = () => window.dispatchEvent(new Event("open-palette"));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/70 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-ink-950/70"
          : "border-b border-transparent"
      }`}
    >
      <nav className="container flex h-16 items-center justify-between">
        <a href="#top" className="group flex items-center gap-2 font-display text-lg font-bold" aria-label="Home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary-600 to-secondary-500 text-sm text-white shadow-lg shadow-primary-500/30 transition group-hover:rotate-6">
            CS
          </span>
          <span className="hidden text-slate-900 sm:inline dark:text-white">Chetan Shrestha</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`relative rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  active === l.id
                    ? "text-slate-900 dark:text-white"
                    : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-slate-200/70 dark:bg-white/10"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                {l.title}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={openPalette}
            className="hidden items-center gap-2 rounded-full border border-slate-300 px-3 py-1.5 text-xs text-slate-500 transition hover:border-primary-400 hover:text-primary-600 lg:flex dark:border-white/15 dark:text-slate-400 dark:hover:text-primary-300"
            aria-label="Open command palette"
          >
            <CommandLineIcon className="h-4 w-4" />
            <kbd className="font-sans">⌘K</kbd>
          </button>
          <button
            onClick={toggle}
            className="grid h-9 w-9 place-items-center rounded-full border border-slate-300 text-slate-600 transition hover:border-primary-400 hover:text-primary-600 dark:border-white/15 dark:text-slate-300 dark:hover:text-primary-300"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-full border border-slate-300 text-slate-700 md:hidden dark:border-white/15 dark:text-slate-200"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-ink-950/95"
          >
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="block px-6 py-3 text-base font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
                >
                  {l.title}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
