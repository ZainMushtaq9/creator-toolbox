// SiteCheck audit engine — client-side port of the Python prototype
// (~/workspace/entrepreneur-cycle-1/prototype/audit.py).
//
// Same 13 checks, same thresholds, same points. The difference is what a
// browser page can measure:
//   - 10 checks run on pasted HTML and score out of 70.
//   - 3 checks (HTTPS, page status, load time — 30 points) need a live
//     server fetch, which a browser page cannot do for other websites
//     because of CORS. They are returned as "not-measured", never faked.
//   - Sitemap, favicon and JSON-LD are reported as information only,
//     exactly as in the Python prototype (they do not affect the score).
//
// No network access, no sign-up, no upload: the HTML a user pastes never
// leaves their browser. Pure functions, no DOM dependency, so the same
// code can be unit-tested in Node.

function getAttr(tag, name) {
  const m = new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"|\\b${name}\\s*=\\s*'([^']*)'|\\b${name}\\s*=\\s*([^\\s>]+)`, "i").exec(tag);
  if (!m) return null;
  return m[1] ?? m[2] ?? m[3] ?? "";
}

function stripTags(s) {
  return s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").trim();
}

function matchAll(re, text) {
  return [...text.matchAll(re)];
}

export function parseHtml(html) {
  const text = String(html || "");
  const titleMatch = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(text);
  const title = titleMatch ? stripTags(titleMatch[1]) : "";

  const meta = {};
  let hasViewport = false;
  for (const m of matchAll(/<meta\b[^>]*>/gi, text)) {
    const tag = m[0];
    const key = (getAttr(tag, "name") || getAttr(tag, "property") || "").toLowerCase();
    if (key) meta[key] = getAttr(tag, "content") || "";
    if ((getAttr(tag, "name") || "").toLowerCase() === "viewport") hasViewport = true;
  }

  const headings = {};
  for (const tag of ["h1", "h2", "h3"]) {
    headings[tag] = matchAll(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, "gi"), text)
      .map((m) => stripTags(m[1]))
      .filter(Boolean);
  }

  const images = matchAll(/<img\b[^>]*>/gi, text).map((m) => getAttr(m[0], "alt"));

  const links = matchAll(/<a\b[^>]*href\s*=\s*["']([^"']*)["']/gi, text).map((m) => m[1]);

  let hasCanonical = false;
  let hasFavicon = false;
  for (const m of matchAll(/<link\b[^>]*>/gi, text)) {
    const rel = (getAttr(m[0], "rel") || "").toLowerCase();
    if (rel.includes("canonical")) hasCanonical = true;
    if (rel.includes("icon")) hasFavicon = true;
  }

  const htmlLang = (/^<html\b[^>]*\blang\s*=\s*["']([^"']*)["']/i.exec(text)?.[1])
    || (/<html\b[^>]*>/i.exec(text) ? (getAttr(/<html\b[^>]*>/i.exec(text)[0], "lang") || "") : "");
  const hasJsonLd = /<script\b[^>]*type=["']application\/ld\+json["']/i.test(text);

  // Word count mirrors the Python parser: title, headings and
  // script/style content are excluded from the visible text.
  const visible = text
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<title[\s\S]*?<\/title>/gi, " ")
    .replace(/<h[1-3][\s\S]*?<\/h[1-3]>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  const words = (visible.match(/\w+/g) || []).length;

  return {
    title,
    description: meta.description || "",
    og: Boolean(meta["og:title"] || meta["og:description"]),
    h1: headings.h1,
    h2: headings.h2,
    h3: headings.h3,
    images,
    links,
    htmlLang,
    hasViewport,
    hasCanonical,
    hasFavicon,
    hasJsonLd,
    words,
  };
}

function check(name, status, detail, fix, points, max) {
  return { name, status, detail, fix, points, max };
}

export const LIVE_CHECKS = [
  {
    name: "HTTPS",
    status: "not-measured",
    detail: "A browser page cannot check another site's connection. Look at the address bar: a padlock and https:// means the page uses HTTPS.",
    fix: "Turn on free SSL on the hosting (Let's Encrypt or Cloudflare) so the site loads over https://.",
    points: null,
    max: 10,
  },
  {
    name: "Page loads (status 200)",
    status: "not-measured",
    detail: "A browser page cannot fetch another site to check its status code. Open the URL yourself: if the page loads, it returns 200.",
    fix: "If the page shows an error, fix the page or its redirect before worrying about anything else.",
    points: null,
    max: 10,
  },
  {
    name: "Load time",
    status: "not-measured",
    detail: "Load time can only be measured by a live fetch. The full live audit measures it; in the browser, try the page on a phone connection and see if it feels slow.",
    fix: "Make images smaller and turn caching on if the page feels slow.",
    points: null,
    max: 10,
  },
];

