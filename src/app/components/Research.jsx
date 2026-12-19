"use client";
import { useState } from "react";
import { DocumentTextIcon, TrophyIcon, ClipboardDocumentIcon, CheckIcon, ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { publications, awards } from "../data/profile";
import { Reveal, SectionHeading } from "./ui/primitives";

function CiteButton({ pub }) {
  const [copied, setCopied] = useState(false);
  const citation = `${pub.authors}. "${pub.title}." ${pub.venue}, ${pub.year}. https://doi.org/${pub.doi}`;
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(citation);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {}
      }}
      className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-300"
    >
      {copied ? <CheckIcon className="h-4 w-4" /> : <ClipboardDocumentIcon className="h-4 w-4" />}
      {copied ? "Copied" : "Cite"}
    </button>
  );
}

export default function Research() {
  return (
    <section id="research" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Research & Recognition"
          title={<>Publications &amp; <span className="gradient-text">awards</span></>}
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {publications.map((p, i) => (
            <Reveal key={p.doi} delay={i * 0.08} className="card flex flex-col p-6">
              <div className="mb-4 flex items-center gap-3">
                <DocumentTextIcon className="h-10 w-10 rounded-xl bg-primary-500/15 p-2 text-primary-600 dark:text-primary-300" />
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {p.type} · {p.year}
                </div>
              </div>
              <h3 className="font-display text-lg font-semibold leading-snug text-slate-900 dark:text-white">{p.title}</h3>
              <p className="mt-2 text-sm italic text-slate-600 dark:text-slate-300">{p.venue}</p>
              <p className="mt-3 flex-1 text-sm text-slate-500 dark:text-slate-400">
                {p.authors.split(", ").map((a, idx, arr) => (
                  <span key={a}>
                    <span className={a === "Chetan Shrestha" ? "font-semibold text-slate-900 dark:text-white" : ""}>{a}</span>
                    {idx < arr.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
              <div className="mt-5 flex items-center gap-5 border-t border-slate-200 pt-4 dark:border-white/10">
                <a
                  href={`https://doi.org/${p.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:underline dark:text-primary-300"
                >
                  DOI: {p.doi} <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                </a>
                <CiteButton pub={p} />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08} className="card p-6">
              <TrophyIcon className="mb-4 h-10 w-10 rounded-xl bg-amber-500/15 p-2 text-amber-600 dark:text-amber-300" />
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{a.date}</p>
              <h3 className="mt-1 font-display font-semibold text-slate-900 dark:text-white">{a.title}</h3>
              <p className="text-sm text-primary-600 dark:text-primary-300">{a.org}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{a.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
