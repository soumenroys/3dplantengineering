// app/chapters/[slug]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BOOK, CHAPTERS, SITE_URL, amazonUrl, withUTM } from "@/lib/book";

export function generateStaticParams() {
  return CHAPTERS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = CHAPTERS.find((x) => x.slug === slug);
  if (!c) return {};
  // Search results show about 155 characters: keep whole sentences up to that length,
  // and cut a long sentence at a word boundary if one sentence alone is too short.
  const short = (() => {
    let out = "";
    for (const sent of c.summary.match(/[^.!?]+[.!?]+/g) ?? [c.summary]) {
      if ((out + sent).trim().length <= 158) { out += sent; continue; }
      if (out.trim().length < 100) out = (out + sent).slice(0, 155).replace(/\s+\S*$/, "") + "…";
      break;
    }
    return out.trim();
  })();
  return {
    title: `Ch. ${c.n}: ${c.title}`,
    description: short,
    alternates: { canonical: `/chapters/${c.slug}` },
    openGraph: {
      title: `Chapter ${c.n}: ${c.title}`,
      description: short,
      url: `${SITE_URL}/chapters/${c.slug}`,
      images: [{ url: "/og/og-default.png", width: 1200, height: 630, alt: "Mastering 3D Plant Engineering, Digitalisation & Automation" }],
    },
  };
}

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = CHAPTERS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const c = CHAPTERS[i];
  const prev = CHAPTERS[i - 1];
  const next = CHAPTERS[i + 1];

  const crumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Chapters", item: `${SITE_URL}/chapters` },
      { "@type": "ListItem", position: 3, name: c.title, item: `${SITE_URL}/chapters/${c.slug}` },
    ],
  };

  const chapterLd = {
    "@context": "https://schema.org",
    "@type": "Chapter",
    name: c.title,
    position: c.n,
    description: c.summary,
    url: `${SITE_URL}/chapters/${c.slug}`,
    image: `${SITE_URL}${c.figure.src}`,
    about: c.sections,
    isPartOf: { "@type": "Book", "@id": `${SITE_URL}/#book`, name: BOOK.title, isbn: BOOK.isbn },
  };

  return (
    <section className="sec">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(chapterLd) }} />
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span>/</span> <Link href="/chapters">Chapters</Link> <span>/</span> <span>Chapter {c.n}</span>
        </nav>
        <div className="kick">Chapter {c.n} · {c.kicker}</div>
        <h1 className="page-h">{c.title}</h1>

        <div className="chap-layout">
          <article>
            <p className="prose-site" style={{ fontSize: 18 }}>{c.summary}</p>

            <h2 className="sub-h">Key ideas</h2>
            <div className="ideas">
              {c.ideas.map((t, k) => (
                <div key={t} className="card idea rv">
                  <span>{String(k + 1).padStart(2, "0")}</span>
                  <p>{t}</p>
                </div>
              ))}
            </div>

            <figure className="card chap-fig rv">
              <Image src={c.figure.src} alt={c.figure.caption} width={c.figure.w} height={c.figure.h} sizes="(max-width: 980px) 100vw, 760px" />
              <figcaption>{c.figure.caption}</figcaption>
            </figure>

            <h2 className="sub-h">What the chapter covers</h2>
            <ol className="sec-list">
              {c.sections.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </article>

          <aside>
            <div className="card" style={{ padding: 20 }}>
              <small className="mono" style={{ color: "var(--muted)", fontSize: 11, textTransform: "uppercase", letterSpacing: ".08em" }}>Read the full chapter</small>
              <p style={{ margin: "8px 0 14px", color: "var(--ink2)", fontSize: 14 }}>{BOOK.title}, by S. B. Sengupta &amp;{" "}
                <a href="https://soumenroy.com" target="_blank" rel="noopener" style={{ color: "var(--accent)" }}>Soumen Roy</a>.
              </p>
              <div style={{ display: "grid", gap: 8 }}>
                <Link className="btn pri" href="/#buy">Buy in your country</Link>
                <a className="btn ghost" href={withUTM(amazonUrl("IN"), `chapter-${c.n}`)} target="_blank" rel="noopener">Amazon India</a>
                <a className="btn ghost" href={withUTM(amazonUrl("US"), `chapter-${c.n}`)} target="_blank" rel="noopener">Amazon.com</a>
                <a className="btn ghost" href={BOOK.sample} target="_blank" rel="noopener">Read a free sample</a>
              </div>
            </div>
            <div className="card" style={{ padding: 20 }}>
              <small className="mono" style={{ color: "var(--muted)", fontSize: 11, textTransform: "uppercase", letterSpacing: ".08em" }}>Themes</small>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
                {c.themes.map((t) => (
                  <Link key={t} className="chip" href={`/chapters?theme=${encodeURIComponent(t)}`} title={`All chapters on ${t}`}>
                    {t} →
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <nav className="chap-nav" aria-label="Chapter navigation">
          {prev ? (
            <Link className="card" href={`/chapters/${prev.slug}`}>
              <small>← Chapter {prev.n}</small>
              <span>{prev.title}</span>
            </Link>
          ) : (
            <Link className="card" href="/chapters">
              <small>← All chapters</small>
              <span>Table of contents</span>
            </Link>
          )}
          {next ? (
            <Link className="card" href={`/chapters/${next.slug}`} style={{ textAlign: "right" }}>
              <small>Chapter {next.n} →</small>
              <span>{next.title}</span>
            </Link>
          ) : (
            <Link className="card" href="/#buy" style={{ textAlign: "right" }}>
              <small>Get the book →</small>
              <span>Buy in your country</span>
            </Link>
          )}
        </nav>
      </div>
    </section>
  );
}
