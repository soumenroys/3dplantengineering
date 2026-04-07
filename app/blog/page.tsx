// app/blog/page.tsx
import Link from "next/link";
import { posts } from "../lib/posts"; // <-- inside app/lib now
import type { Metadata } from "next";

const SITE_URL = "https://www.3dplantengineering.com";

export const metadata: Metadata = {
  title: "Blog — 3D Plant Engineering",
  description: "Implementation notes, case studies, and tool tips on 3D plant engineering, BIM, LiDAR, and Industry 4.0.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/blog`,
    siteName: "3D Plant Engineering",
    title: "Blog — 3D Plant Engineering",
    description: "Implementation notes, case studies, and tool tips on 3D plant engineering, BIM, LiDAR, and Industry 4.0.",
    images: [{ url: `${SITE_URL}/og/og-default.png`, width: 1200, height: 630, alt: "3D Plant Engineering Blog" }],
  },
};

// Deterministic date formatter to avoid hydration mismatches
function formatDateDDMMYYYY(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  const day = String(d.getUTCDate()).padStart(2, "0");
  const month = String(d.getUTCMonth() + 1).padStart(2, "0");
  const year = d.getUTCFullYear();
  return `${day}/${month}/${year}`;
}

export default function BlogIndex() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
    ],
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Blog — 3D Plant Engineering",
    description: "Implementation notes, case studies, and tool tips on 3D plant engineering, BIM, LiDAR, and Industry 4.0.",
    url: `${SITE_URL}/blog`,
    publisher: { "@type": "Organization", name: "3D Plant Engineering", url: SITE_URL },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
    <div className="mx-auto max-w-7xl px-4 py-16 text-white">
      <header className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-orange-400">
          Articles
        </p>
        <h1 className="text-3xl md:text-4xl font-bold">Blog</h1>
        <p className="mt-3 max-w-2xl text-white/70">
          Implementation notes, case studies, and tool tips.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {posts.map((p) => (
          <article
            key={p.slug}
            className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/0 p-6 shadow-inner"
          >
            <p className="text-xs text-white/60">{formatDateDDMMYYYY(p.date)}</p>
            <h2 className="mt-1 text-lg font-semibold">{p.title}</h2>
            <p className="mt-2 text-sm text-white/70">{p.excerpt}</p>
            <div className="mt-4">
              <Link
                href={`/blog/${p.slug}`}
                className="inline-flex items-center rounded-2xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 hover:bg-white/10"
              >
                Read more →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
    </>
  );
}
