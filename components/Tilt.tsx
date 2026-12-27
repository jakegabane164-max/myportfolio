"use client";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export default function Tilt({ children, float }: { children: React.ReactNode; float?: boolean }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const rotateX = useSpring(x), rotateY = useSpring(y);
  return (
    <motion.div className="h-full" style={{ rotateX, rotateY, transformPerspective: 900 }}
      animate={float && !reduce ? { y: [0, -12, 0] } : undefined} transition={{ duration: 6, repeat: Infinity }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        y.set(((e.clientX - r.left) / r.width - 0.5) * 14);
        x.set((0.5 - (e.clientY - r.top) / r.height) * 14);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}
