// components/Book3D.tsx
// The real cover, spine and back cover as a CSS-3D book. Drag (or swipe) to
// turn it; it idles with a slow sway and a button flips it to the back.
"use client";

import { useEffect, useRef, useState } from "react";
import { BOOK } from "@/lib/book";

export default function Book3D() {
  const stage = useRef<HTMLDivElement>(null);
  const book = useRef<HTMLDivElement>(null);
  const [back, setBack] = useState(false);
  const st = useRef({ ry: -24, rx: 6, target: -24, drag: false, x0: 0, ry0: 0, idle: true, t: 0 });

  useEffect(() => {
    const s = st.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (stage.current) io.observe(stage.current);
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      if (s.idle && !s.drag && !reduce) s.target += Math.sin(t / 1400) * 0.12;
      s.ry += (s.target - s.ry) * 0.12;
      if (book.current) book.current.style.transform = `rotateX(${s.rx}deg) rotateY(${s.ry}deg)`;
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const down = (e: React.PointerEvent) => {
    const s = st.current;
    s.drag = true;
    s.idle = false;
    s.x0 = e.clientX;
    s.ry0 = s.target;
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const s = st.current;
    if (!s.drag) return;
    s.target = s.ry0 + (e.clientX - s.x0) * 0.6;
  };
  const up = () => {
    const s = st.current;
    if (!s.drag) return;
    s.drag = false;
    const showsBack = Math.cos((s.target * Math.PI) / 180) < 0;
    setBack(showsBack);
  };
  const flip = () => {
    const s = st.current;
    s.idle = false;
    s.target += 180;
    setBack(Math.cos((s.target * Math.PI) / 180) < 0);
  };

  return (
    <div
      className="book-stage"
      ref={stage}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      aria-label="3D view of the book. Drag to turn it."
      role="img"
    >
      <div className="glow" />
      <div className="book" ref={book}>
        <div className="face front">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BOOK.cover} alt="Front cover: Mastering 3D Plant Engineering, Digitalisation & Automation" width={722} height={1008} />
        </div>
        <div className="face back">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BOOK.back} alt="Back cover with highlights and author bios" width={836} height={1234} loading="lazy" decoding="async" />
        </div>
        <div className="spine">
          <span>MASTERING 3D PLANT ENGINEERING · SENGUPTA &amp; ROY</span>
        </div>
        <div className="pages" />
        <div className="edge-t" />
        <div className="edge-b" />
      </div>
      <div className="stage-hint">
        <span>Drag to turn</span>
        <button type="button" onClick={flip} onPointerDown={(e) => e.stopPropagation()}>
          {back ? "Show front" : "Show back cover"}
        </button>
      </div>
    </div>
  );
}
