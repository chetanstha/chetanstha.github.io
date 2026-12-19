"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BriefcaseIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { experience } from "../data/profile";
import { Reveal, SectionHeading } from "./ui/primitives";

export default function Experience() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title={<>Where I&apos;ve <span className="gradient-text">built &amp; learned</span></>}
          subtitle="Three years of industry work in AI automation and analytics, now in research and teaching."
        />

        <ol className="relative ml-3 border-l border-slate-200 dark:border-white/10">
          {experience.map((job, i) => {
            const open = openIdx === i;
            return (
              <Reveal as="li" key={job.role + job.org} delay={i * 0.06} className="relative mb-6 pl-8 last:mb-0">
                <span
                  className={`absolute -left-[13px] top-6 grid h-6 w-6 place-items-center rounded-full ring-4 ring-slate-50 dark:ring-ink-950 ${
                    job.current ? "bg-gradient-to-br from-primary-500 to-secondary-500" : "bg-slate-300 dark:bg-ink-600"
                  }`}
                >
                  <BriefcaseIcon className="h-3.5 w-3.5 text-white" />
                </span>

                <div className="card overflow-hidden">
                  <button
                    onClick={() => setOpenIdx(open ? -1 : i)}
                    className="flex w-full flex-col gap-2 p-5 text-left sm:flex-row sm:items-center sm:justify-between sm:p-6"
                    aria-expanded={open}
                  >
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">{job.role}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {job.org} <span className="text-slate-400">· {job.mode}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {job.current && (
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          Current
                        </span>
                      )}
                      <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{job.period}</span>
                      <ChevronDownIcon className={`h-5 w-5 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`} />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="border-t border-slate-200 px-5 pb-6 pt-4 sm:px-6 dark:border-white/10">
                          <ul className="space-y-2">
                            {job.points.map((p) => (
                              <li key={p} className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" />
                                {p}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {job.tech.map((t) => (
                              <span key={t} className="chip">{t}</span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