export function auditHtml(html, url = "") {
  if (!String(html || "").trim()) {
    throw new Error("Paste the page HTML first. Use View Source in your browser, select all, copy, and paste it here.");
  }
  let host = "";
  try {
    const parsed = new URL(url.startsWith("http") ? url : `https://${url}`);
    host = parsed.hostname;
  } catch {
    host = "";
  }

  const p = parseHtml(html);
  const checks = [];
  let score = 0;
  const add = (c) => {
    checks.push(c);
    score += c.points;
  };

  // 1. Title (10)
  const titleLen = p.title.length;
  const titleStatus = titleLen >= 30 && titleLen <= 60 ? "pass" : titleLen ? "warn" : "fail";
  add(check("Title", titleStatus,
    titleLen ? `Title: "${p.title.slice(0, 80)}" (${titleLen} characters).` : "No title found.",
    titleStatus === "pass" ? "Good — nothing to change." : "Write a title of 30–60 characters, with the main keyword near the start.",
    titleStatus === "pass" ? 10 : titleStatus === "warn" ? 5 : 0, 10));

  // 2. Meta description (10)
  const descLen = p.description.length;
  const descStatus = descLen >= 50 && descLen <= 160 ? "pass" : descLen ? "warn" : "fail";
  add(check("Meta description", descStatus,
    descLen ? `${descLen} characters.` : "No meta description found.",
    descStatus === "pass" ? "Good — nothing to change." : "Write a 50–160 character description that makes people want to click.",
    descStatus === "pass" ? 10 : descStatus === "warn" ? 5 : 0, 10));

  // 3. H1 heading (10)
  const h1Status = p.h1.length === 1 ? "pass" : p.h1.length > 1 ? "warn" : "fail";
  add(check("H1 heading", h1Status,
    `${p.h1.length} H1 found${p.h1.length ? `: ${p.h1.slice(0, 2).join(" | ")}` : ""}.`,
    h1Status === "pass" ? "Good — nothing to change." : "Keep exactly one H1, stating the main topic of the page.",
    h1Status === "pass" ? 10 : h1Status === "warn" ? 5 : 0, 10));

  // 4. Images alt text (10)
  const missingAlt = p.images.filter((alt) => alt === null || alt === "").length;
  if (p.images.length === 0) {
    add(check("Images alt text", "pass", "No images on the page.", "Nothing to change.", 10, 10));
  } else {
    const pct = Math.round((100 * (p.images.length - missingAlt)) / p.images.length);
    const imgStatus = pct === 100 ? "pass" : pct >= 50 ? "warn" : "fail";
    add(check("Images alt text", imgStatus,
      `${p.images.length} images, ${missingAlt} without alt text (${pct}% have alt text).`,
      imgStatus === "pass" ? "Good — nothing to change." : "Give every image a short alt text.",
      imgStatus === "pass" ? 10 : imgStatus === "warn" ? 5 : 0, 10));
  }

  // 5. Links (5)
  const internal = p.links.filter((h) => h.startsWith("/") || (host && h.includes(host)));
  const external = p.links.filter((h) => h.startsWith("http") && host && !h.includes(host));
  add(check("Links", internal.length ? "pass" : "warn",
    `${internal.length} internal links, ${external.length} external links.`,
    internal.length ? "Good — nothing to change." : "Link to your other pages so visitors and search engines can find them.",
    internal.length ? 5 : 0, 5));

  // 6. Mobile viewport (5)
  add(check("Mobile viewport", p.hasViewport ? "pass" : "fail",
    p.hasViewport ? "Viewport meta tag found." : "No viewport meta tag found.",
    p.hasViewport ? "Good — nothing to change." : "Add <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">.",
    p.hasViewport ? 5 : 0, 5));

  // 7. Page language (5)
  add(check("Page language", p.htmlLang ? "pass" : "warn",
    p.htmlLang ? `lang="${p.htmlLang}".` : "No html lang attribute found.",
    p.htmlLang ? "Good — nothing to change." : "Write <html lang=\"en\"> (or the page's real language).",
    p.htmlLang ? 5 : 0, 5));

  // 8. Canonical link (5)
  add(check("Canonical link", p.hasCanonical ? "pass" : "warn",
    p.hasCanonical ? "Canonical link found." : "No canonical link found.",
    p.hasCanonical ? "Good — nothing to change." : "Add a canonical tag so duplicate pages do not confuse search engines.",
    p.hasCanonical ? 5 : 0, 5));

  // 9. Social preview / Open Graph (5)
  add(check("Social preview (Open Graph)", p.og ? "pass" : "warn",
    p.og ? "Open Graph tags found." : "No Open Graph tags found.",
    p.og ? "Good — nothing to change." : "Add og:title and og:description so the page looks good when shared.",
    p.og ? 5 : 0, 5));

  // 10. Content words (5)
  add(check("Content (words)", p.words >= 300 ? "pass" : "warn",
    `${p.words} words found.`,
    p.words >= 300 ? "Good — nothing to change." : "Write at least 300 useful words on the page.",
    p.words >= 300 ? 5 : 0, 5));

  const fails = checks.filter((c) => c.status === "fail").length;
  const warns = checks.filter((c) => c.status === "warn").length;
  const summary = `Score ${score}/70 on the 10 checks a browser can run. ${fails} failed, ${warns} need attention. ` +
    `Favicon ${p.hasFavicon ? "found" : "not found"}. Schema/JSON-LD ${p.hasJsonLd ? "found" : "not found"}. ` +
    `The 3 live checks (HTTPS, page status, load time — 30 points) were not measured here.`;

  return {
    url,
    score,
    maxScore: 70,
    fullMaxScore: 100,
    checks,
    liveChecks: LIVE_CHECKS,
    summary,
    favicon: p.hasFavicon,
    jsonLd: p.hasJsonLd,
    words: p.words,
    title: p.title,
    images: p.images.length,
    internalLinks: internal.length,
    externalLinks: external.length,
  };
}

