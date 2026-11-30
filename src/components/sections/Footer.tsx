// file: src/components/sections/Footer.tsx
// SECTION 10 — Minimal footer. Wordmark, brand statement, navigation,
// placeholder contact block, the required concept-disclosure line, and the
// photography-credit note.

"use client";

import { nav, site, footer } from "@/config/site";
import { useLenis, scrollToId } from "@/components/motion/SmoothScroll";

export function Footer() {
  const lenis = useLenis();

  return (
    <footer className="border-t border-beige/70 bg-ivory">
      <div className="mx-auto max-w-[1600px] px-6 py-20 md:px-[6vw] md:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-[1.05rem] font-light tracking-[0.36em] text-charcoal">
              {site.wordmark}
            </p>
            <p className="mt-6 max-w-[36ch] text-[0.9rem] leading-relaxed text-charcoal/60">
              {footer.statement}
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="mb-5 font-sans text-[0.58rem] uppercase tracking-[0.28em] text-charcoal/40">
              Explore
            </p>
            <ul className="flex flex-col gap-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => scrollToId(lenis, item.href.replace("#", ""))}
                    data-cursor="link"
                    className="font-sans text-[0.78rem] tracking-[0.06em] text-charcoal/70 transition-colors duration-300 hover:text-charcoal"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="mb-5 font-sans text-[0.58rem] uppercase tracking-[0.28em] text-charcoal/40">
              Contact — placeholders
            </p>
            <ul className="flex flex-col gap-3 font-sans text-[0.78rem] tracking-[0.06em] text-charcoal/70">
              <li>{site.contact.email}</li>
              <li>{site.contact.phone}</li>
              <li>{site.contact.instagramHandle}</li>
              <li>{site.contact.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-beige/60 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-[0.72rem] leading-relaxed text-charcoal/50">
            {footer.disclosure}
          </p>
          <p className="text-[0.72rem] leading-relaxed text-charcoal/40">
            Photography: Pexels License (demonstration imagery). Full credits in
            CREDITS.md.
          </p>
        </div>
        <p className="mt-3 font-sans text-[0.62rem] uppercase tracking-[0.24em] text-charcoal/35">
          © {site.year} {site.name} — concept demonstration
        </p>
      </div>
    </footer>
  );
}