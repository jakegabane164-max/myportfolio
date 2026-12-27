"use client";
import { useEffect, useRef } from "react";

// A rotating 3D network of connected nodes drawn behind the page.
export default function Network() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rand = () => Math.random() * 2 - 1;
    const nodes = Array.from({ length: window.innerWidth < 640 ? 40 : 80 }, () => [rand(), rand(), rand()]);
    let w = 0, h = 0, frame = 0, mouse = 0;
    const draw = (t: number) => {
      const a = t / 14000 + mouse, cos = Math.cos(a), sin = Math.sin(a);
      ctx.clearRect(0, 0, w, h);
      const pts = nodes.map(([x, y, z]) => {
        const rz = x * sin + z * cos, s = 2.4 / (2.4 + rz);
        return { x: w / 2 + (x * cos - z * sin) * s * w * 0.55, y: h / 2 + y * s * h * 0.55, s };
      });
      pts.forEach((p, i) => {
        ctx.fillStyle = `rgba(227,172,108,${0.25 * p.s})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, 2 * p.s, 0, Math.PI * 2); ctx.fill();
        for (const q of pts.slice(i + 1)) {
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 150) {
            ctx.strokeStyle = `rgba(184,119,80,${0.3 * (1 - d / 150)})`;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      });
      if (!still) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight;
      cancelAnimationFrame(frame); draw(performance.now());
    };
    const move = (e: PointerEvent) => { mouse = (e.clientX / w - 0.5) * 0.5; };
    resize();
    window.addEventListener("resize", resize);
    if (!still) window.addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />;
}
