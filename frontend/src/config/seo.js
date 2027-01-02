import { SITE_URL, SITE_NAME, CONTACT_EMAIL } from "./site.js";
export function pageMeta({ title, description, path, type = "website" }) {
  const url = `${SITE_URL}${path}`;
  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    canonical: url,
    og: { type, title, description, url, siteName: SITE_NAME }
  };
}
// WebApplication properties per schema.org (patch 074): every value
// is true of all 81 tools — free with no sign-up, runs in the browser
// (JavaScript required), English UI, published by the Organization
// entity. No ratings/reviews: none exist, none invented.
// applicationCategory per tool category (patch 083): schema.org /
// Google software-app docs want a supported category value that
// matches what the app actually does — one blanket
// MultimediaApplication misclassified the PDF, text, calculator and
// SEO tools. applicationSubCategory carries the site's own category
// name (tools.js CATEGORIES) for the narrower label.
const APP_CATEGORY = {
  "youtube-tools": ["MultimediaApplication", "YouTube Tools"],
  "instagram-tools": ["SocialNetworkingApplication", "Instagram Tools"],
  "tiktok-tools": ["SocialNetworkingApplication", "TikTok Tools"],
  "social-video-tools": ["SocialNetworkingApplication", "Social Video Tools"],
  "image-tools": ["DesignApplication", "Image Tools"],
  "text-tools": ["UtilitiesApplication", "Text Tools"],
  "calculator-tools": ["UtilitiesApplication", "Calculator Tools"],
  "pdf-tools": ["BusinessApplication", "PDF Tools"],
  "seo-tools": ["DeveloperApplication", "SEO Tools"]
};
export function webAppJsonLd(tool) {
  const [applicationCategory, applicationSubCategory] =
    APP_CATEGORY[tool.category] || ["UtilitiesApplication", "Online Tools"];
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    // @id + mainEntityOfPage (patch 087): the app node names itself
    // and its page, and the WebPage node points back with
    // mainEntity, so the tool is the page's declared primary entity.
    "@id": `${SITE_URL}/tools/${tool.slug}#webapplication`,
    mainEntityOfPage: { "@id": `${SITE_URL}/tools/${tool.slug}#webpage` },
    name: tool.name,
    url: `${SITE_URL}/tools/${tool.slug}`,
    applicationCategory,
    applicationSubCategory,
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    isAccessibleForFree: true,
    // featureList (patch 094, schema.org SoftwareApplication):
    // features/modules this application provides. First entry mirrors
    // the visible "Supported formats and limitations" line (tools.js
    // formats) exactly, limits included; second is true of all 81
    // tools. Nothing is claimed here that the page does not show.
    featureList: [tool.formats, "Free to use, no sign-up required"],
    inLanguage: "en",
    image: `${SITE_URL}/og-image.png`,
    // isPartOf (patch 100, schema.org CreativeWork/isPartOf): the
    // tool declared its page and publisher but not the WebSite it
    // belongs to, unlike BlogPosting/Article/WebPage nodes. Point
    // at the WebSite @id (patch 065) so all 81 tools read as part
    // of one site graph. Entity accuracy only, not a documented
    // ranking signal.
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORGANIZATION_ID },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock"
    },
    description: tool.description
  };
}
// BreadcrumbList @id (patch 086, schema.org WebPage/breadcrumb):
// the breadcrumb node gets the page's own #breadcrumb @id and the
// WebPage node points at it with the breadcrumb property, so the
// trail is part of the page graph instead of a loose block.
// Homepage has no breadcrumb node, so it gets no reference either.
export function breadcrumbJsonLd(items, pagePath) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    // itemListOrder (patch 088, schema.org/itemListOrder): positions
    // run 1..n from homepage to current page, so the order type is
    // ascending — declared instead of left for crawlers to guess.
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    // Breadcrumb entity link (patch 102, schema.org BreadcrumbList):
    // the trail carried its #breadcrumb @id (patch 086) but no
    // language or page link, unlike FAQPage/ItemList/HowTo. Declare
    // inLanguage and mainEntityOfPage -> the page's WebPage @id so
    // search/AI systems read the trail as part of that page's graph.
    // Items and order are unchanged; nothing is invented.
    ...(pagePath
      ? {
          "@id": `${SITE_URL}${pagePath}#breadcrumb`,
          // BreadcrumbList url (patch 112, schema.org Thing/url):
          // the trail named its page only through @id/mainEntityOfPage;
          // it now also declares the page's canonical url directly,
          // like ItemList (107), BlogPosting (110) and FAQPage (111)
          // do. Items and order are unchanged; nothing is invented.
          url: `${SITE_URL}${pagePath}`,
          inLanguage: "en",
          // Breadcrumb isPartOf (patch 106, schema.org
          // CreativeWork/isPartOf): every other CreativeWork node
          // (WebApplication 100, FAQPage 104, HowTo 105, WebPage,
          // BlogPosting, guide Article, Blog) declares isPartOf ->
          // WebSite; the breadcrumb trail did not. Items and order
          // are unchanged; nothing is invented.
          isPartOf: { "@id": WEBSITE_ID },
          mainEntityOfPage: { "@id": `${SITE_URL}${pagePath}#webpage` }
        }
      : {}),
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem", position: i + 1,
      name: it.name, item: `${SITE_URL}${it.path}`
    }))
  };
}
// ItemList for listing pages (all tools, categories, collections, blog
// index) so search engines and AI crawlers can read the page as an
// ordered list of the real tools/articles it links to (schema.org
// ItemList; Google carousel docs use the same position + url shape).
export function itemListJsonLd(name, items, pagePath) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    // ItemList entity link (patch 098, schema.org ItemList): the
    // list was a loose block with no identity. It now carries its
    // own #itemlist @id, declares inLanguage, and points
    // mainEntityOfPage at the page's WebPage @id (patch 076), so
    // search/AI systems read the list as part of that page's
    // graph — same pattern as FAQPage (patch 089). Items and
    // order are unchanged; nothing is invented.
    ...(pagePath
      ? {
          "@id": `${SITE_URL}${pagePath}#itemlist`,
          // ItemList url (patch 107, schema.org Thing/url): the
          // list named its page only through @id/mainEntityOfPage;
          // it now also declares the page's canonical url directly,
          // like WebPage/Blog/BlogPosting nodes do. Items and
          // order are unchanged; nothing is invented.
          url: `${SITE_URL}${pagePath}`,
          inLanguage: "en",
          mainEntityOfPage: { "@id": `${SITE_URL}${pagePath}#webpage` }
        }
      : {}),
    name,
    // itemListOrder (patch 088): positions run 1..n in the order the
    // page lists the items, so ascending is the true order type.
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem", position: i + 1,
      name: it.name, url: `${SITE_URL}${it.path}`
    }))
  };
}
// HowTo structured data (patch 081, schema.org/HowTo): mirrors the
// visible "How to use the ..." steps every tool page already shows,
// same tools.js howTo array, so search/AI crawlers can read the
// instructions as ordered HowToStep items. No totalTime/cost/supply
// invented. Google no longer shows HowTo rich results; this is
// machine-readable instruction data, not a ranking promise.
export function howToJsonLd(tool) {
  const url = `${SITE_URL}/tools/${tool.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${url}#howto`,
    // HowTo url (patch 114, schema.org Thing/url): the HowTo node
    // named its page only through @id/mainEntityOfPage, unlike
    // ItemList (107), BlogPosting (110), FAQPage (111) and
    // BreadcrumbList (112), which all declare the canonical url
    // directly. Declare it here too; steps are unchanged and
    // nothing is invented.
    url,
    name: `How to use the ${tool.name}`,
    description: tool.description,
    inLanguage: "en",
    // HowTo isPartOf (patch 105, schema.org CreativeWork/isPartOf):
    // HowTo is a CreativeWork subtype; every other CreativeWork node
    // already declares isPartOf -> WebSite (WebApplication patch 100,
    // FAQPage patch 104, BlogPosting, guide Article, WebPage, Blog),
    // but the HowTo node did not. Steps unchanged, nothing invented.
    isPartOf: { "@id": WEBSITE_ID },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    step: (tool.howTo || []).map((text, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text
    }))
  };
}
// FAQPage entity link (patch 089, schema.org FAQPage): the FAQ node
// was a loose block with no identity. It now carries its own #faq
// @id, declares inLanguage, and points mainEntityOfPage at the
// page's WebPage @id (patch 076), so search/AI systems read the
// questions as part of that page's graph. The questions themselves
// still mirror the visible FAQ copy exactly; nothing is invented.
export function faqJsonLd(faqs, pagePath = "/") {
  const url = `${SITE_URL}${pagePath}`;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    // FAQPage url (patch 111, schema.org Thing/url): the FAQ node
    // named its page only through @id/mainEntityOfPage; it now also
    // declares the page's canonical url directly, like ItemList
    // (patch 107) and BlogPosting (patch 110) do. Questions and
    // answers unchanged; nothing is invented.
    url,
    inLanguage: "en",
    // FAQPage isPartOf (patch 104, schema.org CreativeWork/isPartOf):
    // FAQPage is a WebPage/CreativeWork subtype, and every other
    // CreativeWork node (WebApplication, BlogPosting, guide Article,
    // WebPage, Blog) already declares isPartOf -> WebSite; the FAQ
    // node did not. Point it at the WebSite @id (patch 065) so the
    // questions read as part of one site graph. Questions unchanged;
    // entity accuracy only, not a documented ranking signal.
    isPartOf: { "@id": WEBSITE_ID },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    mainEntity: (faqs || []).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };
}
// Stable entity identifiers (patch 065, same trick as the portfolio
// site): one @id per entity, identical in index.html static JSON-LD
// and here, so search/AI systems resolve one Organization, one
// WebSite and one founder Person instead of separate inline copies.
// The founder @id is the portfolio site's Person @id on purpose —
// it is the same person, so both sites point at one entity.
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const BLOG_ID = `${SITE_URL}/blog#blog`;
export const FOUNDER_ID = "https://zainmushtaq9.github.io/#person";
export function founderJsonLd() {
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: "Muhammad Zain Mushtaq",
    url: "https://zainmushtaq9.github.io/",
    sameAs: [
      "https://zainmushtaq9.github.io/",
      "https://github.com/ZainMushtaq9",
      "https://www.linkedin.com/in/muhammad-zain-mushtaq-ab54871b2",
      "https://scholar.google.com/citations?user=PE3AYfQAAAAJ",
      "https://www.kaggle.com/zainmushtaq"
    ],
    // Matches the visible footer "Built by" line (Footer.jsx).
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "BS in Information Technology",
        recognizedBy: {
          "@type": "CollegeOrUniversity",
          name: "Bahauddin Zakariya University (BZU), Multan, through Legend College"
        }
      }
    ]
  };
}
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    alternateName: "Creator Toolbox",
    url: SITE_URL,
    description: "Free online tools for content creators, developers, designers, students and digital marketers.",
    // WebSite inLanguage (patch 103, schema.org WebSite/CreativeWork):
    // every page-level node already declares inLanguage en, but the
    // site-level WebSite node did not. The whole site is English
    // (html lang="en"), so declare it once here and in the static
    // index.html mirror. Entity accuracy only, not a documented
    // ranking signal.
    inLanguage: "en",
    publisher: { "@id": ORGANIZATION_ID },
    // Real site search: /tools reads the q parameter (AllTools.jsx).
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/tools?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };
}
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description: "CreatorToolbox — free online tools for creators.",
    // Organization logo ImageObject (patch 122, schema.org
    // Organization/logo + Google Search Central Organization
    // structured data): logo was a plain URL string; Google accepts
    // an ImageObject with url/width/height and requires at least
    // 112x112 px — favicon-192.png is a real 192x192 PNG, so the
    // dimensions are declared exactly. Same node in the static
    // index.html mirror and the BlogPosting publisher below.
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/favicon-192.png`,
      width: 192,
      height: 192
    },
    // Same address shown on the contact page (patch 066).
    contactPoint: {
      "@type": "ContactPoint",
      email: CONTACT_EMAIL,
      contactType: "customer support",
      url: `${SITE_URL}/contact`
    },
    sameAs: [
      "https://github.com/ZainMushtaq9/creator-toolbox",
      "https://zainmushtaq9.github.io/",
      "https://www.linkedin.com/in/muhammad-zain-mushtaq-ab54871b2"
    ],
    founder: founderJsonLd()
  };
}
// Blog entity (patch 085, schema.org Blog): the 7 articles were
// loose BlogPosting nodes with nothing naming the blog they belong
// to. One Blog node on /blog lists them as blogPost entries (real
// headline/url/date from blog.js), and each BlogPosting points back
// with isPartOf, so search/AI systems read one connected graph.
// Entity accuracy only, not a documented ranking signal.
export function blogJsonLd(articles) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": BLOG_ID,
    name: "CreatorToolbox Blog",
    url: `${SITE_URL}/blog`,
    description:
      "Practical guides for creators: image compression, YouTube titles and earnings, Instagram bios and engagement, image sizes and word counts.",
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORGANIZATION_ID },
    author: { "@id": FOUNDER_ID },
    blogPost: (articles || []).map((a) => ({
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/${a.slug}#blogposting`,
      headline: a.title,
      url: `${SITE_URL}/blog/${a.slug}`,
      datePublished: a.date
    }))
  };
}
// BlogPosting wordCount (patch 084, schema.org Article): counted
// from the article's own body paragraphs in blog.js, the same text
// the page shows — never estimated or invented. Gives search/AI
// systems the article's real length. No image property: the
// articles have no representative image of their own and Google's
// Article guidance says not to use a logo as the article image, so
// the branded og-image is not passed off as one.
export function blogPostingJsonLd(article) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE_URL}/blog/${article.slug}#blogposting`,
    // BlogPosting url (patch 110, schema.org Thing/url): the main
    // article node named its page only through @id/mainEntityOfPage,
    // unlike the guide Article node and the Blog node's blogPost
    // stubs, which both declare url directly. Declare the canonical
    // article url here too; nothing is invented.
    url: `${SITE_URL}/blog/${article.slug}`,
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    wordCount: (article.body || []).join(" ").split(/\s+/).filter(Boolean).length,
    // isAccessibleForFree (patch 095, schema.org CreativeWork +
    // Google paywalled-content structured data): the article is
    // readable by everyone — no paywall, subscription or
    // registration — so the flag is declared true instead of left
    // for crawlers to guess. Same for guide Articles below.
    isAccessibleForFree: true,
    inLanguage: "en",
    // mentions (patch 096, schema.org CreativeWork/mentions): the
    // article references and links one real tool (blog.js tool
    // slug), so the BlogPosting points at that tool's
    // WebApplication entity (@id from patch 087) instead of
    // leaving the connection as a plain visible link only.
    ...(article.tool
      ? { mentions: [{ "@id": `${SITE_URL}/tools/${article.tool}#webapplication` }] }
      : {}),
    isPartOf: { "@id": BLOG_ID },
    mainEntityOfPage: { "@id": `${SITE_URL}/blog/${article.slug}#webpage` },
    author: {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: "Muhammad Zain Mushtaq",
      url: "https://zainmushtaq9.github.io/"
    },
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      url: SITE_URL,
      // Publisher logo ImageObject (patch 122): same logo node as
      // organizationJsonLd — see the comment there.
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/favicon-192.png`,
        width: 192,
        height: 192
      }
    }
  };
}
// Article node for comparison guides (patch 093, schema.org
// Article + Google Search Central Article structured data): the
// 10 /guides/<slug> pages are articles but carried only
// BreadcrumbList + FAQPage. headline/description/datePublished
// come from guides.js (published = real go-live date, patch 092),
// wordCount is counted from the guide's own visible text
// (direct answer, headings, paragraphs, lists, table cells, FAQ
// questions/answers) — never estimated. Author is the
// Organization, matching the visible "By CreatorToolbox" byline.
// No image property, same reasoning as patch 084: guides have no
// representative image and the branded og-image is not one.
export function guideArticleJsonLd(guide) {
  const parts = [guide.directAnswer || ""];
  for (const sec of guide.sections || []) {
    parts.push(sec.h2 || "", ...(sec.paragraphs || []), ...(sec.list || []));
    if (sec.table) {
      parts.push(sec.table.caption || "", ...(sec.table.head || []));
      for (const row of sec.table.rows || []) parts.push(...row);
    }
  }
  for (const f of guide.faqs || []) parts.push(f.q, f.a);
  const url = `${SITE_URL}/guides/${guide.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: guide.h1,
    description: guide.description,
    url,
    datePublished: guide.published,
    wordCount: parts.join(" ").split(/\s+/).filter(Boolean).length,
    // isAccessibleForFree (patch 095): see blogPostingJsonLd —
    // guides are free to read, no paywall or registration.
    isAccessibleForFree: true,
    inLanguage: "en",
    // mentions (patch 096): see blogPostingJsonLd — each guide
    // references and links its tools (guides.js tools list), so
    // the Article points at those WebApplication entities.
    mentions: (guide.tools || []).map((slug) => ({
      "@id": `${SITE_URL}/tools/${slug}#webapplication`
    })),
    isPartOf: { "@id": WEBSITE_ID },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID }
  };
}
// WebPage node per page (patch 076, schema.org WebPage): every page
// declares itself once, with its own @id, pointing isPartOf at the
// WebSite entity (patch 065) so search/AI systems read one connected
// graph instead of loose blocks. Most specific subtype where one
// fits: AboutPage, ContactPage, CollectionPage for listing pages.
// No dates: per-page publish/modified dates are not tracked, and
// none are invented. about -> Organization on the homepage only,
// where the page really is about the site itself.
export function webPageJsonLd({ title, description, path }) {
  const url = `${SITE_URL}${path}`;
  const type =
    path === "/about"
      ? "AboutPage"
      : path === "/contact"
        ? "ContactPage"
        : path === "/tools" ||
            path === "/collections" ||
            path === "/blog" ||
            path === "/workflows" ||
            path.startsWith("/collections/") ||
            /^\/[a-z-]+-tools$/.test(path)
          ? "CollectionPage"
          : "WebPage";
  const node = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: `${title} | ${SITE_NAME}`,
    description,
    // WebPage isAccessibleForFree (patch 123, schema.org
    // CreativeWork): every page is readable by everyone — no
    // paywall, subscription or registration. Tool WebApplication
    // (patch 074) and article nodes (patch 095) already declare
    // it; the page node itself did not.
    isAccessibleForFree: true,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORGANIZATION_ID },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${SITE_URL}/og-image.png`,
      width: 1200,
      height: 630
    }
  };
  if (path === "/") node.about = { "@id": ORGANIZATION_ID };
  else node.breadcrumb = { "@id": `${url}#breadcrumb` };
  // mainEntity (patch 087, schema.org WebPage/mainEntity): a tool
  // page's primary entity is its WebApplication, a blog article's
  // is its BlogPosting — both nodes already carry those @ids.
  // Listing pages (patch 125): the 20 pages that emit an ItemList
  // node with a #itemlist @id (patch 098) — /tools, the 9 category
  // pages, /collections and its 8 kits, /blog — now declare that
  // list as the page's primary entity, completing the graph the
  // same way tool/article pages do. /workflows is a CollectionPage
  // but emits no ItemList, so it gets none rather than a dangling
  // reference; static pages likewise get none.
  if (/^\/tools\/[^/]+$/.test(path))
    node.mainEntity = { "@id": `${url}#webapplication` };
  else if (/^\/blog\/[^/]+$/.test(path))
    node.mainEntity = { "@id": `${url}#blogposting` };
  else if (/^\/guides\/[^/]+$/.test(path))
    node.mainEntity = { "@id": `${url}#article` };
  else if (
    path === "/tools" ||
    path === "/collections" ||
    path === "/blog" ||
    path.startsWith("/collections/") ||
    /^\/[a-z-]+-tools$/.test(path)
  )
    node.mainEntity = { "@id": `${url}#itemlist` };
  return node;
}
