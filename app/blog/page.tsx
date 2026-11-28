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
      <section className="sec">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Blog</span>
          </nav>
          <div className="kick">Articles</div>
          <h1 className="page-h">Blog</h1>
          <p style={{ color: "var(--ink2)", maxWidth: 1120, margin: 0 }}>Implementation notes, case studies, and tool tips.</p>
          <div className="posts">
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="card post-card rv">
                <time dateTime={p.date}>{formatDateDDMMYYYY(p.date)}</time>
                <h2>{p.title}</h2>
                <p>{p.excerpt}</p>
                <span>Read more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
