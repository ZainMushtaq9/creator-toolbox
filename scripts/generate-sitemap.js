// Generates frontend/public/sitemap.xml from the single route registry
// (frontend/src/config/tools.js -> publicPages). Run: npm run sitemap
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { SITE_URL, OG_IMAGE } from "../frontend/src/config/site.js";
import { publicPages } from "../frontend/src/config/tools.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// Accurate lastmod: date of the last deploy that changed page content
// site-wide. Update this on every content-changing deploy — never fake it.
// 2026-12-14: patch 065 changed the footer text and head metadata on
// every page, so every URL's lastmod moves to that date.
// 2026-12-15: patch 069 changed visible content (More articles /
// Related guide interlinking) and the prerendered body on blog, tool
// and home pages. LASTMOD is one global constant, so every URL moves.
// 2026-12-26: patch 097 changed visible content (contextual internal
// links) on 11 tool pages plus /about and /tools.
// 2027-01-01: patch 119 added the Video Link Toolkit (66 tools,
// 112 pages); patch 120 split it into 5 per-platform toolkits
// (71 tools, 117 pages); patch 121 added the Social Video Tools
// category plus 10 more platform toolkits (81 tools, 128 pages).
const LASTMOD = "2027-01-01";
// Image sitemap extension (Google Search Central "Image Sitemaps"):
// each URL lists its og:image so image search can find the page's
// representative image. Only image:loc — image:title/caption are
// deprecated. Every page currently shares the branded OG_IMAGE.
const urls = publicPages.map((p) => {
  const change = p.changeFrequency ? `\n    <changefreq>${p.changeFrequency}</changefreq>` : "";
  const prio = p.priority ? `\n    <priority>${p.priority.toFixed(1)}</priority>` : "";
  const image = `\n    <image:image>\n      <image:loc>${OG_IMAGE}</image:loc>\n    </image:image>`;
  return `  <url>\n    <loc>${SITE_URL}${p.path}</loc>\n    <lastmod>${LASTMOD}</lastmod>${change}${prio}${image}\n  </url>`;
}).join("\n");
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
writeFileSync(join(root, "frontend/public/sitemap.xml"), xml);
console.log(`sitemap.xml written: ${publicPages.length} URLs (SITE_URL=${SITE_URL})`);
if (SITE_URL.includes("YOUR-DOMAIN")) console.warn("WARNING: SITE_URL is still the YOUR-DOMAIN placeholder — replace it before deployment.");
