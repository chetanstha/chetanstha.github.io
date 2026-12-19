"use client";
import { skills, coursework, interests } from "../data/profile";
import { Reveal, SectionHeading, spotlightHandler } from "./ui/primitives";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title={<>My <span className="gradient-text">toolkit</span></>}
          subtitle="The languages, frameworks and platforms I use to build and ship AI systems."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={i * 0.05}>
              <div onMouseMove={spotlightHandler} className="card spotlight h-full p-6">
                <h3 className="mb-4 font-display text-base font-semibold text-slate-900 dark:text-white">{s.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <span
                      key={it}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 transition hover:-translate-y-0.5 hover:border-primary-400 hover:text-primary-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-primary-300"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Reveal className="card p-6">
            <h3 className="mb-3 font-display font-semibold text-slate-900 dark:text-white">Relevant coursework</h3>
            <div className="flex flex-wrap gap-2">
              {coursework.map((c) => (
                <span key={c} className="chip">{c}</span>
              ))}
            </div>
          </Reveal>
          <Reveal className="card p-6" delay={0.05}>
            <h3 className="mb-3 font-display font-semibold text-slate-900 dark:text-white">Areas of interest</h3>
            <div className="flex flex-wrap gap-2">
              {interests.map((c) => (
                <span key={c} className="chip">{c}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
