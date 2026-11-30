// file: src/components/sections/Craft.tsx
// SECTION 06 — The art of craftsmanship. One full-bleed image behind a
// blinds-style wipe (the only scrub-free enter wipe of its kind on the page),
// three macro plates, and an explicitly illustrative figures band.
// No manufacturing claims: the note says so.

"use client";

import Image from "next/image";
import gsap from "gsap";
import { useGsapContext } from "@/hooks/useGsapContext";
import { images } from "@/config/images";
import { craft } from "@/config/site";
import { BlockReveal, MaskReveal, SplitRise } from "@/components/motion/Reveal";

const STRIPS = 9;

function Blinds() {
  const ref = useGsapContext<HTMLDivElement>((el) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const strips = gsap.utils.toArray<HTMLElement>(".blind", el);
    if (reduced) {
      strips.forEach((s) => (s.style.display = "none"));
      return;
    }
    gsap.fromTo(
      strips,
      { yPercent: 0 },
      {
        yPercent: -101,
        ease: "power3.inOut",
        duration: 1.1,
        stagger: { each: 0.035, from: "start" },
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
      },
    );
  });

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-10 flex" aria-hidden>
      {Array.from({ length: STRIPS }).map((_, i) => (
        <span key={i} className="blind h-full flex-1 bg-ivory" />
      ))}
    </div>
  );
}

export function Craft() {
  return (
    <section id="craft" className="py-24 md:py-32" aria-labelledby="craft-title">
      <div className="mx-auto max-w-[1600px] px-6 md:px-[6vw]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mb-6 font-sans text-[0.64rem] uppercase tracking-[0.34em] text-gold">
              Craftsmanship
            </p>
            <h2
              id="craft-title"
              className="font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-light leading-[1.04] text-charcoal"
            >
              <SplitRise text={craft.heading} />
            </h2>
          </div>
          <BlockReveal delay={0.15} className="lg:col-span-5 lg:col-start-8 lg:pt-16">
            <p className="max-w-[40ch] text-[1.02rem] leading-relaxed text-charcoal/75">
              {craft.body}
            </p>
          </BlockReveal>
        </div>
      </div>

      {/* Full-bleed strip with the single blinds wipe */}
      <div className="relative mt-16 h-[52vh] min-h-[340px] w-full overflow-hidden md:mt-20">
        <Image
          src={images["craft-loom"].src}
          alt={images["craft-loom"].alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <Blinds />
      </div>

      {/* Macro plates */}
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 px-6 pt-6 md:px-[6vw] lg:grid-cols-3">
        {(["craft-embroidery", "craft-thread", "atelier-tape"] as const).map((key, i) => (
          <MaskReveal key={key} delay={i * 0.12}>
            <figure className="group">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={images[key].src}
                  alt={images[key].alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  className="object-cover transition-transform duration-[1.1s] [transition-timing-function:var(--ease-thread)] group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-3 font-sans text-[0.6rem] uppercase tracking-[0.26em] text-charcoal/45">
                {["Embroidery", "Thread & needle", "The workbench"][i]}
              </figcaption>
            </figure>
          </MaskReveal>
        ))}
      </div>

      {/* Illustrative figures band — labeled, no claims */}
      <div className="mx-auto mt-20 max-w-[1600px] px-6 md:px-[6vw]">
        <div className="grid grid-cols-1 gap-10 border-t border-beige/70 pt-10 sm:grid-cols-3">
          {craft.figures.map((f) => (
            <BlockReveal key={f.label}>
              <p className="font-display text-[3.2rem] font-light leading-none text-charcoal">
                {f.value}
              </p>
              <p className="mt-3 font-sans text-[0.7rem] uppercase tracking-[0.24em] text-charcoal/60">
                {f.label}
              </p>
              <p className="mt-1 font-sans text-[0.58rem] uppercase tracking-[0.2em] text-gold">
                {f.note}
              </p>
            </BlockReveal>
          ))}
        </div>
        <p className="mt-8 max-w-[52ch] text-[0.78rem] leading-relaxed text-charcoal/45">
          {craft.note}
        </p>
      </div>
    </section>
  );
}