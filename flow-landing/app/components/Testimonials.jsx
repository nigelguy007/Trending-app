"use client";
import { motion, useReducedMotion } from "framer-motion";

const QUOTES = [
  {
    quote: "We cut standup time by eighty percent and nobody misses it. Flow just tells us what changed.",
    name: "Priya Raman",
    role: "Head of Product",
    company: "Northwind Labs",
    color: "bg-teal",
  },
  {
    quote: "I used to plan my day three times before lunch. Flow replans it for me the moment something moves.",
    name: "Jonas Weber",
    role: "Freelance Designer",
    company: "Independent",
    color: "bg-violet",
  },
  {
    quote: "The focus-hour agreements alone paid for the team plan in the first week.",
    name: "Alicia Ferreira",
    role: "Engineering Manager",
    company: "Delta Studio",
    color: "bg-coral",
  },
];

export default function Testimonials() {
  const reduce = useReducedMotion();
  return (
    <section id="testimonials" className="relative border-t border-line/70 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-inkSoft">In their words</span>
          <h2 className="balance mt-4 font-display text-4xl italic text-ink sm:text-5xl">
            Teams get their hours back.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {QUOTES.map((q, i) => (
            <motion.figure
              key={q.name}
              initial={reduce ? undefined : { opacity: 0, y: 24 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col rounded-2xl border border-line bg-surface/60 p-7"
            >
              <blockquote className="flex-1 text-[15px] leading-relaxed text-ink">“{q.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className={`flex h-9 w-9 items-center justify-center rounded-full ${q.color} font-display italic text-ground`}>
                  {q.name[0]}
                </span>
                <span className="text-sm">
                  <span className="block font-medium text-ink">{q.name}</span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-inkSoft">
                    {q.role} · {q.company}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
