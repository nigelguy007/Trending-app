"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function EarlyAccess() {
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section id="early-access" className="relative overflow-hidden border-t border-line py-28">
      <motion.div
        initial={reduce ? undefined : { opacity: 0, y: 20 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto max-w-xl px-6 text-center"
      >
        <h2 className="balance font-display text-4xl italic text-ink sm:text-5xl">
          We're validating before we build.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-inkSoft">
          GhostOps is pre-launch. Leave your email and we'll bring you in with the first cohort —
          no spam, one message when the beta opens.
        </p>

        {sent ? (
          <p className="mt-8 font-mono text-sm text-carbon">You're on the list — thank you.</p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@agency.com"
              className="flex-1 rounded-md border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-inkSoft/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-carbon"
            />
            <button
              type="submit"
              className="rounded-md bg-carbon px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Request access
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
}