// Sample pages for the "Try an example" buttons. The good sample is a
// complete small-business page; the bad sample is missing the basics.
export const SAMPLE_GOOD_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Rosewood Bakery — Fresh Bread Daily in Lahore</title>
<meta name="description" content="Rosewood Bakery bakes fresh sourdough, croissants and cakes every morning in Lahore. Order online or visit our Gulberg shop today.">
<link rel="canonical" href="https://rosewoodbakery.example/">
<meta property="og:title" content="Rosewood Bakery — Fresh Bread Daily in Lahore">
<meta property="og:description" content="Fresh sourdough, croissants and cakes baked every morning in Lahore.">
</head>
<body>
<h1>Fresh bread, baked every morning</h1>
<p>Welcome to Rosewood Bakery, a small family bakery in Gulberg, Lahore. We open at seven every morning, and the first loaves come out of the oven while the street is still quiet. Our bakers mix the dough the night before, let it rest slowly, and shape every loaf by hand. That slow start is the whole secret: time does more for bread than any shortcut can, and our customers taste the difference in every slice.</p>
<p>Our sourdough is the loaf we are proudest of. It uses only flour, water, salt and our starter, which we have kept alive for six years. The crust is crisp, the inside is soft with small even holes, and the flavour is gently sour without being sharp. If you have never tried real sourdough, start here. Slice it thick, toast it lightly, and spread salted butter on top while it is still warm. That is the simplest breakfast we know, and it is the one our regulars ask for most often.</p>
<p>For something sweet, our croissants are rolled and folded by hand every morning. The butter layers take time, and we never rush them, because a rushed croissant is flat and heavy. A good one should shatter a little when you bite it and leave flakes on the plate. We also bake cinnamon rolls on weekends, and they sell out most Saturdays, so it is worth ordering ahead if you are planning a family breakfast. Our cakes are made to order for birthdays and weddings, with flavours from classic chocolate to pistachio and rose.</p>
<p>Ordering is simple. Browse the menu on this page, pick what you would like, and choose pickup or delivery anywhere in Lahore. Pickup orders are ready in two hours, and delivery takes about ninety minutes in most areas. If you need a cake for a special day, give us two days notice and tell us how many people it should serve. We will call you back to confirm the flavour, the message on top, and the time you need it.</p>
<p>Visit us at 14 Main Boulevard, Gulberg, Lahore, or call us to place an order. You can also follow our daily menu online, where we post what came out of the oven each morning. Thank you for supporting a small local bakery — every loaf you buy helps us keep baking the slow way, one morning at a time, for our neighbours and friends.</p>
<img src="/loaf.jpg" alt="Fresh sourdough loaf on a wooden board">
<img src="/shop.jpg" alt="Rosewood Bakery shop front in Gulberg Lahore">
<p><a href="/menu">See the full menu</a> · <a href="/order">Order online</a> · <a href="https://example.com">Our flour supplier</a></p>
</body>
</html>`;

export const SAMPLE_BAD_HTML = `<!doctype html>
<html>
<head>
<meta charset="utf-8">
</head>
<body>
<h2>Welcome to my site</h2>
<h2>Best deals here</h2>
<p>Cheap stuff. Buy now. Limited offer. Click below to see more products and save money today only.</p>
<img src="/pic1.jpg">
<img src="/pic2.jpg">
<p><a href="https://example.com">Click here</a></p>
</body>
</html>`;
