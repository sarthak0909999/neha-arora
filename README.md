# NEHA ARORA — THE ATELIER

A single-page luxury fashion-designer landing/portfolio concept. Independent
design proposal — **not an official brand website**, and Neha Arora has not
commissioned, approved, or endorsed it.

## What this is

A complete, polished, single-page experience (10 sections) demonstrating how a
bespoke couture designer could present a sophisticated digital presence:
editorial hero, brand introduction, three collection chapters, a craftsmanship
section, the bespoke process, an editorial gallery, and a private-consultation
enquiry path. No backend, no cart, no auth — per the brief.

**Creative direction:** "The Stitched Folio" — an archive (curator's folio)
with a tailor's thread running through it. The signature interaction is one
continuous beige stitch drawn down the left margin as you scroll, anchored by
gold knots at the three process stations, plus a camera-aperture hero reveal
and a thread cursor that knots over links.

## Stack

- Next.js 16 (App Router, Turbopack) · React 19 · TypeScript
- Tailwind CSS v4 (CSS-first tokens in `src/app/globals.css`)
- Motion for React (`motion`) — component reveals, magnetic CTAs, mobile menu
- GSAP + ScrollTrigger — scrubbed aperture hero, blinds wipe, thread draw
- Lenis — smooth scroll welded to the GSAP clock
- Lucide React — two icons (menu, close, WhatsApp)
- next/font — Cormorant Garamond (display serif) + Jost (body sans), self-hosted

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

## Structure

```
src/
  app/                 layout, page, metadata, OG image, not-found, robots, sitemap
  components/
    motion/            Reveal, Magnetic, ThreadCursor, SmoothScroll
    sections/          Preloader, Navigation, Hero, BrandIntro, Chapters, Craft,
                       Process, Gallery, Consultation, Footer, ThreadLine
  config/              site.ts (all copy + placeholders), images.ts (image manifest),
                       animations.ts (easing/duration tokens)
  hooks/               useGsapContext
  lib/                 ease.ts (cubic-bezier evaluator for GSAP)
public/images/         22 licensed demo photographs (see CREDITS.md)
```

## To make this real (operator handover)

1. **Photography** — replace `src` values in `src/config/images.ts` with the
   client's own shots (keep the slot keys), update alt text, delete retired
   rows from CREDITS.md. Remove the global `img` warm grade in globals.css if
   the client's photography is already graded.
2. **Contact details** — all in `src/config/site.ts` (`contact`): email, phone,
   WhatsApp number (digits only, international format), Instagram, location.
   Every one is currently a placeholder, labeled as such on the page.
3. **Craft figures** — the three figures in `craft.figures` are explicitly
   marked "illustrative". Replace with verified numbers or remove the band.
4. **Fonts** — swap the next/font imports in `src/app/layout.tsx` if the label
   has brand typefaces.
5. **Concept disclosure** — the footer disclosure line must stay until/unless
   this becomes an official site.

## Verification evidence (this bench)

- Production build: green, fully static (`/`, `/_not-found`, `/opengraph-image`,
  `/robots.txt` static; `/sitemap.xml` dynamic)
- `tsc --noEmit` and `eslint src`: clean
- Rendered QA in the in-app browser at 969 px (tablet band): zero console
  errors, zero failed requests; hero aperture + preloader play; nav anchor
  glides land at the 90 px offset; active-section underline tracks correctly
  (verified by class state at collections/story/atelier/home); the stitch rail
  draws with scroll (scaleY 0.163 at 3.4 k px); blinds wipe fires; form
  validation blocks empty submits; a valid submit produces the correct
  prefilled `wa.me` URL; the cursor inverts on the charcoal band; the
  `:focus-visible` gold ring and the `prefers-reduced-motion` block ship in the
  served CSS
- Fixed during QA and re-verified: `gsap` not imported in three files (console
  ReferenceError), `new Date()` in the client footer (prerender blocker),
  Lenis not emitting native scroll events (nav background + active tracking
  dead — now mirrored from the GSAP ticker), active-section rule picking the
  section above the reading line, ScrollTrigger measuring before lazy imagery
  loaded (refresh on `load`)

## Known limitations

- Verified live at 969 px viewport width only — the in-app browser exposes no
  viewport resize/emulation. The desktop (lg) and mobile (<768 px)
  compositions follow the Tailwind breakpoints but were not visually verified
  in this environment. Open `npm run dev` and check 1440/1024/768/390 before
  showing the client.
- The WhatsApp handoff uses the browser's `window.open` with a prefilled
  message; it is an enquiry path, not a booking system, and the disclosure
  text says so.
- Motion assumes a pointer-fine desktop for the custom cursor; touch devices
  get no cursor (by design) and native scrolling under reduced motion.
- Colour contrast: charcoal-on-ivory is the AA-safe primary pair; the gold
  accent is used only for labels/overlines, never body text on ivory.