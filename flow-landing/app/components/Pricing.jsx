"use client";
import { motion, useReducedMotion } from "framer-motion";
import { IconCheck } from "./icons";

const TIERS = [
  {
    name: "Solo",
    price: "9",
    unit: "/mo",
    tagline: "For individual focus practice.",
    features: ["Unlimited focus blocks", "Adaptive daily planning", "1 calendar sync", "Weekly review prompts"],
    highlight: false,
  },
  {
    name: "Team",
    price: "19",
    unit: "/mo / seat",
    tagline: "For teams building shared rituals.",
    features: [
      "Everything in Solo",
      "Shared focus-hour agreements",
      "Async standup rituals",
      "Team calendar sync",
      "Priority support",
    ],
    highlight: true,
  },
  {
    name: "Studio",
    price: "39",
    unit: "/mo / seat",
    tagline: "For agencies running client work.",
    features: ["Everything in Team", "Client workspace separation", "Custom rituals", "SSO", "Dedicated onboarding"],
    highlight: false,
  },
];

export default function Pricing() {
  const reduce = useReducedMotion();
  return (
    <section id="pricing" className="relative border-t border-line/70 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-inkSoft">Pricing</span>
          <h2 className="balance mt-4 font-display text-4xl italic text-ink sm:text-5xl">
            Simple, per seat, cancel anytime.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {TIERS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={reduce ? undefined : { opacity: 0, y: 24 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={reduce ? undefined : { y: -6 }}
              className={
                "relative flex flex-col rounded-2xl p-7 " +
                (t.highlight
                  ? "border border-teal/40 bg-gradient-to-b from-surface2 to-surface shadow-[0_0_60px_-20px_rgba(62,220,180,0.35)]"
                  : "border border-line bg-surface/60")
              }
            >
              {t.highlight && (
                <span className="absolute -top-3 left-7 rounded-full bg-teal px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ground">
                  Most teams choose this
                </span>
              )}
              <h3 className="text-lg font-semibold text-ink">{t.name}</h3>
              <p className="mt-1 text-sm text-inkSoft">{t.tagline}</p>
              <div className="mt-6 flex items-baseline gap-1 font-mono">
                <span className="text-4xl font-medium text-ink">${t.price}</span>
                <span className="text-sm text-inkSoft">{t.unit}</span>
              </div>
              <ul className="mt-7 flex-1 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-inkSoft">
                    <IconCheck className={"mt-0.5 h-4 w-4 shrink-0 " + (t.highlight ? "text-teal" : "text-inkSoft")} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={
                  "mt-8 rounded-full px-5 py-2.5 text-center text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98] " +
                  (t.highlight ? "bg-teal text-ground" : "border border-line text-ink hover:border-inkSoft")
                }
              >
                Start with {t.name}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
