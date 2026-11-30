// file: src/components/motion/Magnetic.tsx
// Magnetic wrap for CTAs. Graduated pull toward the pointer (not a snap),
// spring return on leave, ~2% scale while pulled. No-op under reduced motion.

"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

export function Magnetic({ children, className = "", strength = 0.28 }: MagneticProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const rx = useSpring(0, { stiffness: 220, damping: 22, mass: 0.6 });
  const ry = useSpring(0, { stiffness: 220, damping: 22, mass: 0.6 });

  if (reduced) {
    return <span className={className}>{children}</span>;
  }

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    rx.set((e.clientX - (r.left + r.width / 2)) * strength);
    ry.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.span
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x: rx, y: ry }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </motion.span>
  );
}