// Builds public/llms-full.txt: the readable text of every page in the sitemap, in one
// plain-text file, so AI assistants (ChatGPT, Claude, Gemini, Perplexity) can read the
// whole site in one fetch. It is generated from the site itself, so it never says
// anything the pages don't.
//
// Usage: start the site (npm run build && npm start), then
//   BASE=http://localhost:3000 SITE=https://soumenroy.com node scripts/build-llms-full.mjs
// Re-run it whenever page content changes.
import { writeFileSync } from "node:fs";

const BASE = process.env.BASE || "http://localhost:3000";
const SITE = process.env.SITE || "https://soumenroy.com";
const OUT = process.env.OUT || "public/llms-full.txt";
const TITLE = process.env.TITLE || "Soumen Roy";

const ent = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", mdash: "—", ndash: "–", middot: "·", hellip: "…", rarr: "→", larr: "←", darr: "↓", times: "×" };
const decode = (s) =>
  s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
   .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
   .replace(/&([a-z]+);/gi, (m, n) => ent[n.toLowerCase()] ?? m);

function toText(html) {
  let m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  let s = m ? m[1] : html;
  s = s.replace(/<(script|style|svg|noscript|canvas|template|button)[\s\S]*?<\/\1>/gi, " ")
       .replace(/<!--[\s\S]*?-->/g, " ")
       .replace(/<h([1-4])[^>]*>/gi, (_, n) => "\n\n" + "#".repeat(+n + 1) + " ")
       .replace(/<\/h[1-4]>/gi, "\n")
       .replace(/<li[^>]*>/gi, "\n- ")
       .replace(/<(br|\/p|\/div|\/section|\/article|\/li|\/ul|\/ol|\/blockquote|\/tr)[^>]*>/gi, "\n")
       .replace(/<[^>]+>/g, " ");
  s = decode(s)
    .split("\n").map((l) => l.replace(/[ \t ]+/g, " ").trim()).filter(Boolean)
    .filter((l, i, a) => l !== a[i - 1])
    .join("\n")
    .replace(/\n(#+ )/g, "\n\n$1");
  return s.trim();
}

const sm = await (await fetch(BASE + "/sitemap.xml")).text();
const paths = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
let out = `# ${TITLE}: full site text\n\n> Every page of ${SITE}, as plain text, generated from the live pages. Short index: ${SITE}/llms.txt\n`;
for (const p of paths) {
  const html = await (await fetch(BASE + p)).text();
  const title = decode((html.match(/<title>([^<]*)<\/title>/i) || [, p])[1]);
  out += `\n\n---\n\n## ${title}\nURL: ${SITE}${p === "/" ? "" : p}\n\n${toText(html)}\n`;
}
writeFileSync(OUT, out);
console.log(`[llms-full] wrote ${OUT}: ${paths.length} pages, ${Math.round(out.length / 1024)} KB`);
