// Prerender static HTML for every public route, so a static host
// (GitHub Pages) serves HTTP 200 with route-correct SEO instead of the
// SPA 404 fallback (404.html serves the app shell with a 404 status,
// which Googlebot refuses to index).
//
// Run after `vite build` (the frontend `build` script chains it):
//   npm --prefix frontend run prerender
// or directly: node scripts/prerender.mjs [outDir]
//   outDir defaults to frontend/dist. The asset base (e.g.
//   /creator-toolbox/ on GitHub Pages) is detected from the built
//   dist/index.html, falling back to $PAGES_BASE_PATH, then "/".
//
// For each route in frontend/public/route-manifest.json (the same list
// the sitemap is generated from) it writes:
//   <outDir>/<route>/index.html   — the directory index (301 -> 200 path)
//   <outDir>/<route>.html         — a twin so the exact extensionless
//                                   sitemap URL also returns 200 directly
// Route "/" overwrites <outDir>/index.html in place. Both files are the
// built shell with route-correct <title>, meta description, canonical,
// OG tags and JSON-LD, plus a static H1 + lede + links inside #root so
// crawlers see real content without JavaScript. The React app still
// mounts normally in a browser (main.jsx uses createRoot, which replaces
// the static content). Running the script twice is safe: previously
// inserted tags are stripped before re-inserting.
//
// Metadata comes from the same sources the React pages use, read fresh
// at runtime: frontend/src/config/tools.js (tools, categories),
// collections.js, blog.js, seo.js and site.js. Static pages (home,
// tools index, workflows, collections index, blog index, about,
// contact, legal) mirror the SeoHead props in their page components;
// legal intros are copied from frontend/src/pages/Legal.jsx — if a
// legal page changes there, update STATIC_PAGES here too.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { SITE_URL, SITE_NAME, OG_IMAGE, OG_IMAGE_ALT } from "../frontend/src/config/site.js";
import {
  TOOLS,
  CATEGORIES,
  publicPages,
  getTool,
  getCategory,
  toolsByCategory,
} from "../frontend/src/config/tools.js";
import { COLLECTIONS, getCollection } from "../frontend/src/config/collections.js";
import { SOCIAL_VIDEO_PLATFORMS, SOCIAL_VIDEO_FAQS, getSocialPlatform } from "../frontend/src/config/socialVideoDirectory.js";
import { ARTICLES, getArticle } from "../frontend/src/config/blog.js";
import { GUIDES, getGuide, guidesForTool } from "../frontend/src/config/guides.js";
import {
  pageMeta,
  webAppJsonLd,
  breadcrumbJsonLd,
  itemListJsonLd,
  blogPostingJsonLd,
  guideArticleJsonLd,
  blogJsonLd,
  faqJsonLd,
  howToJsonLd,
  webPageJsonLd,
} from "../frontend/src/config/seo.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(process.argv[2] || join(root, "frontend/dist"));

