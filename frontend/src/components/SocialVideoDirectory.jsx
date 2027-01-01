import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ToolCard from "./ToolCard.jsx";
import { getTool } from "../config/tools.js";
import {
  SOCIAL_VIDEO_PLATFORMS,
  SOCIAL_VIDEO_FILTERS,
  SOCIAL_VIDEO_FAQS,
} from "../config/socialVideoDirectory.js";

// Ethical directory: official own-content download / export links only.
// No third-party downloader is listed anywhere in this component or its
// data file — platform terms do not permit those services for copying
// other creators' videos, so the directory links only to each
// platform's own official help or account pages.
export default function SocialVideoDirectory() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const activeFilter = SOCIAL_VIDEO_FILTERS.find((f) => f.slug === filter) || SOCIAL_VIDEO_FILTERS[0];
  const q = query.trim().toLowerCase();

  const platforms = useMemo(
    () =>
      SOCIAL_VIDEO_PLATFORMS.filter(
        (p) =>
          (filter === "all" || p.tags.includes(filter)) &&
          (!q ||
            `${p.name} ${p.description} ${p.label} ${p.keywords}`.toLowerCase().includes(q)),
      ),
    [filter, q],
  );

  // Tab pill glide (patch 117 pattern): one pill slides behind the
  // active filter chip, 220ms ease-out; reduced-motion disables it in CSS.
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
  }, [filter]);

  const tools = useMemo(
    () =>
      (activeFilter.tools || [])
        .map(getTool)
        .filter(Boolean)
        .filter(
          (t) =>
            !q ||
            `${t.name} ${t.description} ${t.keywords}`.toLowerCase().includes(q),
        ),
    [activeFilter, q],
  );

  return (
    <section aria-labelledby="svd-heading">
      <h2 id="svd-heading">Official download and export routes — for your own content only</h2>
      <p className="lede">
        Official links and steps to download or export videos <strong>you uploaded</strong>,
        videos a creator has given you written permission for, or a direct file you own.
        This directory never downloads another creator&apos;s video, a movie, or music, and it
        lists no third-party downloader sites: platform terms do not permit those services for
        copying other people&apos;s videos, so every button below goes to the platform&apos;s own
        official help or account page. CreatorToolbox is not affiliated with any platform named here.
      </p>

      <label htmlFor="svd-search"><strong>Search platforms and tools</strong></label>
      <input
        id="svd-search"
        className="input"
        type="search"
        placeholder="Search by platform or tool — try “TikTok”, “export” or “thumbnail”…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ margin: "8px 0 12px" }}
      />

      <div className="toolbar chip-bar" role="group" aria-label="Filter the directory" ref={chipsRef}>
        {pill && <span className="chip-pill" aria-hidden="true" style={{ transform: `translate(${pill.left}px, ${pill.top}px)`, width: pill.width, height: pill.height }} />}
        {SOCIAL_VIDEO_FILTERS.map((f) => (
          <button
            key={f.slug}
            type="button"
            className={`chip${filter === f.slug ? " active" : ""}`}
            aria-pressed={filter === f.slug}
            onClick={() => setFilter(f.slug)}
          >
            {f.name}
          </button>
        ))}
      </div>

      <p aria-live="polite">
        Showing {platforms.length} of {SOCIAL_VIDEO_PLATFORMS.length} platforms
        {activeFilter.slug !== "all" ? ` in ${activeFilter.name}` : ""}.
        {activeFilter.note ? ` ${activeFilter.note}` : ""}
      </p>

      {platforms.length === 0 ? (
        <p>
          No platform matches this search and filter.{" "}
          <button
            type="button"
            className="btn ghost btn-sm"
            onClick={() => { setQuery(""); setFilter("all"); }}
          >
            Clear search and filter
          </button>
        </p>
      ) : (
        <div className="grid svd-grid">
          {platforms.map((p) => (
            <article className="card svd-card" key={p.slug}>
              <div className="svd-head">
                <span className="svd-mark" aria-hidden="true">{p.mark}</span>
                <h3>{p.name}</h3>
              </div>
              <span className="category-badge">{p.label}</span>
              <p>{p.description}</p>
              <p><strong>Link toolkit:</strong> {p.toolDoes}</p>
              <p><strong>Own-content route:</strong> {p.route}</p>
              <p><strong>Official download option:</strong> {p.officialOption}</p>
              <p><strong>Creator export option:</strong> {p.exportOption}</p>
              <p><strong>Formats / resolution:</strong> {p.formats}</p>
              <p><strong>Restrictions:</strong> {p.restrictions}</p>
              <details>
                <summary>Steps: download your own {p.name} video</summary>
                <ol>{p.ownSteps.map((s, i) => <li key={i}>{s}</li>)}</ol>
              </details>
              <details>
                <summary>Steps: a video with creator permission</summary>
                <ol>{p.permissionSteps.map((s, i) => <li key={i}>{s}</li>)}</ol>
              </details>
              <p className="svd-verified">Official link verified {p.verified}.</p>
              <p className="svd-actions">
                <a className="btn btn-sm" href={p.officialUrl} target="_blank" rel="noopener noreferrer">
                  Official {p.name} page
                </a>
                {p.toolSlug ? (
                  <Link className="btn secondary btn-sm" to={`/tools/${p.toolSlug}`}>
                    {getTool(p.toolSlug)?.name}
                  </Link>
                ) : null}
              </p>
            </article>
          ))}
        </div>
      )}

      <h2>Directory table</h2>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <caption className="sr-only">Platform, own-content route and official link</caption>
          <thead><tr><th scope="col" style={{ textAlign: "left" }}>Platform</th><th scope="col" style={{ textAlign: "left" }}>Own-content route</th><th scope="col" style={{ textAlign: "left" }}>Official link</th></tr></thead>
          <tbody>
            {platforms.map((p) => (
              <tr key={p.slug}>
                <td>{p.toolSlug ? <Link to={`/tools/${p.toolSlug}`}>{p.name} Link Toolkit</Link> : p.name}</td>
                <td>{p.route}</td>
                <td><a href={p.officialUrl} target="_blank" rel="noopener noreferrer">Official {p.name} page</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Have a direct link to a media file you own (.mp4, .webm, .mov or .mp3)? The{" "}
        <Link to="/tools/video-link-toolkit">Video Link Toolkit hub</Link> shows the file name and a
        download button for your own file, and cleans up to 1000 mixed-platform links in one batch.
      </p>

      <h2>Related CreatorToolbox tools</h2>
      {tools.length === 0 ? (
        <p>
          CreatorToolbox has no {activeFilter.name.toLowerCase()} tool yet, so nothing is
          listed here rather than a fake tool. The platform cards above still give the
          official own-content routes, and the{" "}
          <Link to="/tools/video-link-toolkit">Video Link Toolkit</Link> cleans share links
          and reads video IDs in your browser.
        </p>
      ) : (
        <div className="grid">{tools.map((t) => <ToolCard key={t.slug} tool={t} />)}</div>
      )}

      <div className="faq">
        <h2>Frequently asked questions</h2>
        {SOCIAL_VIDEO_FAQS.map((f, i) => (
          <details key={i}><summary>{f.q}</summary><p>{f.a}</p></details>
        ))}
      </div>
    </section>
  );
}
