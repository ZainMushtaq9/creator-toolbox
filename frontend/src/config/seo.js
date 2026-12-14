import { SITE_URL, SITE_NAME } from "./site.js";
export function pageMeta({ title, description, path, type = "website" }) {
  const url = `${SITE_URL}${path}`;
  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    canonical: url,
    og: { type, title, description, url, siteName: SITE_NAME }
  };
}
export function webAppJsonLd(tool) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    url: `${SITE_URL}/tools/${tool.slug}`,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: tool.description
  };
}
export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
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
export function itemListJsonLd(name, items) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem", position: i + 1,
      name: it.name, url: `${SITE_URL}${it.path}`
    }))
  };
}
export function faqJsonLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (faqs || []).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };
}
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: "Creator Toolbox",
    url: SITE_URL,
    description: "Free online tools for content creators, developers, designers, students and digital marketers."
  };
}
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    description: "CreatorToolbox — free online tools for creators.",
    sameAs: [
      "https://github.com/ZainMushtaq9/creator-toolbox",
      "https://zainmushtaq9.github.io/",
      "https://www.linkedin.com/in/muhammad-zain-mushtaq-ab54871b2"
    ],
    founder: {
      "@type": "Person",
      name: "Muhammad Zain Mushtaq",
      url: "https://zainmushtaq9.github.io/"
    }
  };
}
export function blogPostingJsonLd(article) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    inLanguage: "en",
    mainEntityOfPage: `${SITE_URL}/blog/${article.slug}`,
    author: {
      "@type": "Person",
      name: "Muhammad Zain Mushtaq",
      url: "https://zainmushtaq9.github.io/"
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL
    }
  };
}
