// Meta Tag Generator — pure helpers (no DOM).
// Builds title, description, canonical, robots, author, Open Graph and
// Twitter card tags from the fields the user filled in. Tags for empty
// fields are left out. Everything runs in the browser; nothing is uploaded.

// Escape a value for use inside a double-quoted HTML attribute.
export function escapeAttr(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Escape text content (the <title> element), where quotes need no escaping.
function escapeText(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function clean(fields) {
  const f = fields ?? {};
  const pick = (key) => String(f[key] ?? "").trim();
  return {
    title: pick("title"),
    description: pick("description"),
    url: pick("url"),
    image: pick("image"),
    siteName: pick("siteName"),
    author: pick("author"),
    type: pick("type"),
    robots: pick("robots"),
    twitterCard: pick("twitterCard"),
  };
}

// fields: { title, description, url, image, siteName, author, type,
//           robots, twitterCard } — all optional strings.
export function buildMetaTags(fields) {
  const f = clean(fields);
  const lines = [];
  if (f.title) lines.push(`<title>${escapeText(f.title)}</title>`);
  if (f.description) lines.push(`<meta name="description" content="${escapeAttr(f.description)}">`);
  if (f.url) lines.push(`<link rel="canonical" href="${escapeAttr(f.url)}">`);
  if (f.robots) lines.push(`<meta name="robots" content="${escapeAttr(f.robots)}">`);
  if (f.author) lines.push(`<meta name="author" content="${escapeAttr(f.author)}">`);
  if (f.type) lines.push(`<meta property="og:type" content="${escapeAttr(f.type)}">`);
  if (f.title) lines.push(`<meta property="og:title" content="${escapeAttr(f.title)}">`);
  if (f.description) lines.push(`<meta property="og:description" content="${escapeAttr(f.description)}">`);
  if (f.url) lines.push(`<meta property="og:url" content="${escapeAttr(f.url)}">`);
  if (f.image) lines.push(`<meta property="og:image" content="${escapeAttr(f.image)}">`);
  if (f.siteName) lines.push(`<meta property="og:site_name" content="${escapeAttr(f.siteName)}">`);
  if (f.twitterCard) lines.push(`<meta name="twitter:card" content="${escapeAttr(f.twitterCard)}">`);
  if (f.title) lines.push(`<meta name="twitter:title" content="${escapeAttr(f.title)}">`);
  if (f.description) lines.push(`<meta name="twitter:description" content="${escapeAttr(f.description)}">`);
  if (f.image) lines.push(`<meta name="twitter:image" content="${escapeAttr(f.image)}">`);
  return lines.join("\n");
}

// Guidance only, not rules: search engines and social apps may shorten or
// rewrite these values. Lengths follow this site's own convention
// (title up to about 60 characters, description 150-160 characters).
export function metaWarnings(fields) {
  const f = clean(fields);
  const warnings = [];
  if (!f.title) {
    warnings.push("No page title yet — the title tag and the social title tags are left out.");
  } else if (f.title.length > 60) {
    warnings.push(`Title is ${f.title.length} characters. As guidance, titles up to about 60 characters are less likely to be cut off in search results.`);
  }
  if (!f.description) {
    warnings.push("No meta description yet — the description tags are left out.");
  } else if (f.description.length < 150 || f.description.length > 160) {
    warnings.push(`Description is ${f.description.length} characters. As guidance, 150-160 characters is a common target; shorter or longer text can still work.`);
  }
  if (!f.url) {
    warnings.push("No page URL yet — the canonical link and og:url tag are left out.");
  }
  if (!f.image) {
    warnings.push("No image URL yet — the og:image and twitter:image tags are left out, so shared links will have no preview image from these tags.");
  }
  return warnings;
}
