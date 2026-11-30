// file: src/config/animations.ts
// NEHA ARORA — THE ATELIER · motion constants. One source for easing/duration.
// Philosophy: slow, controlled, editorial. Nothing bounces. Nothing decorative.
// Every consumer pairs these with a prefers-reduced-motion branch.

/** Mutable 4-number cubic-bezier tuples — GSAP's TweenVars accepts these
 *  directly (Motion accepts them too). Keep them mutable, not `as const`. */
export type Cubic = [number, number, number, number];

export const ease: { thread: Cubic; curtain: Cubic; rise: Cubic } = {
  /** Main out-ease — long tail, couture pacing. */
  thread: [0.16, 1, 0.3, 1],
  /** In-out for curtain wipes. */
  curtain: [0.65, 0, 0.35, 1],
  /** Text rise. */
  rise: [0.22, 1, 0.36, 1],
};

export const duration = {
  preloader: 1.6, // seconds — total intro, kept deliberately short
  textRise: 0.9,
  chapterReveal: 1.2,
  curtain: 1.2, // aperture open
  settle: 1.6, // counter-zoom inside the mask
  hover: 0.45,
} as const;

/** GSAP-ready progress functions from the same curves (GSAP's types want a
 *  function, Motion wants the tuple — both derive from these numbers). */
import { bezier } from "@/lib/ease";

export const gsapEase = {
  thread: bezier(...ease.thread),
  curtain: bezier(...ease.curtain),
  rise: bezier(...ease.rise),
} as const;

/** Stagger between lines/words in a typography reveal. */
export const stagger = { line: 0.08, word: 0.04 } as const;

/** ScrollTrigger scrub values — the trailing feel. 0 = snap, 2 = heavy lag. */
export const scrub = { aperture: 1.2, blinds: 2.0, parallax: 1.5 } as const;

/** Section anchors used by nav + active-section tracking. */
export const sections = {
  home: "home",
  story: "story",
  collections: "collections",
  atelier: "atelier",
  craft: "craft",
  process: "process",
  gallery: "gallery",
  consultation: "consultation",
} as const;