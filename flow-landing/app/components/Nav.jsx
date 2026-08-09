"use client";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Nav() {
  const { scrollY } = useScroll();
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 0.72]);

  return (
    <motion.header
      style={{ borderColor: `rgba(35,44,54,${borderOpacity})`, backgroundColor: `rgba(11,15,20,${bgOpacity})` }}
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-2xl italic tracking-tight text-ink">
          Flow
        </a>
        <nav className="hidden items-center gap-8 text-sm text-inkSoft md:flex">
          <a href="#product" className="transition-colors hover:text-ink">Product</a>
          <a href="#pricing" className="transition-colors hover:text-ink">Pricing</a>
          <a href="#testimonials" className="transition-colors hover:text-ink">Testimonials</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href="#" className="hidden text-sm text-inkSoft transition-colors hover:text-ink sm:block">
            Sign in
          </a>
          <a
            href="#pricing"
            className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ground transition-colors hover:bg-teal"
          >
            Start free
          </a>
        </div>
      </div>
    </motion.header>
  );
}
