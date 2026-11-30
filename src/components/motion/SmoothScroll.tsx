// file: src/components/motion/SmoothScroll.tsx
// One clock for the whole page: Lenis smooth scroll welded to the GSAP ticker,
// ScrollTrigger.update on every lenis scroll, lagSmoothing off so scrub math
// stays exact. Skipped entirely under prefers-reduced-motion (native scroll).
// Exposes the lenis instance so anchor navigation can glide to sections.

"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

/** Glide to a section id. Falls back to native scrolling when lenis is off. */
export function scrollToId(lenis: Lenis | null, id: string, offset = 90) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { offset: -offset, duration: 1.5 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return; // state stays null — native scrolling

    const l = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    });

    l.on("scroll", ScrollTrigger.update);

    // Lenis moves the scroll position without emitting native scroll events,
    // and its own "scroll" emit is sparse. The ticker that drives lenis.raf
    // therefore mirrors any scroll-position change as a native scroll event
    // and keeps ScrollTrigger in sync every frame — the behavior window
    // listeners (nav state, active section) expect.
    let lastScroll = -1;
    const tick = (time: number) => {
      l.raf(time * 1000);
      ScrollTrigger.update();
      if (window.scrollY !== lastScroll) {
        lastScroll = window.scrollY;
        window.dispatchEvent(new Event("scroll"));
      }
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Lazy images stretch the document after ScrollTrigger measures it —
    // refresh once everything has loaded or scrub triggers land wrong.
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    // Deferred one frame: the effect body must not setState synchronously.
    const id = requestAnimationFrame(() => setLenis(l));

    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(tick);
      l.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}