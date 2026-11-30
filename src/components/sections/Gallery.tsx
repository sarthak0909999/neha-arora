// file: src/components/sections/Gallery.tsx
// SECTION 08 — Editorial gallery. Asymmetric mosaic, mixed ratios, staggered
// mask reveals, hover zoom with gold caption. No uniform grid.

import Image from "next/image";
import { images } from "@/config/images";
import { MaskReveal, SplitRise } from "@/components/motion/Reveal";

const PLATES = [
  { key: "gallery-1", span: "lg:col-span-5", ratio: "aspect-[4/5]", cap: "I", lift: "", pos: "center" },
  // Portrait source in a wide frame: bias the crop upward so the full-length
  // editorial keeps head and garment instead of cropping at the waist.
  { key: "gallery-2", span: "lg:col-span-7", ratio: "aspect-[16/10]", cap: "II", lift: "lg:mt-20", pos: "center 26%" },
  { key: "gallery-3", span: "lg:col-span-4", ratio: "aspect-[3/4]", cap: "III", lift: "lg:-mt-10", pos: "center" },
  { key: "gallery-4", span: "lg:col-span-4", ratio: "aspect-[3/4]", cap: "IV", lift: "lg:mt-24", pos: "center" },
  { key: "gallery-5", span: "lg:col-span-4", ratio: "aspect-square", cap: "V", lift: "lg:mt-6", pos: "center" },
  { key: "gallery-6", span: "lg:col-span-12", ratio: "aspect-[21/9]", cap: "VI", lift: "lg:-mt-14", pos: "center" },
] as const;

export function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-[1600px] px-6 md:px-[6vw]">
        <div className="mb-14 flex flex-col gap-5 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-6 font-sans text-[0.64rem] uppercase tracking-[0.34em] text-gold">
              Editorial
            </p>
            <h2
              id="gallery-title"
              className="font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-light leading-[1.04] text-charcoal"
            >
              <SplitRise text="The Campaign Room" />
            </h2>
          </div>
          <p className="max-w-[30ch] text-[0.86rem] leading-relaxed text-charcoal/55">
            Photography direction for the concept. Licensed demonstration imagery —
            to be replaced with the client&rsquo;s own campaign photography.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:gap-6 lg:grid-cols-12">
          {PLATES.map((plate, i) => {
            const slot = images[plate.key as keyof typeof images];
            return (
              <MaskReveal
                key={plate.key}
                delay={(i % 3) * 0.1}
                className={`${plate.span} ${plate.lift}`}
              >
                <figure className="group relative" data-cursor="link">
                  <div className={`relative w-full overflow-hidden ${plate.ratio}`}>
                    <Image
                      src={slot.src}
                      alt={slot.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-[1.2s] [transition-timing-function:var(--ease-thread)] group-hover:scale-[1.04]"
                      style={{ objectPosition: plate.pos }}
                    />
                    {/* Inset hairline — draws on like a mat on hover */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 border border-pure/0 transition-[border-color,opacity] duration-500 group-hover:border-pure/60"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-center gap-3 font-sans text-[0.58rem] uppercase tracking-[0.28em] text-charcoal/45">
                    <span className="text-gold">{plate.cap}</span>
                    <span className="h-px w-6 bg-beige" />
                    {slot.alt}
                  </figcaption>
                </figure>
              </MaskReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}