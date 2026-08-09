"use client";
import { useEffect, useRef } from "react";

// Canvas-driven aurora field for the hero — three soft blobs of the accent
// colors drifting on independent paths, blurred and blended. Kept off the
// DOM/SVG so the motion cost is a single raster surface, not layout thrash.
export default function GradientField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf;
    let w, h, dpr;

    const blobs = [
      { color: "62,220,180", x: 0.3, y: 0.35, r: 0.55, sx: 0.00021, sy: 0.00017, t: 0 },
      { color: "132,119,242", x: 0.7, y: 0.3, r: 0.5, sx: -0.00018, sy: 0.00023, t: 700 },
      { color: "255,122,89", x: 0.5, y: 0.7, r: 0.42, sx: 0.00016, sy: -0.0002, t: 1500 },
    ];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    function draw(time) {
      ctx.clearRect(0, 0, w, h);
      ctx.filter = "blur(60px)";
      blobs.forEach((b) => {
        const t = time + b.t;
        const cx = (b.x + Math.sin(t * b.sx) * 0.12) * w;
        const cy = (b.y + Math.cos(t * b.sy) * 0.12) * h;
        const r = b.r * Math.max(w, h);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        grad.addColorStop(0, `rgba(${b.color},0.55)`);
        grad.addColorStop(1, `rgba(${b.color},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      });
      if (!reduce) raf = requestAnimationFrame(draw);
    }
    draw(0);
    if (reduce) draw(0);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
