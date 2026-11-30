// file: src/components/sections/Navigation.tsx
// Transparent over the hero; ivory + hairline after scroll. Center anchors,
// left wordmark, right appointment pill. Mobile: full-screen ivory overlay with
// staggered serif links. Active section tracked by IntersectionObserver.

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/config/site";
import { useLenis, scrollToId } from "@/components/motion/SmoothScroll";
import { Magnetic } from "@/components/motion/Magnetic";

const SECTION_IDS = ["home", "story", "collections", "atelier", "craft", "process", "gallery", "consultation"];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Active section = the last one whose top has passed the reading line
    // (40% viewport height). Polled on a slow interval: deterministic under
    // Lenis (which does not emit native scroll events) and immune to rAF
    // throttling on unfocused tabs. ~7 rect reads per tick — negligible.
    const measure = () => {
      const line = window.innerHeight * 0.4;
      let current = "home";
      let lastPast = "home";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line) lastPast = id;
        // The section actually occupying the reading line wins; tall sections
        // above the line must not steal it.
        if (r.top <= line && r.bottom > line) {
          current = id;
          break;
        }
        current = lastPast;
      }
      setActive((prev) => (prev === current ? prev : current));
    };
    measure();
    const timer = window.setInterval(measure, 150);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const go = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    // wait a frame so the body unlocks before lenis measures
    requestAnimationFrame(() => scrollToId(lenis, id));
  };

  return (
    <header
      data-testid="navigation"
      data-active={active}
      className={`fixed top-0 right-0 left-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled
          ? "border-b border-beige/60 bg-ivory/95"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-6 md:px-[6vw]">
        <button
          onClick={() => go("#home")}
          data-cursor="link"
          className={`font-display text-[0.95rem] font-light tracking-[0.34em] text-charcoal transition-all duration-500 ${
            scrolled ? "md:text-[0.85rem]" : ""
          }`}
        >
          {site.wordmark}
        </button>

        <ul className="hidden items-center gap-10 md:flex">
          {nav.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = active === id;
            return (
              <li key={item.href}>
                <button
                  onClick={() => go(item.href)}
                  data-cursor="link"
                  className={`relative font-sans text-[0.7rem] uppercase tracking-[0.26em] transition-colors duration-300 ${
                    isActive ? "text-charcoal" : "text-charcoal/55 hover:text-charcoal"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:block">
          <Magnetic strength={0.18}>
            <button
              onClick={() => go("#consultation")}
              data-cursor="knot"
              className="group relative border border-charcoal bg-charcoal px-6 py-2.5 font-sans text-[0.68rem] uppercase tracking-[0.24em] text-ivory transition-colors duration-300 hover:bg-transparent hover:text-charcoal"
            >
              Private Appointment
            </button>
          </Magnetic>
        </div>

        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="text-charcoal md:hidden"
        >
          <Menu size={20} strokeWidth={1.2} />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-60 flex flex-col bg-ivory md:hidden"
          >
            <div className="flex h-[72px] items-center justify-between px-6">
              <span className="font-display text-[0.95rem] font-light tracking-[0.34em]">
                {site.wordmark}
              </span>
              <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
                <X size={20} strokeWidth={1.2} />
              </button>
            </div>
            <div className="flex flex-1 flex-col justify-center gap-8 px-8">
              {[...nav, { label: "Private Appointment", href: "#consultation" }].map((item, i) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => go(item.href)}
                  className={`text-left font-display text-[2.2rem] font-light tracking-[0.04em] ${
                    item.label === "Private Appointment" ? "text-gold" : "text-charcoal"
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
            <p className="px-8 pb-10 font-sans text-[0.62rem] uppercase tracking-[0.3em] text-charcoal/45">
              {site.contact.location}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}