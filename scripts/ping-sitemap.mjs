// scripts/ping-sitemap.mjs
// After a production build on Vercel, tells search engines that use IndexNow
// (Bing, Yandex, Seznam, Naver; Bing also feeds Copilot and ChatGPT search)
// which URLs changed. Google retired its sitemap ping in 2023; it reads the
// sitemap from Search Console and robots.txt instead.
// The key file lives at /public/aeda8b629caa0a62645e4abb413ea086.txt.

const isProd = process.env.VERCEL_ENV === "production" || process.env.PING_SITEMAP === "1";
if (!isProd) {
  console.log("[indexnow] Skipped (not a production Vercel build). Set PING_SITEMAP=1 to force.");
  process.exit(0);
}

const HOST = "www.3dplantengineering.com";
const KEY = "aeda8b629caa0a62645e4abb413ea086";
const CHAPTERS = [
  "fundamental-concepts", "workflow-interoperability-collaboration", "modelling-approach-data-intelligence",
  "customization", "plant-lifecycle-management", "digitalization", "document-management",
  "capital-project-lifecycle", "digitalization-automation-operations",
];
const BLOG = ["data-centric-engineering-cuts-rework", "from-3d-models-to-living-digital-twins", "ai-ml-plant-qa-getting-started"];
const urlList = ["/", "/chapters", "/blog", ...CHAPTERS.map((s) => `/chapters/${s}`), ...BLOG.map((s) => `/blog/${s}`)].map(
  (p) => `https://${HOST}${p}`,
);

try {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    signal: AbortSignal.timeout(10000),
  });
  console.log(`[indexnow] ${urlList.length} URLs → HTTP ${res.status}`);
} catch (err) {
  console.warn(`[indexnow] failed: ${err.message}`);
}
