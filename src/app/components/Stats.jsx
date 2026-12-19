"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { profile } from "../data/profile";
import { Reveal } from "./ui/primitives";

function Counter({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, { duration: 1.4, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <div className="container">
      <Reveal className="card grid grid-cols-2 divide-slate-200 sm:grid-cols-4 sm:divide-x dark:divide-white/10">
        {profile.highlights.map((h) => (
          <div key={h.label} className="px-4 py-6 text-center sm:py-8">
            <p className="font-display text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
              <Counter value={h.value} suffix={h.suffix} />
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{h.label}</p>
          </div>
        ))}
      </Reveal>
    </div>
  );
}
