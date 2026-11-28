// components/SiteHeader.tsx
// Pill navigation in the same style as soumenroy.com, with a theme toggle and
// a full-screen drawer on small screens.
"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PORTFOLIO_URL } from "@/lib/book";

function subscribeTheme(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
}
const readTheme = (): "light" | "dark" => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export function useTheme() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "light" as const);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  return { theme, toggle };
}

export function ThemeIcon({ theme }: { theme: "light" | "dark" }) {
  return theme === "dark" ? (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

const LINKS = [
  { href: "/#about", label: "The book" },
  { href: "/chapters", label: "Chapters" },
  { href: "/#explore", label: "Explore" },
  { href: "/#authors", label: "Authors" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navPath, setNavPath] = useState(pathname);
  if (navPath !== pathname) {
    setNavPath(pathname);
    setDrawer(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  const active = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(href + "/"));

  return (
    <header className={`site-head${scrolled ? " scrolled" : ""}`}>
      <div className="wrap">
        <Link className="brand" href="/">
          <span className="mark">3D</span>
          <span>
            3D Plant Engineering
            <small>The book · S. B. Sengupta &amp; Soumen Roy</small>
          </span>
        </Link>
        <nav className="nav" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <a href={PORTFOLIO_URL} target="_blank" rel="noopener">
            Soumen Roy ↗
          </a>
          <button className="theme-btn" onClick={toggle} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            <ThemeIcon theme={theme} />
          </button>
          <Link className="cta" href="/#buy">
            Buy the book
          </Link>
        </nav>
        <button className="burger" onClick={() => setDrawer(true)} aria-expanded={drawer} aria-controls="drawer">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          Menu
        </button>
      </div>
      {drawer && (
        <div className="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="top">
            <Link className="brand" href="/" onClick={() => setDrawer(false)}>
              <span className="mark">3D</span>3D Plant Engineering
            </Link>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="burger" onClick={toggle} aria-label="Switch theme">
                <ThemeIcon theme={theme} />
              </button>
              <button className="burger" onClick={() => setDrawer(false)} aria-label="Close menu">
                ✕
              </button>
            </div>
          </div>
          <Link className="l" href="/" onClick={() => setDrawer(false)}>Home</Link>
          {LINKS.map((l) => (
            <Link key={l.href} className="l" href={l.href} onClick={() => setDrawer(false)}>
              {l.label}
            </Link>
          ))}
          <Link className="l" href="/#buy" onClick={() => setDrawer(false)}>Buy the book</Link>
          <a className="l" href={PORTFOLIO_URL} target="_blank" rel="noopener">Soumen Roy&apos;s portfolio ↗</a>
        </div>
      )}
    </header>
  );
}
