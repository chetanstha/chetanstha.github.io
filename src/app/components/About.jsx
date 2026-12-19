"use client";
import Image from "next/image";
import { AcademicCapIcon, CpuChipIcon, CodeBracketSquareIcon, CloudIcon } from "@heroicons/react/24/outline";
import { profile, education, certifications } from "../data/profile";
import { Reveal, SectionHeading } from "./ui/primitives";

const focus = [
  { Icon: CpuChipIcon, title: "AI & Machine Learning", text: "Deep learning, computer vision, NLP and classical ML, from research to evaluation." },
  { Icon: CodeBracketSquareIcon, title: "Generative & Agentic AI", text: "LLM-powered tools and agents that automate real workflows." },
  { Icon: CloudIcon, title: "Full-Stack & Cloud", text: "React, Flask and Streamlit apps shipped on AWS and Azure." },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading eyebrow="About" title={<>Turning research into <span className="gradient-text">useful AI</span></>} />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="relative">
            <div className="card overflow-hidden p-2">
              <Image
                src="/images/about-image.png"
                alt="Workspace illustration"
                width={1024}
                height={1024}
                className="aspect-[4/3] w-full rounded-xl object-cover lg:aspect-square"
              />
            </div>
            <div className="card absolute -bottom-6 left-6 right-6 flex items-center gap-3 p-4">
              <AcademicCapIcon className="h-9 w-9 shrink-0 rounded-lg bg-primary-500/15 p-1.5 text-primary-600 dark:text-primary-300" />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">MS in Artificial Intelligence</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">University of Wyoming · Graduate Assistant</p>
              </div>
            </div>
          </Reveal>

          <div className="mt-6 lg:mt-0">
            {profile.about.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="mb-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">{p}</p>
              </Reveal>
            ))}

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {focus.map(({ Icon, title, text }, i) => (
                <Reveal key={title} delay={0.1 + i * 0.08} className="card p-5">
                  <Icon className="mb-3 h-7 w-7 text-primary-500" />
                  <h3 className="mb-1 font-semibold text-slate-900 dark:text-white">{title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div id="education" className="mt-20">
          <Reveal>
            <h3 className="mb-6 font-display text-2xl font-bold text-slate-900 dark:text-white">Education</h3>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={i * 0.08} className="card p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-300">{e.period}</p>
                <h4 className="mt-2 font-semibold leading-snug text-slate-900 dark:text-white">{e.degree}</h4>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{e.school}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{e.place}</p>
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{e.detail}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-700 dark:text-slate-300">Certifications:</span>
            {certifications.map((c) => (
              <span key={c} className="chip">{c}</span>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
