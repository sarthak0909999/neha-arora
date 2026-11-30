// file: src/components/sections/ThreadLine.tsx
// The Stitch — one beige 1px rail fixed down the left margin for the entire
// page. Scroll progress draws it (GSAP scrub); under reduced motion it renders
// static and full so the page never loses its spine.

"use client";

import gsap from "gsap";
import { useGsapContext } from "@/hooks/useGsapContext";

export function ThreadLine() {
  const ref = useGsapContext<HTMLDivElement>((el) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.style.transform = "scaleY(1)";
      return;
    }
    gsap.fromTo(
      el,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      },
    );
  });

  return <div ref={ref} className="stitch" data-testid="stitch" aria-hidden />;
}