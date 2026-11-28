// app/chapters/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BOOK, CHAPTERS } from "@/lib/book";

export const metadata: Metadata = {
  title: "All nine chapters",
  description:
    "The nine chapters of Mastering 3D Plant Engineering, Digitalisation & Automation: summaries, key ideas, sections and figures.",
  alternates: { canonical: "/chapters" },
};

export default function ChaptersIndex() {
  return (
    <section className="sec">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span>/</span> <span>Chapters</span>
        </nav>
        <div className="kick">Table of contents</div>
        <h1 className="page-h">Nine chapters, from fundamentals to Industry 4.0</h1>
        <p className="lead" style={{ color: "var(--ink2)", maxWidth: 720 }}>
          Each chapter below has its own page with a summary, the key ideas, every section heading and a figure from {BOOK.short}.
        </p>

        <div className="chlist">
          {CHAPTERS.map((c) => (
            <Link key={c.slug} href={`/chapters/${c.slug}`} className="card chrow rv">
              <div className="chrow-n">{String(c.n).padStart(2, "0")}</div>
              <div>
                <small>{c.kicker}</small>
                <h2>{c.title}</h2>
                <p>{c.summary}</p>
                <div className="chrow-t">
                  {c.themes.map((t) => (
                    <span key={t} className="chip" style={{ cursor: "inherit" }}>{t}</span>
                  ))}
                </div>
              </div>
              <Image src={c.figure.src} alt="" width={c.figure.w} height={c.figure.h} className="chrow-img" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
