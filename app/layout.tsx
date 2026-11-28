// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Newsreader, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Fx from "@/components/Fx";
import HoverFx from "@/components/HoverFx";
import { AMAZON, BOOK, CHAPTERS, PORTFOLIO_URL, SITE_URL, SOCIAL } from "@/lib/book";

const display = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const serif = Newsreader({ subsets: ["latin"], style: ["italic"], variable: "--font-serif", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: "YsqUreLaQPl3_BF9H9gifoHyaDbje6Pdn7MAqBNj2FE" },
  title: {
    default: "Mastering 3D Plant Engineering, Digitalisation & Automation — the book",
    template: "%s | 3D Plant Engineering",
  },
  description:
    "Official website of 'Mastering 3D Plant Engineering, Digitalisation & Automation' by S. B. Sengupta and Soumen Roy. Nine chapters from 3D models and intelligent P&IDs to LiDAR, GPR, digital twins, cPLM and Industry 4.0. Buy on Amazon in 15 countries, Flipkart and White Falcon Publishing.",
  keywords: [
    "3D Plant Engineering",
    "Digitalisation",
    "Automation",
    "Industry 4.0",
    "BIM",
    "Digital Twin",
    "LiDAR",
    "Photogrammetry",
    "Ground Penetrating Radar",
    "cPLM",
    "ISO 19650",
    "Soumen Roy",
    "S. B. Sengupta",
  ],
  authors: [{ name: "S. B. Sengupta" }, { name: "Soumen Roy", url: PORTFOLIO_URL }],
  creator: "S. B. Sengupta and Soumen Roy",
  publisher: BOOK.publisher,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": `${SITE_URL}/rss.xml` },
  },
  openGraph: {
    type: "book",
    url: SITE_URL,
    siteName: "3D Plant Engineering",
    title: "Mastering 3D Plant Engineering, Digitalisation & Automation",
    description: "From intelligent 3D models to LiDAR, GPR, digital twins and Industry 4.0, in nine chapters.",
    images: [{ url: "/og/og-default.png", width: 1200, height: 630, alt: "Mastering 3D Plant Engineering — book cover" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mastering 3D Plant Engineering",
    description: "The book by S. B. Sengupta and Soumen Roy. Chapters, sample, and where to buy.",
    images: ["/og/og-default.png"],
  },
  robots: { index: true, follow: true },
  // ?v= busts the browser's favicon cache when the icon changes.
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/favicon-96x96.png?v=2", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F5F8" },
    { media: "(prefers-color-scheme: dark)", color: "#070C16" },
  ],
};

// Light is the default; a saved choice wins. Runs before paint, so no flash.
const THEME_INIT = `try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t;document.documentElement.classList.add('fx')}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  const bookLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": `${SITE_URL}/#book`,
    name: BOOK.title,
    inLanguage: "en",
    sameAs: [`https://www.amazon.in/dp/${BOOK.asin}`, "https://www.amazon.com/dp/B0F7M239VJ", "https://www.flipkart.com/product/p/itme?pid=9789349311763"],
    hasPart: CHAPTERS.map((c) => ({ "@type": "Chapter", position: c.n, name: c.title, url: `${SITE_URL}/chapters/${c.slug}` })),
    isbn: BOOK.isbn,
    bookFormat: "https://schema.org/Paperback",
    author: [
      { "@type": "Person", name: "Subhra Baran Sengupta", sameAs: "https://www.linkedin.com/in/subhra-sengupta-6aa3512a/" },
      { "@type": "Person", "@id": `${PORTFOLIO_URL}/#person`, name: "Soumen Roy", url: PORTFOLIO_URL, sameAs: ["https://www.linkedin.com/in/sowmenroy/", PORTFOLIO_URL] },
    ],
    publisher: { "@type": "Organization", name: BOOK.publisher },
    url: SITE_URL,
    image: `${SITE_URL}/images/cover.jpg`,
    about: ["3D plant engineering", "Plant design", "BIM", "Intelligent P&ID", "Digitalization", "Photogrammetry", "LiDAR", "Ground penetrating radar", "Digital twin", "Document management", "Capital project lifecycle management (cPLM)", "ISO 19650", "Industry 4.0"],
    offers: AMAZON.map((a) => ({ "@type": "Offer", url: `https://www.${a.domain}/dp/${BOOK.asin}`, seller: { "@type": "Organization", name: `Amazon ${a.name}` } })),
  };

  const siteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "3D Plant Engineering",
    url: SITE_URL,
    sameAs: [SOCIAL.linkedin, SOCIAL.youtube, SOCIAL.instagram, SOCIAL.facebook, SOCIAL.goodreads],
  };

  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${display.variable} ${serif.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body suppressHydrationWarning>
        <a href="#main" className="sr-only">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Fx />
        <HoverFx />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }} />

        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true,allow_google_signals:false,send_page_view:true});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
