"use client";
import { motion, useReducedMotion } from "framer-motion";
import InkField from "./InkField";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } };

// The "stamp" — headline lands like a rubber stamp hitting paper: a hair
// of overshoot and a tiny settle in rotation, not a plain fade-up.
const stamp = {
  hidden: { opacity: 0, scale: 1.09, rotate: -1.4, y: 6 },
  show: { opacity: 1, scale: 1, rotate: 0, y: 0, transition: { type: "spring", stiffness: 260, damping: 18 } },
};
// The subhead reveals like a roller passing left-to-right over wet ink.
const wipe = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 0.7, ease: [0.65, 0, 0.35, 1] } },
};
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden pb-24 pt-40">
      <div className="pointer-events-none absolute inset-0">
        <InkField />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(60% 55% at 50% 38%, rgba(245,246,244,0.55) 0%, rgba(245,246,244,0) 62%), linear-gradient(to bottom, transparent 0%, transparent 62%, #F5F6F4 100%)",
        }}
      />

      <motion.div
        variants={reduce ? undefined : container}
        initial={reduce ? undefined : "hidden"}
        animate={reduce ? undefined : "show"}
        className="relative mx-auto max-w-3xl px-6 text-center"
      >
        <motion.span
          variants={reduce ? undefined : stamp}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/90 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-inkSoft shadow-sm"
        >
          Building in the open — early access opening soon
        </motion.span>

        <motion.h1
          variants={reduce ? undefined : stamp}
          className="balance font-display text-5xl leading-[1.08] text-ink sm:text-6xl"
        >
          The approval link that kills the{" "}
          <motion.em
            variants={reduce ? undefined : wipe}
            style={{ display: "inline-block" }}
            className="italic text-carbon"
          >
            WhatsApp mess.
          </motion.em>
        </motion.h1>

        <motion.p variants={reduce ? undefined : item} className="balance mx-auto mt-6 max-w-xl text-lg leading-relaxed text-inkSoft">
          GhostOps is the operations console for ghostwriters, VAs, and agencies running LinkedIn
          content for 3–10 clients — voice profiles, batch drafting, and a no-login link your
          clients actually use to approve posts.
        </motion.p>

        <motion.div variants={reduce ? undefined : item} className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href="#early-access"
            whileHover={reduce ? undefined : { scale: 1.04, rotate: -0.6 }}
            whileTap={reduce ? undefined : { scale: 0.97, rotate: 0 }}
            className="rounded-md bg-carbon px-6 py-3 text-sm font-semibold text-white"
          >
            Get early access
          </motion.a>
          <motion.a
            href="#how"
            whileHover={reduce ? undefined : { scale: 1.03 }}
            whileTap={reduce ? undefined : { scale: 0.97 }}
            className="rounded-md border border-ink px-6 py-3 text-sm font-semibold text-ink hover:bg-white"
          >
            See how it works
          </motion.a>
        </motion.div>

        <motion.p variants={reduce ? undefined : item} className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-inkSoft/80">
          Built by an operator who runs this workflow daily — not a consumer AI-post generator
        </motion.p>
      </motion.div>
    </section>
  );
}
