// file: src/components/sections/Chapters.tsx
// SECTION 05 — Signature collections as chapters. Three oversized editorial
// rows; giant champagne numeral behind each frame; alternating offsets; hover
// lifts the photograph. Illustrative categories, stated on the section.

import Image from "next/image";
import { chapters } from "@/config/site";
import { images } from "@/config/images";
import { BlockReveal, MaskReveal, SplitRise } from "@/components/motion/Reveal";

export function Chapters() {
  return (
    <section
      id="collections"
      className="mx-auto max-w-[1600px] px-6 py-24 md:px-[6vw] md:py-32"
      aria-labelledby="collections-title"
    >
      <div className="mb-16 flex flex-col gap-6 md:mb-24 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-6 font-sans text-[0.64rem] uppercase tracking-[0.34em] text-gold">
            Collections
          </p>
          <h2
            id="collections-title"
            className="font-display text-[clamp(2.4rem,5vw,4.2rem)] font-light leading-[1.02] text-charcoal"
          >
            <SplitRise text="Curated Expressions" />
          </h2>
        </div>
        <p className="max-w-[34ch] text-[0.92rem] leading-relaxed text-charcoal/60">
          Three chapters of the atelier&rsquo;s work. Categories shown are
          illustrative for this concept demonstration.
        </p>
      </div>

      <div className="flex flex-col gap-24 md:gap-36">
        {chapters.map((chapter, i) => {
          const flipped = i % 2 === 1;
          const slot = images[chapter.image as keyof typeof images];
          return (
            <article
              key={chapter.index}
              data-cursor="knot"
              data-cursor-text={`Chapter ${chapter.index}`}
              className="chapter-frame group relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
            >
              {/* Champagne numeral, oversized, behind the frame */}
              <span
                aria-hidden
                className={`pointer-events-none absolute -top-16 hidden font-display text-[clamp(8rem,16vw,14rem)] font-light italic leading-none text-champagne lg:block ${
                  flipped ? "right-0" : "left-0"
                }`}
              >
                {chapter.index}
              </span>

              <MaskReveal
                className={`lg:col-span-7 ${flipped ? "lg:col-start-6" : "lg:col-start-1"}`}
                from={flipped ? "left" : "bottom"}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={slot.src}
                    alt={slot.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </div>
              </MaskReveal>

              <div
                className={`lg:col-span-4 ${
                  flipped
                    ? "lg:col-start-1 lg:row-start-1 lg:pr-10 lg:text-right"
                    : "lg:col-start-9 lg:pl-10"
                }`}
              >
                <p className="mb-4 font-sans text-[0.62rem] uppercase tracking-[0.32em] text-gold">
                  Chapter {chapter.index}
                </p>
                <h3 className="font-display text-[clamp(1.9rem,3.4vw,3rem)] font-light leading-[1.05] text-charcoal">
                  <SplitRise text={chapter.title} />
                </h3>
                <BlockReveal delay={0.1}>
                  <p className="mt-5 max-w-[30ch] text-[0.98rem] leading-relaxed text-charcoal/70">
                    {chapter.description}
                  </p>
                </BlockReveal>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}