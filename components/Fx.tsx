// components/Fx.tsx
// Scroll reveal (.rv → .in), a gold read-progress bar, and count-up numbers
// (data-count). Re-scans on every route change.
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Fx() {
  const pathname = usePathname();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".rv:not(.in)"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("in");
          io.unobserve(el);
          el.querySelectorAll<HTMLElement>("[data-count]").forEach((n) => {
            const to = Number(n.dataset.count);
            if (!Number.isFinite(to)) return;
            const t0 = performance.now();
            const step = (t: number) => {
              const p = Math.min(1, (t - t0) / 900);
              n.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          });
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));

    const bar = document.getElementById("progress");
    const onScroll = () => {
      if (!bar) return;
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, [pathname]);
  return <div className="progress" id="progress" aria-hidden="true" />;
}