// Static pages: values mirror the <SeoHead> props and <h1> in each page
// component (frontend/src/pages/*.jsx). Keep in sync with those files.
const STATIC_PAGES = {
  "/": {
    title: "Free Online Tools",
    description:
      "Free online tools for everyone — no sign-up. Create, optimize, convert and grow with free YouTube, Instagram, TikTok, image, text, PDF, calculator and SEO tools.",
    h1: "Create. Optimize. Convert. Grow.",
    lede: "CreatorToolbox is a free collection of 81 online tools for YouTube, Instagram, TikTok, images, text, PDFs, calculators and SEO — free with no sign-up, running in your browser so nothing is uploaded.",
  },
  "/tools": {
    title: "All Free Tools",
    description:
      "Browse all 81 free CreatorToolbox tools — YouTube, Instagram, TikTok, image, text, PDF, calculator and SEO tools that run in your browser, free with no sign-up.",
    h1: "All Tools",
    lede: "Browse all 81 free CreatorToolbox tools — YouTube, Instagram, TikTok, image, text, PDF, calculator and SEO tools that run in your browser, free with no sign-up.",
  },
  "/workflows": {
    title: "Workflows — Connected Tool Sequences",
    description:
      "Step-by-step workflows that carry one topic through several CreatorToolbox tools — YouTube, Instagram, blogging, development, study and small business.",
    h1: "Workflows",
    lede: "Step-by-step workflows that carry one topic through several CreatorToolbox tools.",
  },
  "/workflows/youtube-creator": {
    title: "YouTube Creator Workflow",
    description:
      "One topic carried through title, description, tags and hashtags, thumbnail and a final quality check — then saved to your workspace.",
    h1: "YouTube Creator Workflow",
    lede: "One topic carried through title, description, tags and hashtags, thumbnail and a final quality check — then saved to your workspace.",
  },
  "/workspaces": {
    title: "Workspaces — Save Your Work",
    description:
      "Save generated results into projects on your own device. No signup, no account sync — browser local storage only.",
    h1: "Workspaces",
    lede: "Save generated results into projects on your own device. No signup, no account sync — browser local storage only.",
  },
  "/collections": {
    title: "Tool Collections — Curated Kits",
    description:
      "Curated tool kits for one job: YouTube Starter, Instagram Growth, Blogger SEO, Website Launch, Developer Starter, Image Optimization, Student Productivity and Small Business.",
    h1: "Collections",
    lede: "Curated tool kits for one job: YouTube Starter, Instagram Growth, Blogger SEO, Website Launch, Developer Starter, Image Optimization, Student Productivity and Small Business.",
  },
  "/blog": {
    title: "Blog — Creator Guides",
    description:
      "Practical guides for creators: image compression, YouTube titles and earnings, Instagram bios and engagement, image sizes and word counts.",
    h1: "Blog",
    lede: "Practical guides for creators: image compression, YouTube titles and earnings, Instagram bios and engagement, image sizes and word counts.",
  },
  "/about": {
    title: "About CreatorToolbox",
    description:
      "CreatorToolbox is a free all-in-one tools platform for content creators and website owners — connected workflows, privacy-first processing, honest limits.",
    h1: "About CreatorToolbox",
    lede: "CreatorToolbox is a free all-in-one tools platform for content creators and website owners — connected workflows, privacy-first processing, honest limits.",
  },
  "/contact": {
    title: "Contact CreatorToolbox",
    description:
      "Contact the CreatorToolbox publisher with feedback, corrections or tool requests.",
    h1: "Contact",
    lede: "Contact the CreatorToolbox publisher with feedback, corrections or tool requests.",
  },
  // Legal intros copied from frontend/src/pages/Legal.jsx (PAGES).
  "/privacy-policy": {
    title: "Privacy Policy",
    description:
      "CreatorToolbox is designed to collect as little as possible. Most tools run entirely in your browser: your text and images are processed locally and are never uploaded to our servers.",
    h1: "Privacy Policy",
    lede: "CreatorToolbox is designed to collect as little as possible. Most tools run entirely in your browser: your text and images are processed locally and are never uploaded to our servers.",
  },
  "/terms": {
    title: "Terms of Use",
    description:
      "By using CreatorToolbox you agree to these terms. The tools are provided free of charge, as-is, without warranties.",
    h1: "Terms of Use",
    lede: "By using CreatorToolbox you agree to these terms. The tools are provided free of charge, as-is, without warranties.",
  },
  "/disclaimer": {
    title: "Disclaimer",
    description: "CreatorToolbox tools are helpers, not professional advice. Calculators give estimates and template generators give suggestions — check output before you rely on it.",
    h1: "Disclaimer",
    lede: "CreatorToolbox tools are helpers, not professional advice. Calculators give estimates and template generators give suggestions — check output before you rely on it.",
  },
  "/cookie-policy": {
    title: "Cookie Policy",
    description: "This site uses as few cookies as possible. Tools work without cookies; analytics and advertising cookies are off unless enabled and explained here.",
    h1: "Cookie Policy",
    lede: "This site uses as few cookies as possible. Tools work without cookies; analytics and advertising cookies are off unless enabled and explained here.",
  },
};

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// base "/creator-toolbox/" + "/tools" -> "/creator-toolbox/tools";
// base "/" + "/tools" -> "/tools".
function withBase(base, path) {
  return `${base.replace(/\/$/, "")}${path}`;
}

function crumbsFor(names) {
  const items = [{ name: "Home", path: "/" }];
  for (const [name, p] of names) items.push({ name, path: p });
  return items;
}

