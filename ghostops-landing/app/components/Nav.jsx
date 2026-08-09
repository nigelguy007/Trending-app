"use client";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Nav() {
  const { scrollY } = useScroll();
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 0.86]);

  return (
    <motion.header
      style={{ borderColor: `rgba(227,230,226,${borderOpacity})`, backgroundColor: `rgba(255,255,255,${bgOpacity})` }}
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-baseline gap-2.5">
          <span className="font-display text-xl font-semibold text-ink">GhostOps</span>
          <span className="rounded-[3px] border border-carbon px-1.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-carbon">
            CC
          </span>
        </div>
        <nav className="hidden items-center gap-8 text-sm text-inkSoft md:flex">
          <a href="#how" className="transition-colors hover:text-ink">How it works</a>
          <a href="#why" className="transition-colors hover:text-ink">Why GhostOps</a>
        </nav>
        <a
          href="#early-access"
          className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-carbon"
        >
          Get early access
        </a>
      </div>
    </motion.header>
  );
}
