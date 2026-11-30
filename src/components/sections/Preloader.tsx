// file: src/components/sections/Preloader.tsx
// The entry ritual. Wordmark breathes in, a thread rule fills once, the ivory
// panel lifts and dispatches "atelier:ready" — the Hero opens on that signal.
// Total ≤ ~1.6s. Under reduced motion the panel never renders.

"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { duration } from "@/config/animations";

export const READY_EVENT = "atelier:ready";

export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ready = () => window.dispatchEvent(new CustomEvent(READY_EVENT));

    if (reduced) {
      // Deferred one frame: the effect body must not setState synchronously.
      const skip = requestAnimationFrame(() => {
        setDone(true);
        ready();
      });
      return () => cancelAnimationFrame(skip);
    }

    const el = rootRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          ready();
        },
      });
      tl.fromTo(
        ".pre-mark span",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.06, ease: "power3.out" },
      )
        .fromTo(
          ".pre-rule",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, ease: "power2.inOut" },
          "-=0.35",
        )
        .to(".pre-label", { opacity: 1, duration: 0.4 }, "-=0.4")
        .to(el, {
          yPercent: -100,
          duration: 0.85,
          ease: "power4.inOut",
          delay: duration.preloader * 0.15,
        });
    }, el);

    // Safety: never let a failed timeline trap the operator behind the panel.
    const guard = window.setTimeout(() => {
      setDone(true);
      ready();
    }, 4000);

    return () => {
      ctx.revert();
      window.clearTimeout(guard);
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-ivory"
      aria-hidden
    >
      <div className="pre-mark flex items-baseline gap-[0.35em] font-display text-[clamp(1.6rem,4vw,2.6rem)] font-light tracking-[0.42em] text-charcoal">
        <span>N</span>
        <span>E</span>
        <span>H</span>
        <span>A</span>
        <span className="ml-[0.9em]">A</span>
        <span>R</span>
        <span>O</span>
        <span>R</span>
        <span>A</span>
      </div>
      <div className="mt-8 h-px w-40 origin-left bg-beige pre-rule" />
      <p className="pre-label mt-5 font-sans text-[0.62rem] uppercase tracking-[0.4em] text-gold opacity-0">
        The Atelier
      </p>
    </div>
  );
}