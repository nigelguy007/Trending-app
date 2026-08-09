"use client";
import { motion, useReducedMotion } from "framer-motion";

const ROW = {
  them: "Taplio, AuthoredUp",
  them2: "Serve the creator posting as themselves — one voice, one calendar, one account.",
  us: "GhostOps",
  us2: "Serves the operator managing 3–10 client voices at once, each with its own approval trail.",
};

export default function WhyOperator() {
  const reduce = useReducedMotion();
  return (
    <section id="why" className="relative border-t border-line py-24">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 20 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-inkSoft">The honest pitch</span>
          <h2 className="balance mx-auto mt-4 max-w-2xl font-display text-3xl italic text-ink sm:text-4xl">
            Built for the operator, not the creator.
          </h2>
          <p className="balance mx-auto mt-4 max-w-xl text-inkSoft">
            This market is smaller than consumer AI writing tools, and the wedge is narrow on
            purpose. Validate it matters before you take our word for it.
          </p>
        </motion.div>

        {/* Two positions closing in on each other, like carbon paper pages
            brought together — not a generic side-by-side fade. */}
        <div className="mt-12 grid overflow-hidden rounded-lg border border-line sm:grid-cols-2">
          <motion.div
            initial={reduce ? undefined : { opacity: 0, x: -36 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-line bg-white p-7 sm:border-b-0 sm:border-r"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-inkSoft">{ROW.them}</span>
            <p className="mt-3 text-[15px] leading-relaxed text-inkSoft">{ROW.them2}</p>
          </motion.div>
          <motion.div
            initial={reduce ? undefined : { opacity: 0, x: 36 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="bg-carbonSoft p-7"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-carbon">{ROW.us}</span>
            <p className="mt-3 text-[15px] leading-relaxed text-ink">{ROW.us2}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
