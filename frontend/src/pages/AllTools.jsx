import { useState, useMemo, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SeoHead from "../components/SeoHead.jsx";
import { itemListJsonLd } from "../config/seo.js";
import SearchBar from "../components/SearchBar.jsx";
import ToolCard from "../components/ToolCard.jsx";
import { TOOLS, CATEGORIES } from "../config/tools.js";
import { trackEvent } from "../services/analytics.js";

export default function AllTools() {
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") || "");
  const [category, setCategory] = useState("all");
  // search event: only the result count is sent — never the query text.
  const firstSearch = useRef(true);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((t) =>
      (category === "all" || t.category === category) &&
      (!q || t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q) || t.keywords.toLowerCase().includes(q))
    );
  }, [query, category]);
  const filteredCount = filtered.length;
  // Tab pill glide: one pill slides behind the active category chip.
  const chipsRef = useRef(null);
  const [pill, setPill] = useState(null);
  useEffect(() => {
    const measure = () => {
      const bar = chipsRef.current;
      const active = bar?.querySelector(".chip.active");
      if (!bar || !active) { setPill(null); return; }
      setPill({ left: active.offsetLeft, top: active.offsetTop, width: active.offsetWidth, height: active.offsetHeight });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [category]);
  useEffect(() => {
    if (!query.trim()) return undefined;
    if (firstSearch.current) { firstSearch.current = false; return undefined; }
    const timer = setTimeout(() => trackEvent("search", { results_count: filteredCount }), 600);
    return () => clearTimeout(timer);
  }, [query, filteredCount]);
  return (
    <div className="container section">
      <SeoHead title="All Free Tools" description="Browse all 65 free CreatorToolbox tools — YouTube, Instagram, TikTok, image, text, PDF, calculator and SEO tools that run in your browser, free with no sign-up." path="/tools" jsonLd={itemListJsonLd("All Free Tools", TOOLS.map((t) => ({ name: t.name, path: `/tools/${t.slug}` })), "/tools")} />
      <h1>All Tools</h1>
      <p className="lede">65 free tools on <Link to="/">CreatorToolbox</Link>. Most run entirely in your browser — no upload, no sign-up.</p>
      <SearchBar value={query} onChange={setQuery} />
      <div className="toolbar chip-bar" role="group" aria-label="Filter by category" ref={chipsRef}>
        {pill && <span className="chip-pill" aria-hidden="true" style={{ transform: `translate(${pill.left}px, ${pill.top}px)`, width: pill.width, height: pill.height }} />}
        <button type="button" className={`chip${category === "all" ? " active" : ""}`} onClick={() => setCategory("all")}>All ({TOOLS.length})</button>
        {CATEGORIES.map((c) => (
          <button key={c.slug} type="button" className={`chip${category === c.slug ? " active" : ""}`} onClick={() => setCategory(c.slug)}>{c.name}</button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <p>No tools match “{query}”. Try a different word, or <button type="button" className="btn ghost btn-sm" onClick={() => { setQuery(""); setCategory("all"); }}>clear the search</button>.</p>
      ) : (
        <div className="grid">{filtered.map((t) => <ToolCard key={t.slug} tool={t} />)}</div>
      )}
    </div>
  );
}
