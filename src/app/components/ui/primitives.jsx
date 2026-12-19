"use client";
import { motion } from "framer-motion";

export function Reveal({ children, delay = 0, y = 24, className = "", as = "div" }) {
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </M>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, center = false }) {
  return (
    <Reveal className={`mb-12 ${center ? "text-center mx-auto" : ""} max-w-2xl`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="heading">{title}</h2>
      {subtitle && <p className="mt-4 text-base text-slate-600 sm:text-lg dark:text-slate-400">{subtitle}</p>}
    </Reveal>
  );
}

// Tracks the cursor so the .spotlight glow follows it.
export function spotlightHandler(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

export function openChat(prompt) {
  window.dispatchEvent(new CustomEvent("open-chat", { detail: { prompt } }));
}
