// file: src/hooks/useGsapContext.ts
// GSAP context wrapper — animations and ScrollTriggers created inside are
// automatically reverted on unmount. Zero leak on route change.

"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGsapContext<T extends HTMLElement>(setup: (scope: T) => void, deps: unknown[] = []) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => setup(el), el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}