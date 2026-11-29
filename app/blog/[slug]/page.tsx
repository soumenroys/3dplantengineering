// app/blog/[slug]/page.tsx
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { posts } from "../../lib/posts";

const SITE_URL = "https://www.3dplantengineering.com";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} — 3D Plant Engineering`,
      description: post.excerpt,
      type: "article",
      url: `${SITE_URL}/blog/${post.slug}`,
      siteName: "3D Plant Engineering",
      images: [{ url: `${SITE_URL}/og/og-default.png`, width: 1200, height: 630, alt: post.title }],
      publishedTime: post.date,
      authors: ["Soumen Roy"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} — 3D Plant Engineering`,
      description: post.excerpt,
      images: [`${SITE_URL}/og/og-default.png`],
    },
    alternates: { canonical: `${SITE_URL}/blog/${post.slug}` },
  };
}

function formatDateDDMMYYYY(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const yyyy = d.getUTCFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export default async function BlogPost(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "datePublished": post.date,
    "dateModified": post.date,
    "url": `${SITE_URL}/blog/${post.slug}`,
    "image": `${SITE_URL}/og/og-default.png`,
    "author": { "@type": "Person", "name": "Soumen Roy", "url": "https://www.soumenroy.com" },
    "publisher": {
      "@type": "Organization",
      "name": "3D Plant Engineering",
      "url": SITE_URL,
      "logo": { "@type": "ImageObject", "url": `${SITE_URL}/og/og-default.png` }
    },
    "mainEntityOfPage": { "@type": "WebPage", "@id": `${SITE_URL}/blog/${post.slug}` }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
      { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${SITE_URL}/blog` },
      { "@type": "ListItem", "position": 3, "name": post.title, "item": `${SITE_URL}/blog/${post.slug}` },
    ]
  };

  return (
    <section className="sec">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="wrap article">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span>/</span> <Link href="/blog">Blog</Link>
        </nav>
        <time dateTime={post.date} className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>{formatDateDDMMYYYY(post.date)}</time>
        <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>
          {" · By "}
          <a href="https://soumenroy.com" target="_blank" rel="noopener" style={{ color: "var(--accent)" }}>Soumen Roy</a>
        </span>
        <h1 className="page-h">{post.title}</h1>
        <div className="prose-site" style={{ marginTop: 20 }} dangerouslySetInnerHTML={{ __html: post.content }} />
        <div className="card" style={{ padding: 20, marginTop: 34, display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontWeight: 700 }}>Go deeper in the book: nine chapters on 3D plant engineering.</span>
          <span style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Link className="btn ghost" href="/chapters">Chapters</Link>
            <Link className="btn pri" href="/#buy">Buy the book</Link>
          </span>
        </div>
        <div style={{ marginTop: 22 }}>
          <Link href="/blog" style={{ color: "var(--accent)", fontWeight: 600 }}>← Back to Blog</Link>
        </div>
      </div>
    </section>
  );
}
