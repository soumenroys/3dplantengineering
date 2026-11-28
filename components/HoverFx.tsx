// components/HoverFx.tsx
// Feeds the cursor position into --mx/--my on whatever button, capsule or card
// is under the pointer, so the CSS spotlight in app/globals.css can follow it.
"use client";

import { useEffect } from "react";

const SEL = [
  ".btn", ".chip", ".card", ".nav a", ".stores a", ".store-l", ".hot", ".layer-list button", ".dims button", ".pyr button", ".sec-list li",
].join(",");

export default function HoverFx() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    let frame = 0;
    let last: PointerEvent | null = null;
    const apply = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const el = (e.target as Element | null)?.closest?.(SEL) as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
