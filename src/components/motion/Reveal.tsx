// file: src/components/motion/Reveal.tsx
// Motion-for-React reveal primitives.
//  - SplitRise   : word-level typography rise inside mask spans
//  - BlockReveal : fade + rise for copy blocks
//  - MaskReveal  : enter-once clip-path wipe for images and frames
// All three check prefers-reduced-motion and resolve instantly (content visible,
// never hidden) when reduced motion is on.

"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ElementType, ReactNode } from "react";
import { duration, ease, stagger } from "@/config/animations";

type SplitRiseProps = {
  text: string;
  className?: string;
  as?: ElementType;
  delay?: number;
  wordClassName?: string;
};

export function SplitRise({
  text,
  className = "",
  as: Tag = "span",
  delay = 0,
  wordClassName = "",
}: SplitRiseProps) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  if (reduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const container: Variants = {
    hidden: {},
    shown: { transition: { staggerChildren: stagger.word, delayChildren: delay } },
  };
  const word: Variants = {
    hidden: { y: "115%" },
    shown: {
      y: "0%",
      transition: { duration: duration.textRise, ease: ease.rise },
    },
  };

  return (
    <motion.span
      aria-label={text}
      className={`inline ${className}`}
      variants={container}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          aria-hidden
          className="inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <motion.span
            variants={word}
            className={`inline-block ${wordClassName}`}
            style={{ marginRight: i < words.length - 1 ? "0.26em" : 0 }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

type BlockRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: ElementType;
};

export function BlockReveal({
  children,
  className = "",
  delay = 0,
  y = 26,
  as: Tag = "div",
}: BlockRevealProps) {
  const reduced = useReducedMotion();
  if (reduced) return <Tag className={className}>{children}</Tag>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: duration.textRise, ease: ease.rise, delay }}
    >
      {children}
    </motion.div>
  );
}

type MaskRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** wipe direction */
  from?: "left" | "bottom";
};

export function MaskReveal({ children, className = "", delay = 0, from = "bottom" }: MaskRevealProps) {
  const reduced = useReducedMotion();
  const hidden = from === "left" ? "inset(0% 100% 0% 0%)" : "inset(100% 0% 0% 0%)";

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ clipPath: hidden }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: duration.chapterReveal, ease: ease.curtain, delay }}
    >
      {children}
    </motion.div>
  );
}