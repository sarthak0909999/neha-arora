// file: src/components/sections/BrandIntro.tsx
// SECTION 04 — brand introduction. Asymmetric editorial split: full-height
// portrait left, typed column right. Mask reveal on the image, word-rise on
// the heading. Concept copy, flagged as such.

import Image from "next/image";
import { images } from "@/config/images";
import { brandIntro } from "@/config/site";
import { BlockReveal, MaskReveal, SplitRise } from "@/components/motion/Reveal";

export function BrandIntro() {
  return (
    <section
      id="story"
      className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-12 px-6 py-24 md:px-[6vw] md:py-32 lg:grid-cols-12 lg:gap-16"
    >
      <MaskReveal className="lg:col-span-6 lg:col-start-1" from="left">
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <Image
            src={images["brand-portrait"].src}
            alt={images["brand-portrait"].alt}
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover"
          />
        </div>
      </MaskReveal>

      <div className="lg:col-span-5 lg:col-start-8">
        <p className="mb-8 font-sans text-[0.64rem] uppercase tracking-[0.34em] text-gold">
          The House
        </p>
        <h2 className="font-display text-[clamp(2.1rem,4vw,3.4rem)] font-light leading-[1.04] text-charcoal">
          <SplitRise text={brandIntro.heading} />
        </h2>
        <BlockReveal delay={0.15} className="mt-8">
          <p className="max-w-[42ch] text-[1.02rem] leading-relaxed text-charcoal/75">
            {brandIntro.body}
          </p>
          <p className="mt-6 font-sans text-[0.66rem] uppercase tracking-[0.22em] text-charcoal/40">
            {brandIntro.note}
          </p>
        </BlockReveal>
      </div>
    </section>
  );
}