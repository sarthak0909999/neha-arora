// file: src/components/motion/ThreadCursor.tsx
// The Thread Cursor — a thin beige thread trailing the native pointer with a
// charcoal dot at its head. Knots gold over [data-cursor], carries a label from
// [data-cursor-text], inverts over [data-cursor-dark]. rAF loop parks when the
// pointer settles (zero idle cost). pointer:fine devices only; aria-hidden.

"use client";

import { useEffect, useRef } from "react";

export function ThreadCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const dot = dotRef.current;
    const thread = threadRef.current;
    const label = labelRef.current;
    if (!dot || !thread || !label) return;

    let px = -100;
    let py = -100;
    let dx = px;
    let dy = py;
    let tx = px;
    let ty = py;
    let angle = 0;
    let running = false;
    let shown = false;

    const render = () => {
      dx += (px - dx) * 0.4;
      dy += (py - dy) * 0.4;
      tx += (px - tx) * 0.14;
      ty += (py - ty) * 0.14;

      const velX = dx - tx;
      const velY = dy - ty;
      const vel = Math.hypot(velX, velY);
      if (vel > 1.2) {
        angle = (Math.atan2(velY, velX) * 180) / Math.PI + 90;
      }

      dot.style.transform = `translate3d(${dx - 2.5}px, ${dy - 2.5}px, 0)`;
      thread.style.transform = `translate3d(${tx - 0.5}px, ${ty - 0}px, 0) rotate(${angle}deg)`;

      const settled =
        Math.hypot(px - dx, py - dy) < 0.15 &&
        Math.hypot(px - tx, py - ty) < 0.15;
      if (settled) {
        running = false;
        return;
      }
      requestAnimationFrame(render);
    };

    const kick = () => {
      if (!running) {
        running = true;
        requestAnimationFrame(render);
      }
    };

    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!shown) {
        shown = true;
        dot.style.opacity = "1";
        thread.style.opacity = "1";
      }
      kick();
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const knot = target.closest("[data-cursor]");
      const labeled = target.closest("[data-cursor-text]");
      const dark = target.closest("[data-cursor-dark]");
      if (knot) thread.dataset.knot = "true";
      else thread.dataset.knot = "false";
      if (labeled) {
        label.textContent = labeled.getAttribute("data-cursor-text");
        label.style.opacity = "1";
      } else {
        label.style.opacity = "0";
      }
      if (dark) {
        dot.dataset.dark = "true";
        thread.dataset.dark = "true";
      } else {
        dot.dataset.dark = "false";
        thread.dataset.dark = "false";
      }
    };

    const onLeave = () => {
      dot.style.opacity = "0";
      thread.style.opacity = "0";
      label.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden>
      <div ref={threadRef} className="cursor-thread">
        <span
          ref={labelRef}
          className="absolute top-9 left-1/2 -translate-x-1/2 whitespace-nowrap font-sans text-[0.62rem] uppercase tracking-[0.28em] text-gold opacity-0 transition-opacity duration-300"
        />
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}