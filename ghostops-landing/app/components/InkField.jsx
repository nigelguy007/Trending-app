"use client";
import { useEffect, useRef } from "react";

// "Carbon copy" hero motion — carbon-blue ink diffusing through the
// porcelain ground, like pressure transferring through carbon paper.
// Blots drift on their own slow paths AND lean subtly toward the cursor,
// like pressure following a stylus across the top sheet — the one place
// in the whole GhostOps surface allowed to react to you directly.
export default function InkField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf, w, h, dpr;
    const pointer = { x: 0.5, y: 0.35, tx: 0.5, ty: 0.35 };

    const blots = [
      { color: "43,76,155", x: 0.24, y: 0.38, r: 0.46, sx: 0.00012, sy: 0.0001, t: 0, a: 0.55, lean: 0.05 },
      { color: "16,26,58", x: 0.78, y: 0.22, r: 0.38, sx: -0.00009, sy: 0.00013, t: 900, a: 0.42, lean: 0.03 },
      { color: "70,100,178", x: 0.55, y: 0.82, r: 0.42, sx: 0.0001, sy: -0.00011, t: 1600, a: 0.48, lean: 0.06 },
      { color: "150,168,222", x: 0.88, y: 0.7, r: 0.3, sx: -0.00013, sy: -0.00009, t: 2400, a: 0.4, lean: 0.04 },
      { color: "43,76,155", x: 0.1, y: 0.75, r: 0.28, sx: 0.00015, sy: 0.00012, t: 3100, a: 0.35, lean: 0.05 },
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

    function onPointer(e) {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - rect.left) / rect.width;
      pointer.ty = (e.clientY - rect.top) / rect.height;
    }
    if (!reduce) window.addEventListener("pointermove", onPointer);

    function draw(time) {
      pointer.x += (pointer.tx - pointer.x) * 0.02;
      pointer.y += (pointer.ty - pointer.y) * 0.02;
      const leanX = pointer.x - 0.5;
      const leanY = pointer.y - 0.35;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#F5F6F4";
      ctx.fillRect(0, 0, w, h);
      ctx.filter = "blur(34px)";
      blots.forEach((b) => {
        const t = time + b.t;
        const cx = (b.x + Math.sin(t * b.sx) * 0.09 + leanX * b.lean) * w;
        const cy = (b.y + Math.cos(t * b.sy) * 0.09 + leanY * b.lean) * h;
        const r = b.r * Math.max(w, h);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        grad.addColorStop(0, `rgba(${b.color},${b.a})`);
        grad.addColorStop(0.6, `rgba(${b.color},${b.a * 0.5})`);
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
      window.removeEventListener("pointermove", onPointer);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
