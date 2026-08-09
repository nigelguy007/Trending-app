"use client";
import { motion, useReducedMotion } from "framer-motion";
import GradientField from "./GradientField";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden pb-28 pt-40">
      <div className="pointer-events-none absolute inset-0 opacity-80">
        <GradientField />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-ground/10 to-ground" />

      <motion.div
        variants={reduce ? undefined : container}
        initial={reduce ? undefined : "hidden"}
        animate={reduce ? undefined : "show"}
        className="relative mx-auto max-w-3xl px-6 text-center"
      >
        <motion.span
          variants={reduce ? undefined : item}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-line/80 bg-surface/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-inkSoft"
        >
          Now in public beta
        </motion.span>

        <motion.h1
          variants={reduce ? undefined : item}
          className="balance font-display text-5xl leading-[1.05] text-ink sm:text-6xl md:text-7xl"
        >
          Protect your <em className="italic text-teal">best</em> hours.
        </motion.h1>

        <motion.p
          variants={reduce ? undefined : item}
          className="balance mx-auto mt-6 max-w-xl text-lg leading-relaxed text-inkSoft"
        >
          Flow is the planning layer for people and teams who do their real work
          in long, uninterrupted blocks — not the gaps between meetings.
        </motion.p>

        <motion.div variants={reduce ? undefined : item} className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#pricing"
            className="rounded-full bg-coral px-6 py-3 text-sm font-semibold text-ground transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            Start free — no card required
          </a>
          <a
            href="#product"
            className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-inkSoft"
          >
            See how it works
          </a>
        </motion.div>

        <motion.p variants={reduce ? undefined : item} className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-inkSoft/70">
          Trusted by focused teams at Northwind · Delta Studio · Marlow &amp; Co
        </motion.p>
      </motion.div>
    </section>
  );
}
