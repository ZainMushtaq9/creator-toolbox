import { Link, useParams } from "react-router-dom";
import SeoHead from "../components/SeoHead.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";
import { getGuide, GUIDES } from "../config/guides.js";
import { getTool } from "../config/tools.js";
import { breadcrumbJsonLd, faqJsonLd, guideArticleJsonLd } from "../config/seo.js";

// Comparison/guide pages (patch 092, owner-approved roadmap step 6
// adaptation): unique honest comparisons of our own tools and formats.
// No invented prices, reviews or competitor claims. Content lives in
// config/guides.js; prerender.mjs mirrors this visible structure.
export default function GuidePage() {
  const { slug } = useParams();
  const guide = getGuide(slug);
  if (!guide) {
    return (
      <div className="container section">
        <h1>Guide not found</h1>
        <p>There is no guide at this address. <Link to="/tools">Browse all 81 tools</Link> or <Link to="/blog">read the blog</Link>.</p>
      </div>
    );
  }
  const path = `/guides/${guide.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/blog" },
    { name: guide.h1, path: null }
  ];
  const jsonLd = [
    breadcrumbJsonLd(crumbs.filter((c) => c.path), path),
    guideArticleJsonLd(guide),
    faqJsonLd(guide.faqs, path)
  ];
  const tools = (guide.tools || []).map(getTool).filter(Boolean);
  const related = (guide.relatedGuides || [])
    .map((s) => GUIDES.find((g) => g.slug === s))
    .filter(Boolean);
  return (
    <div className="container section">
      <SeoHead title={guide.title} description={guide.description} path={path} jsonLd={jsonLd} article={{ publishedTime: guide.published, author: "https://zainmushtaq9.github.io/", section: "Guides" }} />
      <Breadcrumb items={crumbs} />
      <article style={{ maxWidth: 760 }}>
        <h1>{guide.h1}</h1>
        <p className="lede">{guide.directAnswer}</p>
        <p style={{ fontSize: ".9rem", opacity: .8 }}>By CreatorToolbox · Updated December 2026</p>
        {guide.sections.map((sec, i) => (
          <section key={i}>
            <h2>{sec.h2}</h2>
            {(sec.paragraphs || []).map((p, j) => <p key={j}>{p}</p>)}
            {sec.table && (
              <table className="table" style={{ width: "100%", borderCollapse: "collapse" }}>
                <caption style={{ textAlign: "left", fontWeight: 600, padding: "8px 0" }}>{sec.table.caption}</caption>
                <thead>
                  <tr>{sec.table.head.map((h, j) => <th key={j} scope="col" style={{ textAlign: "left", padding: "8px 8px 8px 0" }}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {sec.table.rows.map((row, j) => (
                    <tr key={j}>
                      {row.map((cell, k) => k === 0
                        ? <th key={k} scope="row" style={{ textAlign: "left", padding: "8px 8px 8px 0", verticalAlign: "top" }}>{cell}</th>
                        : <td key={k} style={{ padding: "8px 8px 8px 0", verticalAlign: "top" }}>{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {sec.list && (
              <ul>{sec.list.map((item, j) => <li key={j}>{item}</li>)}</ul>
            )}
          </section>
        ))}
        <section className="faq" aria-labelledby="guide-faqs">
          <h2 id="guide-faqs">Frequently asked questions</h2>
          {guide.faqs.map((f, i) => (
            <details key={i}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </section>
        {tools.length > 0 && (
          <section aria-labelledby="guide-tools">
            <h2 id="guide-tools">Tools for this job</h2>
            <ul>
              {tools.map((t) => (
                <li key={t.slug}><Link to={`/tools/${t.slug}`}>{t.name}</Link> — {t.description}</li>
              ))}
            </ul>
          </section>
        )}
        {related.length > 0 && (
          <section aria-labelledby="more-guides">
            <h2 id="more-guides">More comparison guides</h2>
            <ul>
              {related.map((g) => (
                <li key={g.slug}><Link to={`/guides/${g.slug}`}>{g.h1}</Link></li>
              ))}
            </ul>
          </section>
        )}
        <p><Link to="/blog">← All guides and articles</Link> · <Link to="/tools">All tools</Link></p>
      </article>
    </div>
  );
}
