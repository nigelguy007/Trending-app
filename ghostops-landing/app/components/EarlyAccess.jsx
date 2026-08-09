"use client";
import { useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";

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

        <div className="mx-auto mt-8 flex min-h-[52px] max-w-md items-center justify-center">
          <AnimatePresence mode="wait">
            {sent ? (
              // The same approve-stamp motion the product itself uses on a decided draft.
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex items-center gap-2.5 font-mono text-sm text-carbon"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 shrink-0 rounded-full border border-carbon">
                  <motion.path
                    d="M6 12.5l4 4 8-9"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
                  />
                </svg>
                You're on the list — thank you.
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="flex w-full flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@agency.com"
                  className="flex-1 rounded-md border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-inkSoft/70 transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-carbon"
                />
                <motion.button
                  type="submit"
                  whileHover={reduce ? undefined : { scale: 1.03 }}
                  whileTap={reduce ? undefined : { scale: 0.96 }}
                  className="rounded-md bg-carbon px-6 py-3 text-sm font-semibold text-white"
                >
                  Request access
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