// Links every prerendered page carries so a no-JavaScript crawler (or an
// AI agent with JS off) can reach every main section from any page. The
// React app replaces this static body on mount, so users never see it.
const NAV_LINKS = [
  { href: "/tools", label: "All Tools" },
  // Footer.jsx Categories column mirror (patch 124 internal audit:
  // category pages had only 5-22 raw-HTML inbound links because the
  // visible footer category links were missing from the prerender).
  ...CATEGORIES.map((c) => ({ href: c.path, label: c.name })),
  { href: "/social-video-tools", label: "Social Video Tools" },
  { href: "/workflows", label: "Workflows" },
  { href: "/collections", label: "Collections" },
  { href: "/blog", label: "Blog" },
  { href: "/workspaces", label: "Workspaces" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/cookie-policy", label: "Cookie Policy" },
];

// Mirror of HOME_FAQS in frontend/src/pages/Home.jsx (visible homepage
// FAQ section) for the prerendered FAQPage block. Keep in sync.
const HOME_FAQS = [
  { q: "Are the tools really free?", a: "Yes — the core tools are free with no subscription required. Some have transparent limits (for example a 20 MB file limit), shown on each tool page." },
  { q: "Do I need an account?", a: "No. There is no signup for the core tools. Workspaces save to your browser's local storage on your own device." },
  { q: "Are my files uploaded?", a: "No, for the image, text and PDF tools. They run locally in your browser. AI features in later stages will say clearly what is sent and where." },
  { q: "Do the generators use AI?", a: "Not in Stage 1. Title, caption, bio, hook and hashtag generators use hand-written templates, and each tool page says so. AI features will be labelled AI when they arrive." },
  { q: "What is SEO Intelligence?", a: "It is the later advanced product — keyword research, audits, competitor analysis and Search Console, for the site owner. It is not part of the Stage 1 launch." }
];

// Visible-content mirror (patch 069): the same text the React page
// shows, so no-JS crawlers and AI answers read the real page content,
// not just H1 + lede. No <div> in here — main() replaces #root with a
// non-greedy match that must stay exact on idempotent re-runs.
function faqHtml(faqs) {
  return faqs
    .map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
    .join("");
}

// Returns { title, description, h1, lede, body, jsonLd, links } for a
// route, mirroring what the React page renders (SeoHead + H1 + lede +
// visible body sections). `base` prefixes links inside body.
function routeMeta(path, base) {
  // Tool pages: /tools/<slug>
  if (path.startsWith("/tools/")) {
    const tool = getTool(path.slice("/tools/".length));
    if (!tool) throw new Error(`unknown tool route: ${path}`);
    const cat = getCategory(tool.category);
    const crumbs = crumbsFor([
      ["All Tools", "/tools"],
      [cat.name, cat.path],
      [tool.name, null],
    ]);
    // Mirror of ToolPageLayout.jsx visible sections, same data source
    // (tools.js): how-to, formats, examples, tool facts, FAQs, the
    // related guide (blog.js article whose `tool` is this slug) and
    // related tools.
    const guide = ARTICLES.find((a) => a.tool === tool.slug);
    const related = (tool.related || []).map(getTool).filter(Boolean);
    const body =
      `<p>By CreatorToolbox · Updated November 2026</p>` +
      `<h2>How to use the ${esc(tool.name)}</h2>` +
      `<ol>${tool.howTo.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>` +
      `<h2>Supported formats and limitations</h2><p>${esc(tool.formats)}</p>` +
      `<h2>Example use cases</h2>` +
      `<ul>${tool.examples.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` +
      (tool.contextLinks || [])
        .map(
          (l) =>
            `<p>${esc(l.before)}<a href="${esc(withBase(base, `/tools/${l.slug}`))}">${esc(l.anchor)}</a>${esc(l.after)}</p>`,
        )
        .join("") +
      (tool.category === "social-video-tools"
        ? `<h2>Official download/export — your own content</h2>` +
          (tool.slug === "video-link-toolkit" ? SOCIAL_VIDEO_PLATFORMS : [getSocialPlatform(tool.slug.replace("-link-toolkit", ""))].filter(Boolean))
            .map((pl) => `<h3>${esc(pl.name)} — ${esc(pl.route)}</h3><ol>${pl.ownSteps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol><p>${esc(pl.officialOption)} ${esc(pl.exportOption)} <a href="${esc(pl.officialUrl)}" rel="noopener noreferrer">Official ${esc(pl.name)} page</a> (verified ${esc(pl.verified)}).</p>`)
            .join("")
        : "") +
      `<h2>Tool facts</h2><table><tbody>` +
      `<tr><th scope="row">What it does</th><td>${esc(tool.description)}</td></tr>` +
      `<tr><th scope="row">Cost</th><td>Free — no subscription and no sign-up.</td></tr>` +
      `<tr><th scope="row">Privacy</th><td>Runs in your browser — nothing is uploaded to a server.</td></tr>` +
      `<tr><th scope="row">Formats and limits</th><td>${esc(tool.formats)}</td></tr>` +
      `</tbody></table>` +
      `<h2>Frequently asked questions</h2>${faqHtml(tool.faqs)}` +
      (guide
        ? `<h2>Related guide</h2><p><a href="${esc(withBase(base, `/blog/${guide.slug}`))}">${esc(guide.title)}</a> — ${esc(guide.description)}</p>`
        : "") +
      (guidesForTool(tool.slug).length
        ? `<h2>Comparison guides</h2><ul>` +
          guidesForTool(tool.slug)
            .map((g) => `<li><a href="${esc(withBase(base, `/guides/${g.slug}`))}">${esc(g.h1)}</a></li>`)
            .join("") +
          `</ul>`
        : "") +
      `<h2>Related tools</h2><ul>` +
      related
        .map(
          (t) =>
            `<li><a href="${esc(withBase(base, `/tools/${t.slug}`))}">${esc(t.name)}</a> — ${esc(t.description)}</li>`,
        )
        .join("") +
      `</ul>`;
    return {
      title: tool.title,
      description: tool.description,
      h1: tool.name,
      lede: tool.description,
      body,
      jsonLd: [
        webAppJsonLd(tool),
        breadcrumbJsonLd(crumbs.filter((c) => c.path), path),
        faqJsonLd(tool.faqs, path),
        howToJsonLd(tool),
      ],
      links: [
        { href: cat.path, label: cat.name },
        ...(tool.related || [])
          .map(getTool)
          .filter(Boolean)
          .slice(0, 4)
          .map((t) => ({ href: `/tools/${t.slug}`, label: t.name })),
      ],
    };
  }
  // Category pages: /youtube-tools etc.
  const cat = CATEGORIES.find((c) => c.path === path);
  if (cat) {
    const isSocialVideo = cat.slug === "social-video-tools";
    return {
      title: cat.name,
      description: cat.description,
      h1: cat.name,
      lede: cat.description,
      // Social Video Tools mirrors SocialVideoDirectory.jsx: official
      // own-content download/export links only, no third-party
      // downloaders, same platform data and FAQs as the React page.
      body: isSocialVideo
        ? `<h2>Official download and export routes — for your own content only</h2>` +
          `<p>Official links and steps to download or export videos you uploaded, videos a creator has given you written permission for, or a direct file you own. This directory never downloads another creator's video and lists no third-party downloader sites.</p>` +
          `<ul>${SOCIAL_VIDEO_PLATFORMS.map((pl) => `<li><a href="${esc(withBase(base, `/tools/${pl.toolSlug}`))}">${esc(pl.name)} Link Toolkit</a> — ${esc(pl.toolDoes)} Own-content route: ${esc(pl.route)}. <a href="${esc(pl.officialUrl)}" rel="noopener noreferrer">Official ${esc(pl.name)} page</a> (verified ${esc(pl.verified)}).</li>`).join("")}</ul>` +
          `<h2>Directory table</h2><table><thead><tr><th scope="col">Platform</th><th scope="col">Own-content route</th><th scope="col">Official link</th></tr></thead><tbody>${SOCIAL_VIDEO_PLATFORMS.map((pl) => `<tr><th scope="row">${esc(pl.name)}</th><td>${esc(pl.route)}</td><td><a href="${esc(pl.officialUrl)}" rel="noopener noreferrer">Official ${esc(pl.name)} page</a></td></tr>`).join("")}</tbody></table>` +
          `<p>Have a direct link to a media file you own? The <a href="${esc(withBase(base, "/tools/video-link-toolkit"))}">Video Link Toolkit hub</a> shows the file name and a download button for your own file.</p>` +
          `<h2>Frequently asked questions</h2>${faqHtml(SOCIAL_VIDEO_FAQS)}`
        : undefined,
      jsonLd: [
        breadcrumbJsonLd(
          crumbsFor([
            ["All Tools", "/tools"],
            [cat.name, null],
          ]).filter((c) => c.path),
          path,
        ),
        itemListJsonLd(
          cat.name,
          toolsByCategory(cat.slug).map((t) => ({
            name: t.name,
            path: `/tools/${t.slug}`,
          })),
          path,
        ),
        ...(isSocialVideo ? [faqJsonLd(SOCIAL_VIDEO_FAQS, path)] : []),
      ],
      links: toolsByCategory(cat.slug).map((t) => ({
        href: `/tools/${t.slug}`,
        label: t.name,
      })),
    };
  }
  // Collection pages: /collections/<slug>
  if (path.startsWith("/collections/")) {
    const col = getCollection(path.slice("/collections/".length));
    if (!col) throw new Error(`unknown collection route: ${path}`);
    return {
      title: col.name,
      description: col.description,
      h1: col.name,
      lede: col.description,
      jsonLd: [
        breadcrumbJsonLd(
          crumbsFor([
            ["Collections", "/collections"],
            [col.name, null],
          ]).filter((c) => c.path),
          path,
        ),
        itemListJsonLd(
          col.name,
          (col.tools || [])
            .map(getTool)
            .filter(Boolean)
            .map((t) => ({ name: t.name, path: `/tools/${t.slug}` })),
          path,
        ),
      ],
      links: (col.tools || [])
        .map(getTool)
        .filter(Boolean)
        .map((t) => ({ href: `/tools/${t.slug}`, label: t.name })),
    };
  }
  // Blog articles: /blog/<slug>
  if (path.startsWith("/blog/")) {
    const article = getArticle(path.slice("/blog/".length));
    if (!article) throw new Error(`unknown article route: ${path}`);
    const tool = getTool(article.tool);
    // Mirror of BlogArticle.jsx: date line, full body paragraphs,
    // Try-it tool link, More articles (the other 6), All articles.
    const body =
      `<p><time datetime="${esc(article.date)}">${esc(article.date)}</time> · CreatorToolbox</p>` +
      article.body.map((p) => `<p>${esc(p)}</p>`).join("") +
      (tool
        ? `<p>Try it: <a href="${esc(withBase(base, `/tools/${tool.slug}`))}">${esc(tool.name)}</a> — free, in your browser.</p>`
        : "") +
      `<h2>More articles</h2><ul>` +
      ARTICLES.filter((a) => a.slug !== article.slug)
        .map(
          (a) =>
            `<li><a href="${esc(withBase(base, `/blog/${a.slug}`))}">${esc(a.title)}</a></li>`,
        )
        .join("") +
      `</ul><p><a href="${esc(withBase(base, "/blog"))}">← All articles</a></p>`;
    return {
      title: article.title,
      description: article.description,
      h1: article.title,
      lede: article.description,
      body,
      // ogp.me article metadata from the article's own data (patch
      // 065). No modified date exists in blog.js, so none is claimed.
      article: {
        publishedTime: article.date,
        author: "https://zainmushtaq9.github.io/",
        section: "Blog",
      },
      jsonLd: [
        breadcrumbJsonLd(
          crumbsFor([
            ["Blog", "/blog"],
            [article.title, null],
          ]).filter((c) => c.path),
          path,
        ),
        blogPostingJsonLd(article),
      ],
      links: [
        { href: "/blog", label: "Blog" },
        ...(tool ? [{ href: `/tools/${tool.slug}`, label: tool.name }] : []),
      ],
    };
  }
  // Comparison guides: /guides/<slug> (patch 092). Mirror of
  // GuidePage.jsx visible structure from the same guides.js data:
  // direct answer lede, sections with tables/lists, FAQs, tool links,
  // related guides. BreadcrumbList + FAQPage JSON-LD, WebPage node is
  // added by main() like every page.
  if (path.startsWith("/guides/")) {
    const guide = getGuide(path.slice("/guides/".length));
    if (!guide) throw new Error(`unknown guide route: ${path}`);
    const guideTools = (guide.tools || []).map(getTool).filter(Boolean);
    const relatedGuides = (guide.relatedGuides || []).map(getGuide).filter(Boolean);
    const body =
      `<p>By CreatorToolbox · Updated December 2026</p>` +
      guide.sections.map((sec) =>
        `<h2>${esc(sec.h2)}</h2>` +
        (sec.paragraphs || []).map((t) => `<p>${esc(t)}</p>`).join("") +
        (sec.table
          ? `<table><caption>${esc(sec.table.caption)}</caption><thead><tr>` +
            sec.table.head.map((h) => `<th scope="col">${esc(h)}</th>`).join("") +
            `</tr></thead><tbody>` +
            sec.table.rows.map((row) =>
              `<tr>` + row.map((cell, k) => k === 0
                ? `<th scope="row">${esc(cell)}</th>`
                : `<td>${esc(cell)}</td>`).join("") + `</tr>`
            ).join("") +
            `</tbody></table>`
          : "") +
        (sec.list ? `<ul>${sec.list.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>` : "")
      ).join("") +
      `<h2>Frequently asked questions</h2>${faqHtml(guide.faqs)}` +
      (guideTools.length
        ? `<h2>Tools for this job</h2><ul>` +
          guideTools.map((t) => `<li><a href="${esc(withBase(base, `/tools/${t.slug}`))}">${esc(t.name)}</a> — ${esc(t.description)}</li>`).join("") +
          `</ul>`
        : "") +
      (relatedGuides.length
        ? `<h2>More comparison guides</h2><ul>` +
          relatedGuides.map((g) => `<li><a href="${esc(withBase(base, `/guides/${g.slug}`))}">${esc(g.h1)}</a></li>`).join("") +
          `</ul>`
        : "");
    return {
      title: guide.title,
      description: guide.description,
      h1: guide.h1,
      lede: guide.directAnswer,
      body,
      // ogp.me article metadata from the guide's own data (patch
      // 115), mirroring GuidePage.jsx. No modified date exists in
      // guides.js, so none is claimed.
      article: {
        publishedTime: guide.published,
        author: "https://zainmushtaq9.github.io/",
        section: "Guides",
      },
      jsonLd: [
        breadcrumbJsonLd(
          crumbsFor([["Guides", "/blog"], [guide.h1, null]]).filter((c) => c.path),
          path,
        ),
        guideArticleJsonLd(guide),
        faqJsonLd(guide.faqs, path),
      ],
      links: [
        { href: "/blog", label: "Guides" },
        ...guideTools.map((t) => ({ href: `/tools/${t.slug}`, label: t.name })),
        ...relatedGuides.map((g) => ({ href: `/guides/${g.slug}`, label: g.h1 })),
      ],
    };
  }
  // Static pages (home, indexes, legal).
  const page = STATIC_PAGES[path];
  if (!page) throw new Error(`no metadata for route: ${path}`);
  let links;
  if (path === "/") links = [
    { href: "/tools", label: "Browse all 81 free tools" },
    { href: "/workflows", label: "See workflows" },
    ...CATEGORIES.map((c) => ({ href: c.path, label: c.name })),
    ...TOOLS.map((t) => ({ href: `/tools/${t.slug}`, label: t.name })),
    ...GUIDES.map((g) => ({ href: `/guides/${g.slug}`, label: g.h1 })),
  ];
  else if (path === "/tools") links = [
    ...CATEGORIES.map((c) => ({ href: c.path, label: c.name })),
    ...TOOLS.map((t) => ({ href: `/tools/${t.slug}`, label: t.name })),
  ];
  else if (path === "/workflows") links = [{ href: "/workflows/youtube-creator", label: "YouTube Creator Workflow" }];
  else if (path === "/collections") links = COLLECTIONS.map((c) => ({ href: `/collections/${c.slug}`, label: c.name }));
  else if (path === "/blog") links = [...ARTICLES.map((a) => ({ href: `/blog/${a.slug}`, label: a.title })), ...GUIDES.map((g) => ({ href: `/guides/${g.slug}`, label: g.h1 }))];
  else links = [{ href: "/tools", label: "Browse all 81 free tools" }];
  // Homepage keeps the WebSite + Organization JSON-LD already in the
  // shell. FAQPage is prerendered too (patch 067 audit: it was
  // client-only, so no-JS crawlers/AI answers never saw it) using the
  // same HOME_FAQS copy as Home.jsx — keep the two in sync.
  const jsonLd =
    path === "/"
      ? [faqJsonLd(HOME_FAQS, "/")]
      : [
          breadcrumbJsonLd(
            crumbsFor([[page.h1, null]]).filter((c) => c.path),
            path,
          ),
        ];
  if (path === "/tools")
    jsonLd.push(
      itemListJsonLd(
        "All Free Tools",
        TOOLS.map((t) => ({ name: t.name, path: `/tools/${t.slug}` })),
        path,
      ),
    );
  else if (path === "/collections")
    jsonLd.push(
      itemListJsonLd(
        "Tool Collections",
        COLLECTIONS.map((c) => ({
          name: c.name,
          path: `/collections/${c.slug}`,
        })),
        path,
      ),
    );
  else if (path === "/blog")
    jsonLd.push(
      itemListJsonLd(
        "CreatorToolbox Blog",
        ARTICLES.map((a) => ({ name: a.title, path: `/blog/${a.slug}` })),
        path,
      ),
      blogJsonLd(ARTICLES),
    );
  // Homepage FAQ text mirror (Home.jsx visible section, same
  // HOME_FAQS copy as the FAQPage schema above).
  const body =
    path === "/"
      ? `<h2>Frequently asked questions</h2>${faqHtml(HOME_FAQS)}` +
        `<p>By CreatorToolbox · Page last updated November 2026</p>`
      : "";
  return { ...page, body, jsonLd, links };
}

function main() {
  const templatePath = join(outDir, "index.html");
  if (!existsSync(templatePath)) {
    console.error(`template not found: ${templatePath} — run vite build first`);
    process.exit(1);
  }
  const template = readFileSync(templatePath, "utf8");
  if (!/<div id="root">/.test(template) || !/<title>/.test(template)) {
    console.error(`template ${templatePath} does not look like the built shell (no <div id="root"> or <title>)`);
    process.exit(1);
  }

  // Asset base: detected from the built JS path (e.g. /creator-toolbox/assets/…),
  // falling back to $PAGES_BASE_PATH, then "/".
  const assetMatch = template.match(/src="([^"]*)\/assets\/[^"]*\.js"/);
  const base = assetMatch
    ? assetMatch[1] === ""
      ? "/"
      : `${assetMatch[1]}/`
    : process.env.PAGES_BASE_PATH || "/";

  // Route list: the same registry the sitemap is generated from.
  const manifest = JSON.parse(
    readFileSync(join(root, "frontend/public/route-manifest.json"), "utf8"),
  );
  const routes = manifest.pages;
  if (!Array.isArray(routes) || routes.length === 0) {
    console.error("route-manifest.json has no pages");
    process.exit(1);
  }
  // Cross-check against the sitemap so a drifted sitemap cannot silently
  // leave a listed URL without a static file.
  const sitemap = readFileSync(join(root, "frontend/public/sitemap.xml"), "utf8");
  const sitemapPaths = [...sitemap.matchAll(/<loc>[^<]*<\/loc>/g)].map((m) =>
    m[0].replace(/<\/?loc>/g, "").replace(SITE_URL, "") || "/",
  );
  const missing = sitemapPaths.filter((p) => !routes.includes(p));
  if (missing.length) {
    console.error(`sitemap lists ${missing.length} URL(s) not in route-manifest.json: ${missing.join(", ")}`);
    process.exit(1);
  }

  let written = 0;
  for (const path of routes) {
    const meta = routeMeta(path, base);
    const seo = pageMeta({ title: meta.title, description: meta.description, path });
    const links = [
      { href: "/", label: SITE_NAME },
      ...meta.links,
      ...NAV_LINKS.filter(
        (n) => n.href !== "/" && !meta.links.some((l) => l.href === n.href),
      ),
    ];
    // IndieWeb microformats2 h-card (patch 071): mirror of the visible
    // Footer.jsx "Built by" identity line, so no-JS crawlers and
    // microformats parsers read the same person entity as the founder
    // Person JSON-LD. No <div> — see static-body note above.
    const identityCard =
      `<p class="h-card">Built by <a class="p-name u-url u-uid" href="https://zainmushtaq9.github.io/" rel="me">Muhammad Zain Mushtaq</a> ` +
      `<span class="p-note">(BS in Information Technology, Bahauddin Zakariya University (BZU), Multan, through Legend College)</span> · ` +
      `<a href="https://github.com/ZainMushtaq9/creator-toolbox" rel="me">GitHub</a> · ` +
      `<a href="https://www.linkedin.com/in/muhammad-zain-mushtaq-ab54871b2" rel="me">LinkedIn</a></p>`;
    const staticBody =
      `<main class="container section"><h1>${esc(meta.h1)}</h1>` +
      `<p class="lede">${esc(meta.lede)}</p>` +
      (meta.body || "") +
      `<p>${links.map((l) => `<a href="${esc(withBase(base, l.href))}">${esc(l.label)}</a>`).join(" · ")}</p>` +
      identityCard +
      `</main>`;

    let html = template;
    // Strip tags a previous prerender run inserted (idempotent re-runs).
    html = html.replace(/<!-- prerendered: route [^>]*-->\n?/g, "");
    html = html.replace(/<link rel="canonical"[^>]*>\n?/g, "");
    html = html.replace(/<meta name="robots"[^>]*>\n?/g, "");
    html = html.replace(/<meta property="og:[^>]*>\n?/g, "");
    html = html.replace(/<meta property="article:[^>]*>\n?/g, "");
    html = html.replace(/<meta name="twitter:[^>]*>\n?/g, "");
    html = html.replace(
      /<script type="application\/ld\+json" data-prerender="1">[\s\S]*?<\/script>\n?/g,
      "",
    );
    // Title + meta description (mirror SeoHead/pageMeta).
    if (!/<title>[\s\S]*?<\/title>/.test(html)) {
      console.error(`template has no <title> to replace (route ${path})`);
      process.exit(1);
    }
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(seo.title)}</title>`);
    if (!/<meta name="description"/.test(html)) {
      console.error(`template has no meta description to replace (route ${path})`);
      process.exit(1);
    }
    html = html.replace(
      /<meta name="description" content=".*?"[^>]*>/,
      `<meta name="description" content="${esc(meta.description)}" />`,
    );
    // Canonical, robots, OG tags + JSON-LD before </head>.
    // WebPage node first (patch 076), mirroring SeoHead client-side.
    const allJsonLd = [
      webPageJsonLd({ title: meta.title, description: meta.description, path }),
      ...(meta.jsonLd || []),
    ];
    const jsonLdBlock = `<script type="application/ld+json" data-prerender="1">${JSON.stringify(allJsonLd).replace(/</g, "\\u003c")}</script>\n`;
    const articleBlock = meta.article
      ? `<meta property="article:published_time" content="${esc(meta.article.publishedTime)}" />\n` +
        `<meta property="article:author" content="${esc(meta.article.author)}" />\n` +
        `<meta property="article:section" content="${esc(meta.article.section)}" />\n`
      : "";
    const headBlock =
      `<!-- prerendered: route ${path} -->\n` +
      `<link rel="canonical" href="${esc(seo.canonical)}" />\n` +
      `<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1" />\n` +
      `<meta property="og:type" content="${meta.article ? "article" : "website"}" />\n` +
      articleBlock +
      `<meta property="og:title" content="${esc(meta.title)}" />\n` +
      `<meta property="og:description" content="${esc(meta.description)}" />\n` +
      `<meta property="og:url" content="${esc(seo.canonical)}" />\n` +
      `<meta property="og:site_name" content="${esc(SITE_NAME)}" />\n` +
      `<meta property="og:locale" content="en_US" />\n` +
      `<meta property="og:image" content="${esc(OG_IMAGE)}" />\n` +
      `<meta property="og:image:type" content="image/png" />\n` +
      `<meta property="og:image:width" content="1200" />\n` +
      `<meta property="og:image:height" content="630" />\n` +
      `<meta property="og:image:alt" content="${esc(OG_IMAGE_ALT)}" />\n` +
      `<meta name="twitter:card" content="summary_large_image" />\n` +
      `<meta name="twitter:title" content="${esc(meta.title)}" />\n` +
      `<meta name="twitter:description" content="${esc(meta.description)}" />\n` +
      `<meta name="twitter:image" content="${esc(OG_IMAGE)}" />\n` +
      `<meta name="twitter:image:alt" content="${esc(OG_IMAGE_ALT)}" />\n` +
      jsonLdBlock;
    if (!/<\/head>/.test(html)) {
      console.error(`template has no </head> (route ${path})`);
      process.exit(1);
    }
    html = html.replace("</head>", `${headBlock}</head>`);
    // Static content inside #root (createRoot replaces it on mount).
    // Static body contains no <div>, so the non-greedy match is exact.
    if (!/<div id="root">[\s\S]*?<\/div>/.test(html)) {
      console.error(`template has no <div id="root">...</div> to replace (route ${path})`);
      process.exit(1);
    }
    html = html.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${staticBody}</div>`);

    if (path === "/") {
      writeFileSync(templatePath, html);
      written++;
      continue;
    }
    // Directory index + extensionless twin (see header comment).
    const dir = join(outDir, path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), html);
    written++;
    writeFileSync(join(outDir, `${path.slice(1)}.html`), html);
    written++;
  }
  console.log(`prerendered ${routes.length} routes -> ${written} files in ${outDir} (base ${base})`);
}

main();
