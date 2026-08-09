"use client";
import { motion, useReducedMotion } from "framer-motion";
import { IconBlock, IconWave, IconRitual } from "./icons";

const FEATURES = [
  {
    icon: IconBlock,
    title: "Focus blocks",
    accent: "text-teal",
    body:
      "Flow protects your calendar automatically the moment a task needs more than twenty minutes of unbroken attention — no manual blocking required.",
  },
  {
    icon: IconWave,
    title: "Adaptive planning",
    accent: "text-violet",
    body:
      "Your plan rewrites itself when the day doesn't cooperate. Meetings move, Flow reflows what's left without you touching a thing.",
  },
  {
    icon: IconRitual,
    title: "Team rituals",
    accent: "text-coral",
    body:
      "Async standups, weekly reviews, and shared focus-hour agreements — the rituals that keep a team in flow, without another meeting.",
  },
];

export default function Features() {
  const reduce = useReducedMotion();
  return (
    <section id="product" className="relative border-t border-line/70 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-inkSoft">How Flow works</span>
          <h2 className="balance mt-4 font-display text-4xl italic text-ink sm:text-5xl">
            Three habits, held automatically.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={reduce ? undefined : { opacity: 0, y: 24 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-line bg-surface/60 p-7"
            >
              <f.icon className={`h-7 w-7 ${f.accent}`} />
              <h3 className="mt-5 text-lg font-semibold text-ink">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-inkSoft">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
