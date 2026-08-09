"use client";
import { motion, useReducedMotion } from "framer-motion";
import InkField from "./InkField";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden pb-24 pt-40">
      <div className="pointer-events-none absolute inset-0">
        <InkField />
      </div>
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(60% 55% at 50% 38%, rgba(245,246,244,0.55) 0%, rgba(245,246,244,0) 62%), linear-gradient(to bottom, transparent 0%, transparent 62%, #F5F6F4 100%)" }} />

      <motion.div
        variants={reduce ? undefined : container}
        initial={reduce ? undefined : "hidden"}
        animate={reduce ? undefined : "show"}
        className="relative mx-auto max-w-3xl px-6 text-center"
      >
        <motion.span
          variants={reduce ? undefined : item}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/90 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-inkSoft shadow-sm"
        >
          Building in the open — early access opening soon
        </motion.span>

        <motion.h1 variants={reduce ? undefined : item} className="balance font-display text-5xl leading-[1.08] text-ink sm:text-6xl">
          The approval link that kills the <em className="italic text-carbon">WhatsApp mess.</em>
        </motion.h1>

        <motion.p variants={reduce ? undefined : item} className="balance mx-auto mt-6 max-w-xl text-lg leading-relaxed text-inkSoft">
          GhostOps is the operations console for ghostwriters, VAs, and agencies running LinkedIn
          content for 3–10 clients — voice profiles, batch drafting, and a no-login link your
          clients actually use to approve posts.
        </motion.p>

        <motion.div variants={reduce ? undefined : item} className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#early-access"
            className="rounded-md bg-carbon px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            Get early access
          </a>
          <a
            href="#how"
            className="rounded-md border border-ink px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white"
          >
            See how it works
          </a>
        </motion.div>

        <motion.p variants={reduce ? undefined : item} className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-inkSoft/80">
          Built by an operator who runs this workflow daily — not a consumer AI-post generator
        </motion.p>
      </motion.div>
    </section>
  );
}
