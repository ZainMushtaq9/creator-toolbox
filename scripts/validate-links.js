// Checks internal links in the route manifest: every /tools/*, /collections/*
// and /blog/* path referenced by the registry must exist in publicPages.
import { publicPages, TOOLS } from "../frontend/src/config/tools.js";
import { COLLECTIONS } from "../frontend/src/config/collections.js";
import { ARTICLES } from "../frontend/src/config/blog.js";
import { GUIDES } from "../frontend/src/config/guides.js";

const pages = new Set(publicPages.map((p) => p.path));
let errors = 0;
const check = (from, path) => {
  if (!pages.has(path)) { console.error(`BROKEN LINK from ${from}: ${path}`); errors++; }
};
for (const t of TOOLS) check("registry", `/tools/${t.slug}`);
for (const c of COLLECTIONS) check("collections", `/collections/${c.slug}`);
for (const a of ARTICLES) check("blog", `/blog/${a.slug}`);
for (const g of GUIDES) check("guides", `/guides/${g.slug}`);
for (const g of GUIDES) for (const t of g.tools || []) check(`guide ${g.slug} tool`, `/tools/${t}`);
for (const g of GUIDES) for (const r of g.relatedGuides || []) check(`guide ${g.slug} related`, `/guides/${r}`);
for (const t of TOOLS) for (const r of t.related || []) check(`tool ${t.slug} related`, `/tools/${r}`);
for (const t of TOOLS) for (const l of t.contextLinks || []) check(`tool ${t.slug} contextLink`, `/tools/${l.slug}`);
console.log(`link check: ${pages.size} public pages known, ${errors} broken link(s).`);
process.exit(errors ? 1 : 0);
