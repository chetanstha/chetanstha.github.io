"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowDownTrayIcon, MapPinIcon, ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";
import { profile } from "../data/profile";
import { GitHubIcon, LinkedInIcon, SparkleIcon } from "./ui/icons";
import { openChat } from "./ui/primitives";

const fade = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] },
});

export default function Hero() {
  const sequence = profile.roles.flatMap((r) => [r, 1800]);

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 lg:pb-24">
      {/* background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -top-24 left-1/4 h-[28rem] w-[28rem] animate-float rounded-full bg-primary-500/25 blur-[110px]" />
        <div className="absolute top-40 -right-20 h-[24rem] w-[24rem] animate-float-slow rounded-full bg-secondary-500/20 blur-[110px]" />
        <div className="absolute bottom-0 left-0 h-72 w-72 animate-float-slow rounded-full bg-cyan-400/10 blur-[100px]" />
      </div>

      <div className="container grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div className="text-center lg:text-left">
          <motion.div {...fade(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.status}
          </motion.div>

          <motion.h1 {...fade(0.1)} className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl dark:text-white">
            Hi, I&apos;m <span className="gradient-text">{profile.shortName}</span>
            <span className="mt-3 block min-h-[1.3em] text-2xl font-semibold text-slate-600 sm:text-4xl lg:text-[2.6rem] dark:text-slate-300">
              <TypeAnimation sequence={sequence} wrapper="span" speed={45} deletionSpeed={65} repeat={Infinity} cursor />
            </span>
          </motion.h1>

          <motion.p {...fade(0.2)} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0 dark:text-slate-400">
            {profile.tagline}
          </motion.p>

          <motion.div {...fade(0.3)} className="mt-4 flex items-center justify-center gap-1.5 text-sm text-slate-500 lg:justify-start dark:text-slate-400">
            <MapPinIcon className="h-4 w-4" /> {profile.location}
          </motion.div>

          <motion.div {...fade(0.4)} className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <button onClick={() => openChat()} className="btn-primary group">
              <SparkleIcon className="h-4 w-4 transition group-hover:rotate-12" />
              Ask my AI assistant
            </button>
            <a href={profile.resumeUrl} target="_blank" rel="noopener" className="btn-ghost">
              <ArrowDownTrayIcon className="h-4 w-4" /> Resume
            </a>
            <a href="#contact" className="btn-ghost">
              <ChatBubbleLeftRightIcon className="h-4 w-4" /> Contact
            </a>
          </motion.div>

          <motion.div {...fade(0.5)} className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
            {[
              { href: profile.github, label: "GitHub", Icon: GitHubIcon },
              { href: profile.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-slate-300 text-slate-600 transition hover:-translate-y-0.5 hover:border-primary-400 hover:text-primary-600 dark:border-white/15 dark:text-slate-300 dark:hover:text-primary-300"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[26rem]"
        >
          <div className="absolute inset-0 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,theme(colors.violet.500),theme(colors.pink.500),theme(colors.cyan.400),theme(colors.violet.500))] p-[3px] opacity-80">
            <div className="h-full w-full rounded-full bg-slate-50 dark:bg-ink-950" />
          </div>
          <div className="absolute inset-[10px] overflow-hidden rounded-full bg-gradient-to-b from-primary-500/20 via-fuchsia-500/10 to-secondary-500/25">
            <Image
              src="/images/profile.jpg"
              alt="Portrait of Chetan Shrestha"
              fill
              priority
              sizes="(max-width: 640px) 22rem, 26rem"
              className="object-cover object-[50%_30%]"
            />
          </div>

          <FloatingBadge className="-left-4 top-10 sm:-left-10" delay={0.6} title="Generative AI" subtitle="LLMs · Agents" />
          <FloatingBadge className="-right-2 bottom-16 sm:-right-8" delay={0.75} title="2 Publications" subtitle="Computer Vision" />
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs text-slate-400 lg:flex"
      >
        <span className="h-9 w-5 rounded-full border-2 border-slate-300 p-1 dark:border-white/20">
          <motion.span
            className="block h-2 w-1 mx-auto rounded-full bg-slate-400"
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          />
        </span>
      </a>
    </section>
  );
}

function FloatingBadge({ className, title, subtitle, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: [0, -8, 0] }}
      transition={{ opacity: { delay }, y: { delay, duration: 5, repeat: Infinity, ease: "easeInOut" } }}
      className={`card absolute !bg-white/95 px-4 py-2.5 shadow-lg dark:!bg-ink-900/95 ${className}`}
    >
      <p className="text-sm font-semibold text-slate-900 dark:text-white">{title}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
    </motion.div>
  );
}
