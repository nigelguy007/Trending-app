"use client";
import { motion, useReducedMotion } from "framer-motion";
import GradientField from "./GradientField";

export default function FinalCTA() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden border-t border-line/70 py-28">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <GradientField />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ground via-ground/70 to-ground" />
      <motion.div
        initial={reduce ? undefined : { opacity: 0, y: 20 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto max-w-2xl px-6 text-center"
      >
        <h2 className="balance font-display text-4xl italic text-ink sm:text-5xl">
          Start protecting your best hours.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-inkSoft">
          Free for fourteen days. Bring your calendar — Flow does the rest.
        </p>
        <a
          href="#pricing"
          className="mt-8 inline-block rounded-full bg-coral px-7 py-3 text-sm font-semibold text-ground transition-transform hover:scale-[1.03] active:scale-[0.98]"
        >
          Start free — no card required
        </a>
      </motion.div>
    </section>
  );
}
