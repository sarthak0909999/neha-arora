// file: src/app/not-found.tsx
// Minimal 404 in the atelier voice.

import Link from "next/link";
import { site } from "@/config/site";

export default function NotFound() {
  return (
    <div className="flex min-h-[100svh] flex-col items-center justify-center gap-8 bg-ivory px-6 text-center">
      <p className="font-display text-[0.95rem] font-light tracking-[0.36em] text-charcoal">
        {site.wordmark}
      </p>
      <h1 className="font-display text-[clamp(2.4rem,6vw,4rem)] font-light leading-none text-charcoal">
        This page has been retired.
      </h1>
      <Link
        href="/"
        className="border border-charcoal px-9 py-4 font-sans text-[0.7rem] uppercase tracking-[0.26em] text-charcoal transition-colors duration-300 hover:bg-charcoal hover:text-ivory"
      >
        Return to the atelier
      </Link>
    </div>
  );
}