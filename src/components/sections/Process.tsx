// file: src/components/sections/Process.tsx
// SECTION 07 — THE ATELIER EXPERIENCE (redesigned).
// An editorial couture experience, not a three-step business process:
// full-bleed atelier opener, then three asymmetric large-format steps with
// staggered offsets, champagne ghost numerals, hover-scaling photography,
// hairline dividers, and gold knots on the page's stitch thread.
// Restrained motion only: mask reveals, staggered text, hover scale.

"use client";

import Image from "next/image";
import { process } from "@/config/site";
import { images } from "@/config/images";
import { BlockReveal, MaskReveal, SplitRise } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { useLenis, scrollToId } from "@/components/motion/SmoothScroll";

export function Process() {
  const lenis = useLenis();

  return (
    <section id="atelier" className="pb-8" aria-labelledby="atelier-title">
      {/* Header — eyebrow left, heading + lede on an offset column */}
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-6 pt-24 md:px-[6vw] md:pt-32 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-sans text-[0.64rem] uppercase tracking-[0.34em] text-gold">
            {process.eyebrow}
          </p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <h2
            id="atelier-title"
            className="font-display text-[clamp(2.3rem,4.6vw,4rem)] font-light leading-[1.03] text-charcoal"
          >
            <SplitRise text={process.heading} />
          </h2>
          <BlockReveal delay={0.12}>
            <p className="mt-8 max-w-[52ch] text-[1.05rem] leading-relaxed text-charcoal/75">
              {process.body}
            </p>
          </BlockReveal>
        </div>
      </div>

      {/* Full-bleed atelier environment — the stage before the steps */}
      <MaskReveal className="mt-14 md:mt-20" from="left">
        <div className="relative h-[46vh] min-h-[300px] w-full overflow-hidden md:h-[58vh]">
          <Image
            src={images["atelier-interior"].src}
            alt={images["atelier-interior"].alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </MaskReveal>

      {/* Three editorial steps — alternating asymmetric splits */}
      <div className="mx-auto max-w-[1600px] px-6 md:px-[6vw]">
        {process.steps.map((step, i) => {
          const flipped = i % 2 === 1;
          const slot = images[step.image as keyof typeof images];
          return (
            <article
              key={step.index}
              data-cursor="link"
              className={`group relative grid grid-cols-1 items-center gap-10 border-t border-beige/70 py-16 md:py-24 lg:grid-cols-12 lg:gap-0 ${
                flipped ? "lg:mt-24" : ""
              }`}
            >
              {/* Gold knot on the stitch thread */}
              <span
                aria-hidden
                className="absolute left-[calc(max(4vw,20px)-5px)] top-16 h-2.5 w-2.5 rounded-full bg-gold"
              />

              {/* Ghost numeral — quiet, editorial */}
              <span
                aria-hidden
                className={`pointer-events-none absolute -top-6 hidden font-display text-[clamp(6rem,11vw,10rem)] font-light italic leading-none text-champagne lg:block ${
                  flipped ? "left-0" : "right-0"
                }`}
              >
                {step.index}
              </span>

              <MaskReveal
                className={`lg:col-span-6 ${
                  flipped ? "lg:col-start-7" : "lg:col-start-1"
                }`}
                from={flipped ? "left" : "bottom"}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={slot.src}
                    alt={slot.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[1.3s] [transition-timing-function:var(--ease-thread)] group-hover:scale-[1.04]"
                  />
                </div>
              </MaskReveal>

              <div
                className={`lg:col-span-4 ${
                  flipped
                    ? "lg:col-start-1 lg:row-start-1 lg:pr-14"
                    : "lg:col-start-9 lg:pl-14"
                }`}
              >
                <p className="mb-5 font-sans text-[0.62rem] uppercase tracking-[0.32em] text-gold">
                  Step {step.index} — {step.title}
                </p>
                <h3 className="font-display text-[clamp(2rem,3.6vw,3.2rem)] font-light leading-[1.02] text-charcoal">
                  <SplitRise text={step.title} />
                </h3>
                <BlockReveal delay={0.1}>
                  <p className="mt-6 max-w-[34ch] text-[1rem] leading-relaxed text-charcoal/70">
                    {step.description}
                  </p>
                </BlockReveal>
              </div>
            </article>
          );
        })}

        {/* Closing CTA */}
        <div className="border-t border-beige/70 py-20 text-center md:py-28">
          <h3 className="font-display text-[clamp(1.6rem,3.4vw,2.6rem)] font-light uppercase tracking-[0.16em] text-charcoal">
            <SplitRise text={process.cta.heading} />
          </h3>
          <BlockReveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-[44ch] text-[1rem] leading-relaxed text-charcoal/70">
              {process.cta.text}
            </p>
          </BlockReveal>
          <div className="mt-12 flex justify-center">
            <Magnetic strength={0.2}>
              <button
                onClick={() => scrollToId(lenis, "consultation")}
                data-cursor="knot"
                className="group relative overflow-hidden border border-charcoal bg-charcoal px-10 py-4 font-sans text-[0.7rem] uppercase tracking-[0.26em] text-ivory"
              >
                <span className="relative z-1 transition-colors duration-500 group-hover:text-charcoal">
                  {process.cta.button}
                </span>
                <span className="absolute inset-0 z-0 origin-bottom scale-y-0 bg-ivory transition-transform duration-500 [transition-timing-function:var(--ease-thread)] group-hover:scale-y-100" />
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}