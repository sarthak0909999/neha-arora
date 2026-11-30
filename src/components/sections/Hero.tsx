// file: src/components/sections/Hero.tsx
// THE APERTURE — the one signature opening move.
// On the preloader's ready signal: the couture portrait opens right-to-left on
// a clip-path curtain while the image settles 1.35→1 behind it, the white mat
// draws itself around the frame, headline words rise through the gap, and the
// CTAs arrive last. After entrance, a gentle scrub parallax carries the frame
// up and the textile macro down as the operator scrolls away.
// reduced motion: everything renders final, no timeline.

"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";
import { images } from "@/config/images";
import { hero } from "@/config/site";
import { duration, gsapEase, scrub } from "@/config/animations";
import { useLenis, scrollToId } from "@/components/motion/SmoothScroll";
import { Magnetic } from "@/components/motion/Magnetic";
import { READY_EVENT } from "./Preloader";

const HEADLINE_WORDS = hero.headline.split(" ");

export function Hero() {
  const lenis = useLenis();
  const scopeRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [reduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const onReady = () => setReady(true);
    window.addEventListener(READY_EVENT, onReady);
    // Fallback if the preloader guard never fires (e.g. no-JS hydration race).
    const t = window.setTimeout(onReady, 2600);
    return () => {
      window.removeEventListener(READY_EVENT, onReady);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (!ready || reduced) return;
    const el = scopeRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: gsapEase.thread } });
      tl.to(".hero-frame", { clipPath: "inset(0% 0% 0% 0%)", duration: duration.curtain }, 0)
        .to(".hero-img", { scale: 1, duration: duration.settle, ease: "expo.out" }, 0)
        .to(".hero-mat", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.0, ease: gsapEase.curtain }, 0.15)
        .to(".hero-word > span", { yPercent: 0, duration: 1.0, stagger: 0.07, ease: gsapEase.rise }, 0.4)
        .to(".hero-eyebrow", { opacity: 1, y: 0, duration: 0.7 }, 0.45)
        .to(".hero-body", { opacity: 1, y: 0, duration: 0.9 }, 0.75)
        .to(".hero-cta", { opacity: 1, y: 0, duration: 0.8 }, 0.95)
        .to(".hero-hint", { opacity: 1, duration: 0.8 }, 1.15);

      gsap.to(".hero-img", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: scrub.parallax },
      });
      gsap.to(".hero-texture", {
        yPercent: -16,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: scrub.parallax },
      });
      gsap.to(".hero-copy", {
        opacity: 0,
        y: -24,
        ease: "none",
        scrollTrigger: { trigger: el, start: "40% top", end: "bottom top", scrub: 1 },
      });
    }, el);

    return () => ctx.revert();
  }, [ready, reduced]);

  const initial = (fallback: string, animated: string) => (reduced ? fallback : animated);

  return (
    <section
      id="home"
      ref={scopeRef}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-28 pb-14 md:justify-center md:pb-0"
    >
      {/* Editorial field: image right, text left, texture macro offset. */}
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 px-6 md:px-[6vw] lg:grid-cols-12">
        <div className="hero-copy order-2 lg:order-1 lg:col-span-5 xl:col-span-4">
          <p
            className="hero-eyebrow mb-6 font-sans text-[0.64rem] uppercase tracking-[0.34em] text-gold"
            style={{ opacity: reduced ? 1 : 0, transform: reduced ? "none" : "translateY(10px)" }}
          >
            {hero.eyebrow}
          </p>

          <h1 className="font-display text-[clamp(2.9rem,7vw,5.6rem)] font-light leading-[0.98] tracking-[-0.01em] text-charcoal">
            {HEADLINE_WORDS.map((word, i) => (
              <span key={`${word}-${i}`} className="hero-word block overflow-hidden pb-[0.06em]">
                <span
                  className="block"
                  style={{ transform: reduced ? "none" : "translateY(115%)" }}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p
            className="hero-body mt-8 max-w-[38ch] text-[1.02rem] leading-relaxed text-charcoal/75"
            style={{ opacity: reduced ? 1 : 0, transform: reduced ? "none" : "translateY(14px)" }}
          >
            {hero.supporting}
          </p>

          <div
            className="hero-cta mt-10 flex flex-wrap items-center gap-6"
            style={{ opacity: reduced ? 1 : 0, transform: reduced ? "none" : "translateY(14px)" }}
          >
            <Magnetic strength={0.22}>
              <button
                onClick={() => scrollToId(lenis, "collections")}
                data-cursor="knot"
                className="group relative overflow-hidden border border-charcoal bg-charcoal px-9 py-4 font-sans text-[0.7rem] uppercase tracking-[0.26em] text-ivory"
              >
                <span className="relative z-1 transition-colors duration-500 group-hover:text-charcoal">
                  {hero.primaryCta.label}
                </span>
                <span className="absolute inset-0 z-0 origin-bottom scale-y-0 bg-ivory transition-transform duration-500 [transition-timing-function:var(--ease-thread)] group-hover:scale-y-100" />
              </button>
            </Magnetic>

            <button
              onClick={() => scrollToId(lenis, "atelier")}
              data-cursor="link"
              className="group relative font-sans text-[0.7rem] uppercase tracking-[0.26em] text-charcoal"
            >
              {hero.secondaryCta.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 group-hover:scale-x-0" />
            </button>
          </div>
        </div>

        {/* Aperture frame */}
        <div className="relative order-1 lg:order-2 lg:col-span-7 xl:col-span-8">
          <div
            className="hero-frame relative aspect-[3/4] w-full overflow-hidden md:aspect-[4/5] lg:mr-[-4vw]"
            style={{ clipPath: initial("inset(0% 0% 0% 0%)", "inset(0% 100% 0% 0%)") }}
          >
            <Image
              src={images["hero-couture"].src}
              alt={images["hero-couture"].alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="hero-img object-cover"
              style={{ transform: reduced ? "none" : "scale(1.35)" }}
            />
            {/* White mat outline — drawn open like a frame around the photograph */}
            <div
              className="hero-mat pointer-events-none absolute inset-0 border border-pure/80"
              style={{ clipPath: initial("inset(0% 0% 0% 0%)", "inset(46% 48% 46% 48%)") }}
            />
          </div>

          {/* Textile macro, offset against the frame — parallax counterweight */}
          <div className="hero-texture absolute -bottom-6 left-0 hidden w-[34%] max-w-[240px] md:block lg:-left-[6%]">
            <div className="relative aspect-4/3 overflow-hidden border border-pure/60">
              <Image
                src={images["hero-texture"].src}
                alt={images["hero-texture"].alt}
                fill
                sizes="240px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indication */}
      <div
        className="hero-hint pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        style={{ opacity: reduced ? 1 : 0 }}
      >
        <span className="font-sans text-[0.58rem] uppercase tracking-[0.34em] text-charcoal/50">
          Scroll
        </span>
        <span className="relative block h-10 w-px overflow-hidden bg-beige">
          <span className="scroll-hint absolute inset-x-0 top-0 block h-4 bg-gold" />
        </span>
      </div>
    </section>
  );
}