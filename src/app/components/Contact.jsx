"use client";
import { useState } from "react";
import { EnvelopeIcon, MapPinIcon, ClipboardDocumentIcon, CheckIcon, PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { profile } from "../data/profile";
import { GitHubIcon, LinkedInIcon } from "./ui/icons";
import { Reveal, SectionHeading } from "./ui/primitives";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  // Static hosting has no mail server, so the form opens the visitor's email
  // app with the message filled in.
  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(f.get("subject") || "Hello from your portfolio");
    const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title={<>Let&apos;s <span className="gradient-text">work together</span></>}
          subtitle="Open to research collaborations, internships and AI/ML engineering roles. My inbox is always open."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <Reveal className="card flex flex-col gap-5 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <EnvelopeIcon className="h-11 w-11 shrink-0 rounded-xl bg-primary-500/15 p-2.5 text-primary-600 dark:text-primary-300" />
              <div className="min-w-0">
                <p className="text-sm text-slate-500 dark:text-slate-400">Email</p>
                <a href={`mailto:${profile.email}`} className="break-all font-medium text-slate-900 hover:text-primary-600 dark:text-white">
                  {profile.email}
                </a>
                <button onClick={copyEmail} className="mt-1 flex items-center gap-1 text-xs text-slate-500 hover:text-primary-600 dark:text-slate-400">
                  {copied ? <CheckIcon className="h-3.5 w-3.5" /> : <ClipboardDocumentIcon className="h-3.5 w-3.5" />}
                  {copied ? "Copied!" : "Copy address"}
                </button>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPinIcon className="h-11 w-11 shrink-0 rounded-xl bg-secondary-500/15 p-2.5 text-secondary-600 dark:text-secondary-300" />
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Location</p>
                <p className="font-medium text-slate-900 dark:text-white">{profile.location}</p>
              </div>
            </div>
            <div className="mt-auto flex gap-3 pt-2">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost flex-1">
                <GitHubIcon className="h-4 w-4" /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost flex-1">
                <LinkedInIcon className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="card p-6 sm:p-8">
            <form onSubmit={onSubmit} className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Name
                  <input name="name" required className="input" placeholder="Your name" />
                </label>
                <label className="grid gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Subject
                  <input name="subject" required className="input" placeholder="Research collaboration" />
                </label>
              </div>
              <label className="grid gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                Message
                <textarea name="message" required rows={5} className="input resize-none" placeholder="Hi Chetan, I'd like to talk about…" />
              </label>
              <button type="submit" className="btn-primary w-full sm:w-auto sm:justify-self-start">
                <PaperAirplaneIcon className="h-4 w-4" /> Send message
              </button>
              {sent && (
                <p className="text-sm text-emerald-600 dark:text-emerald-400">
                  Your email app should open with the message ready to send. If it didn&apos;t, email {profile.email} directly.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
