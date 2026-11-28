// components/ChapterExplorer.tsx
// Nine chapter cards with theme filters. A card opens a side sheet with the
// summary, key ideas, sections and a figure from the book, plus a link to the
// chapter's own page.
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CHAPTERS, THEMES, type Theme } from "@/lib/book";

export default function ChapterExplorer() {
  const [theme, setTheme] = useState<Theme | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const ch = open === null ? null : CHAPTERS[open];

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter chapters by theme">
        <button className="chip" aria-pressed={theme === null} onClick={() => setTheme(null)}>
          All nine
        </button>
        {THEMES.map((t) => (
          <button key={t} className="chip" aria-pressed={theme === t} onClick={() => setTheme(theme === t ? null : t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="chgrid">
        {CHAPTERS.map((c, i) => (
          <button
            key={c.slug}
            className={`card ch rv${theme && !c.themes.includes(theme) ? " fade" : ""}`}
            onClick={() => setOpen(i)}
            aria-haspopup="dialog"
          >
            <span className="no">{String(c.n).padStart(2, "0")}</span>
            <h3>{c.title}</h3>
            <p>{c.kicker}</p>
            <span className="open">Open chapter →</span>
          </button>
        ))}
      </div>

      {ch && (
        <>
          <div className="sheet-bg" onClick={() => setOpen(null)} />
          <aside className="sheet" role="dialog" aria-modal="true" aria-label={`Chapter ${ch.n}`}>
            <button className="x" onClick={() => setOpen(null)} aria-label="Close">
              ×
            </button>
            <div className="kick">Chapter {ch.n} of 9</div>
            <h3>{ch.title}</h3>
            <p style={{ color: "var(--ink2)" }}>{ch.summary}</p>
            <b>Key ideas</b>
            <ul>
              {ch.ideas.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ch.figure.src} alt={ch.figure.caption} width={ch.figure.w} height={ch.figure.h} loading="lazy" />
              <figcaption>{ch.figure.caption}</figcaption>
            </figure>
            <b>Sections</b>
            <ul>
              {ch.sections.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 18 }}>
              <Link className="btn pri" href={`/chapters/${ch.slug}`}>
                Chapter page →
              </Link>
              <button className="btn ghost" disabled={open === 0} onClick={() => setOpen((open ?? 1) - 1)}>
                ← Prev
              </button>
              <button className="btn ghost" disabled={open === 8} onClick={() => setOpen((open ?? 0) + 1)}>
                Next →
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
