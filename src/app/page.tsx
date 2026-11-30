// file: src/app/page.tsx
// NEHA ARORA — THE ATELIER · the single page. Sections 01–10 assembled.
// Order: preloader → stitch → nav → hero → brand → chapters → craft →
// atelier process → gallery → consultation → footer.

import { Preloader } from "@/components/sections/Preloader";
import { ThreadLine } from "@/components/sections/ThreadLine";
import { Navigation } from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { BrandIntro } from "@/components/sections/BrandIntro";
import { Chapters } from "@/components/sections/Chapters";
import { Craft } from "@/components/sections/Craft";
import { Process } from "@/components/sections/Process";
import { Gallery } from "@/components/sections/Gallery";
import { Consultation } from "@/components/sections/Consultation";
import { Footer } from "@/components/sections/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ThreadCursor } from "@/components/motion/ThreadCursor";

export default function Page() {
  return (
    <SmoothScroll>
      <Preloader />
      <ThreadLine />
      <ThreadCursor />
      <Navigation />
      <main id="main">
        <Hero />
        <BrandIntro />
        <Chapters />
        <Craft />
        <Process />
        <Gallery />
        <Consultation />
      </main>
      <Footer />
    </SmoothScroll>
  );
}