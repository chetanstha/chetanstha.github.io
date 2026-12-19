"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowTopRightOnSquareIcon, MagnifyingGlassIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { projects, projectCategories } from "../data/profile";
import { SectionHeading, spotlightHandler, openChat } from "./ui/primitives";

export default function Projects() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return projects.filter((p) => {
      const inCat = cat === "All" || p.categories.includes(cat);
      const inQ =
        !term ||
        p.title.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.tech.some((t) => t.toLowerCase().includes(term));
      return inCat && inQ;
    });
  }, [cat, q]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title={<>Selected <span className="gradient-text">work</span></>}
          subtitle="Personal, research and professional projects across AI, data and the web."
        />

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {projectCategories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${
                  cat === c ? "text-white" : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {cat === c && (
                  <motion.span
                    layoutId="project-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-primary-600 to-secondary-500"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                {c}
              </button>
            ))}
          </div>
          <label className="relative block md:w-64">
            <span className="sr-only">Search projects</span>
            <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tech, e.g. CNN" className="input rounded-full py-2 pl-9" />
          </label>
        </div>

        <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.li
                layout
                key={p.title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <article
                  onMouseMove={spotlightHandler}
                  className="card spotlight group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:border-primary-400/50 hover:shadow-xl hover:shadow-primary-500/10"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    {p.featured && (
                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-900 backdrop-blur">
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-semibold leading-snug text-slate-900 dark:text-white">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tech.map((t) => (
                        <span key={t} className="chip">{t}</span>
                      ))}
                    </div>
                    <div className="mt-5 flex items-center gap-4 border-t border-slate-200 pt-4 text-sm dark:border-white/10">
                      {p.links?.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-primary-600 hover:underline dark:text-primary-300"
                        >
                          {l.label} <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                        </a>
                      ))}
                      <button
                        onClick={() => openChat(`Tell me more about the "${p.title}" project.`)}
                        className="ml-auto inline-flex items-center gap-1 font-medium text-slate-500 transition hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-300"
                      >
                        <SparklesIcon className="h-4 w-4" /> Ask AI
                      </button>
                    </div>
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && <p className="py-12 text-center text-slate-500">No projects match “{q}”.</p>}
      </div>
    </section>
  );
}
