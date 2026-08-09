"use client";
import { motion, useReducedMotion } from "framer-motion";

const STEPS = [
  {
    n: "01",
    title: "Client voice profiles",
    body: "10–15 sample posts, tone rules, and banned phrases per client — the multi-tenant voice system this is built on.",
  },
  {
    n: "02",
    title: "Batch draft generation",
    body: "Pick a client, feed a trigger — an article, a voice note, a trend — get three drafts back in their voice.",
  },
  {
    n: "03",
    title: "Client approval link",
    body: "A no-login link your client opens on their phone. Approve, reject, or comment — no more WhatsApp threads.",
  },
  {
    n: "04",
    title: "Push to scheduler",
    body: "Approved posts go to Metricool or Buffer on decision. GhostOps doesn't build scheduling — it doesn't need to.",
  },
];

const LINE_DURATION = 1.1;

export default function HowItWorks() {
  const reduce = useReducedMotion();
  return (
    <section id="how" className="relative border-t border-line py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-inkSoft">One workflow, end to end</span>
          <h2 className="balance mt-4 font-display text-4xl italic text-ink sm:text-5xl">How it works.</h2>
        </div>

        <div className="relative mt-16 grid gap-6 md:grid-cols-4">
          <motion.div
            className="pointer-events-none absolute left-0 right-0 top-[26px] hidden h-px origin-left bg-carbon/40 md:block"
            initial={reduce ? undefined : { scaleX: 0 }}
            whileInView={reduce ? undefined : { scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: LINE_DURATION, ease: "linear" }}
          />
          {STEPS.map((s, i) => (
            <div key={s.n} className="relative">
              <motion.span
                initial={reduce ? undefined : { scale: 0.4, opacity: 0 }}
                whileInView={reduce ? undefined : { scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 14,
                  delay: reduce ? 0 : (i / (STEPS.length - 1)) * LINE_DURATION,
                }}
                className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-carbon/50 bg-porcelain font-mono text-sm text-carbon shadow-[0_0_0_4px_#F5F6F4]"
              >
                {s.n}
              </motion.span>
              <motion.div
                initial={reduce ? undefined : { opacity: 0, y: 10 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.45,
                  delay: reduce ? 0 : (i / (STEPS.length - 1)) * LINE_DURATION + 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <h3 className="mt-5 text-[15px] font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-inkSoft">{s.body}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
