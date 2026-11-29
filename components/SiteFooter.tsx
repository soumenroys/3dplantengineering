// components/SiteFooter.tsx
import Link from "next/link";
import { BOOK, CHAPTERS, PORTFOLIO_URL, SOCIAL } from "@/lib/book";

export default function SiteFooter() {
  return (
    <footer className="sitemap">
      <div className="wrap cols">
        <div className="id">
          <p className="nm">{BOOK.short}</p>
          <p>Digitalisation &amp; Automation · by {BOOK.authors}</p>
          <p className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>ISBN {BOOK.isbn} · {BOOK.publisher}</p>
          <p style={{ marginTop: 12 }}>
            <a href={PORTFOLIO_URL} target="_blank" rel="noopener" style={{ color: "var(--accent)", fontWeight: 700 }}>
              Soumen Roy · soumenroy.com ↗
            </a>
            <a href="https://www.linkedin.com/in/sowmenroy/" target="_blank" rel="noopener" style={{ display: "block", marginTop: 6 }}>
              Soumen Roy on LinkedIn ↗
            </a>
          </p>
        </div>
        <div>
          <b>Chapters</b>
          {CHAPTERS.map((c) => (
            <Link key={c.slug} href={`/chapters/${c.slug}`}>
              {c.n}. {c.short}
            </Link>
          ))}
        </div>
        <div>
          <b>The book</b>
          <Link href="/#about">About the book</Link>
          <Link href="/#explore">Satellite to underground</Link>
          <Link href="/#frameworks">Frameworks</Link>
          <Link href="/#authors">Authors</Link>
          <Link href="/#buy">Where to buy</Link>
          <a href={BOOK.sample} target="_blank" rel="noopener">Sample (PDF)</a>
          <Link href="/blog">Blog</Link>
          <Link href="/#faq">FAQ</Link>
        </div>
        <div>
          <b>Follow</b>
          <a href={SOCIAL.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <a href={SOCIAL.youtube} target="_blank" rel="noopener">YouTube</a>
          <a href={SOCIAL.instagram} target="_blank" rel="noopener">Instagram</a>
          <a href={SOCIAL.facebook} target="_blank" rel="noopener">Facebook</a>
          <a href={SOCIAL.goodreads} target="_blank" rel="noopener">Goodreads</a>
          <a href={`mailto:${BOOK.email}`}>{BOOK.email}</a>
        </div>
      </div>
      <div className="wrap foot">
        <span>© {new Date().getFullYear()} 3D Plant Engineering</span>
        <span>
          <Link href="/rss.xml">RSS</Link> · <Link href="/sitemap.xml">Sitemap</Link>
        </span>
      </div>
    </footer>
  );
}
