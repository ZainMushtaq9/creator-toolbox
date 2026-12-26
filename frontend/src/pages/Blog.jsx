import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead.jsx";
import { ARTICLES } from "../config/blog.js";
import { GUIDES } from "../config/guides.js";
import { getTool } from "../config/tools.js";
import { itemListJsonLd, blogJsonLd } from "../config/seo.js";

export default function Blog() {
  return (
    <div className="container section">
      <SeoHead title="Blog — Creator Guides" description="Practical guides for creators: image compression, YouTube titles and earnings, Instagram bios and engagement, image sizes and word counts." path="/blog" jsonLd={[itemListJsonLd("CreatorToolbox Blog", ARTICLES.map((a) => ({ name: a.title, path: `/blog/${a.slug}` })), "/blog"), blogJsonLd(ARTICLES)]} />
      <h1>Blog</h1>
      <p className="lede">Practical guides that support the tools — each article answers a real question with examples.</p>
      <div className="grid">
        {ARTICLES.map((a) => {
          const tool = getTool(a.tool);
          return (
            <article className="card" key={a.slug}>
              <h3><Link to={`/blog/${a.slug}`}>{a.title}</Link></h3>
              <p>{a.description}</p>
              <p>{tool && <><Link to={`/tools/${tool.slug}`}>Use the {tool.name} →</Link> · </>}<time dateTime={a.date}>{a.date}</time></p>
            </article>
          );
        })}
      </div>
      <h2>Comparison guides</h2>
      <p className="lede">Side-by-side comparisons that help you pick the right format, field or tool for the job.</p>
      <div className="grid">
        {GUIDES.map((g) => (
          <article className="card" key={g.slug}>
            <h3><Link to={`/guides/${g.slug}`}>{g.h1}</Link></h3>
            <p>{g.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
