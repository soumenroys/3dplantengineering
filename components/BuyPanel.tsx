// components/BuyPanel.tsx
// Every store the book is sold in. The Amazon store is pre-selected from the
// visitor's saved choice, then their language / time zone; any choice is
// remembered in the "country" cookie.
"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AMAZON, BOOK, OTHER_STORES, amazonUrl, withUTM, type CC } from "@/lib/book";
import { getCookieCountry, setCookieCountry } from "@/lib/client/country";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}
export const track = (name: string) => {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "click", { event_category: "outbound", event_label: name });
  }
};

function detect(): CC {
  const saved = getCookieCountry() as CC | undefined;
  if (saved) return saved;
  try {
    const lang = (navigator.language || "").toUpperCase();
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (lang.endsWith("-IN") || tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return "IN";
    const region = lang.split("-")[1];
    const map: Record<string, CC> = { GB: "UK", US: "US", CA: "CA", AU: "AU", DE: "DE", AT: "DE", FR: "FR", ES: "ES", IT: "IT", NL: "NL", PL: "PL", SE: "SE", JP: "JP", MX: "MX", BR: "BR" };
    if (region && map[region]) return map[region];
  } catch {}
  return "US";
}

// Shared across components on the page.
let current: CC | null = null;
const subs = new Set<() => void>();
const sub = (cb: () => void) => {
  subs.add(cb);
  return () => subs.delete(cb);
};
const get = () => current ?? "US";
export function useStore(): [CC, (c: CC) => void] {
  const cc = useSyncExternalStore(sub, get, () => "US" as CC);
  useEffect(() => {
    if (current === null) {
      current = detect();
      subs.forEach((f) => f());
    }
  }, []);
  const set = (c: CC) => {
    current = c;
    setCookieCountry(c);
    subs.forEach((f) => f());
  };
  return [cc, set];
}

export default function BuyPanel() {
  const [cc, setCc] = useStore();
  const [copied, setCopied] = useState(false);
  const store = AMAZON.find((a) => a.cc === cc) ?? AMAZON[1];
  const url = withUTM(amazonUrl(cc), `buy-${cc}`);
  const isIN = cc === "IN";

  return (
    <div className="buy">
      <div className="card main rv">
        <div className="kick">Amazon · 15 countries</div>
        <h3 style={{ margin: "8px 0 2px", fontSize: 22, letterSpacing: "-.02em" }}>Choose your Amazon store</h3>
        <p style={{ margin: 0, color: "var(--muted)", fontSize: 14 }}>Tap your country to open the book on that country&apos;s Amazon. Your nearest store is highlighted.</p>
        <div className="stores" role="group" aria-label="Amazon store">
          {AMAZON.map((a) => (
            <a
              key={a.cc}
              href={withUTM(amazonUrl(a.cc), `buy-${a.cc}`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-current={a.cc === cc ? "true" : undefined}
              onClick={() => {
                setCc(a.cc);
                track(`buy_amazon_${a.cc}`);
              }}
              title={`Open the book on ${a.domain}`}
            >
              <em aria-hidden="true">{a.flag}</em>
              {a.name.replace("United States", "USA").replace("United Kingdom", "UK")}
              <small>{a.domain.replace("amazon", "")}</small>
            </a>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a className="btn pri" href={url} target="_blank" rel="noopener noreferrer" onClick={() => track(`buy_amazon_${cc}`)}>
            Buy on {store.domain} →
          </a>
          <button
            className="btn ghost"
            onClick={() => {
              navigator.clipboard?.writeText(amazonUrl(cc)).then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
              });
            }}
          >
            {copied ? "Link copied ✓" : "Copy link"}
          </button>
        </div>
        <p className="isbn">
          ISBN {BOOK.isbn} · ASIN {BOOK.asin} · {BOOK.publisher}
        </p>
      </div>
      <div className="side">
        {OTHER_STORES.map((s) => (
          <a key={s.name} className="card store-l rv" href={withUTM(s.url, `buy-${s.name}`)} target="_blank" rel="noopener noreferrer" onClick={() => track(`buy_${s.name}`)}>
            <span>
              <b>{s.name}</b>
              <small>{s.note}</small>
            </span>
            <span aria-hidden="true">↗</span>
          </a>
        ))}
        <div className="card qr rv">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={isIN ? "/images/qr-amazon-in.png" : "/images/qr-amazon-com.png"} alt={`QR code for ${isIN ? "amazon.in" : "amazon.com"}`} width={96} height={96} loading="lazy" />
          <p>
            On a computer? Scan with your phone to open the book on <b>{isIN ? "amazon.in" : "amazon.com"}</b>.
          </p>
        </div>
      </div>
    </div>
  );
}

export function MobileBuyBar() {
  const [cc] = useStore();
  const store = AMAZON.find((a) => a.cc === cc) ?? AMAZON[1];
  return (
    <div className="mbar">
      <span>{BOOK.short}</span>
      <a className="btn pri" style={{ padding: "9px 14px" }} href={withUTM(amazonUrl(cc), "sticky-mobile")} target="_blank" rel="noopener noreferrer" onClick={() => track("sticky_mobile_buy")}>
        Buy · {store.domain}
      </a>
    </div>
  );
}
