import { Helmet } from "react-helmet-async";
import { pageMeta, webPageJsonLd } from "../config/seo.js";
import { OG_IMAGE, OG_IMAGE_ALT } from "../config/site.js";

// Unique title / description / canonical / OG per page, plus optional JSON-LD.
// No fake reviews, ratings or prices are ever added to structured data.
// `article` (blog posts only) switches og:type to "article" and adds the
// ogp.me article:* properties from the article's own data — dates are
// never invented, so a missing field is simply omitted.
export default function SeoHead({ title, description, path, jsonLd, article }) {
  const meta = pageMeta({ title, description, path });
  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={meta.canonical} />
      <meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1" />
      <meta property="og:type" content={article ? "article" : "website"} />
      {article?.publishedTime ? <meta property="article:published_time" content={article.publishedTime} /> : null}
      {article?.modifiedTime ? <meta property="article:modified_time" content={article.modifiedTime} /> : null}
      {article?.author ? <meta property="article:author" content={article.author} /> : null}
      {article?.section ? <meta property="article:section" content={article.section} /> : null}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={meta.canonical} />
      <meta property="og:site_name" content="CreatorToolbox" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={OG_IMAGE_ALT} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />
      <meta name="twitter:image:alt" content={OG_IMAGE_ALT} />
      <script type="application/ld+json">{JSON.stringify(webPageJsonLd({ title, description, path }))}</script>
      {(Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : []).map((node, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(node)}</script>
      ))}
    </Helmet>
  );
}
