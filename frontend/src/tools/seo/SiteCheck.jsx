import { useState } from "react";
import { useCopy, Actions } from "../shared.jsx";
import { downloadText } from "../../utils/format.js";
import { auditHtml, SAMPLE_GOOD_HTML, SAMPLE_BAD_HTML } from "./siteCheckAudit.js";

// Live demo (Hugging Face Spaces) for the full URL audit.
// Empty for now: the Space is being prepared in a separate task. Fill this
// in with the real Space URL once it exists — until then the page shows a
// "being prepared" note instead of a dead link. Do not invent a URL here.
const HF_DEMO_URL = "";

// Local Python prototype (audit.py + app.py, Cycle 1): run it on your own
// computer with `python3 app.py`, then open http://127.0.0.1:8000.
// It fetches the live page server-side, so it can measure HTTPS, status
// and load time — the three checks a browser page cannot run.

function buildReport(result) {
  const lines = [
    `SiteCheck audit — ${result.url || "(pasted HTML)"}`,
    `Score: ${result.score}/${result.maxScore} on the 10 checks a browser can run.`,
    `Full score would be out of ${result.fullMaxScore} — the other 30 points (HTTPS, page status, load time) need a live fetch.`,
    "",
    ...result.checks.map((c) => `${c.name}: ${c.status.toUpperCase()} (${c.points}/${c.max}) — ${c.detail} Fix: ${c.fix}`),
    "",
    "Not measured in the browser:",
    ...result.liveChecks.map((c) => `${c.name}: ${c.detail}`),
    "",
    result.summary,
  ];
  return lines.join("\n");
}

export default function SiteCheck() {
  const [url, setUrl] = useState("");
  const [html, setHtml] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const { msg, copy } = useCopy();

  const runAudit = (sourceHtml, sourceUrl) => {
    try {
      const r = auditHtml(sourceHtml, sourceUrl || url);
      setResult(r);
      setError("");
    } catch (e) {
      setResult(null);
      setError(e.message || "Could not run the audit.");
    }
  };

  const loadSample = (sample, sampleUrl) => {
    setHtml(sample);
    setUrl(sampleUrl);
    runAudit(sample, sampleUrl);
  };

  return (
    <div>
      <p className="notice info">
        This tool audits the HTML of one page, in your browser. Paste the page source and get a score out of 70
        across 10 checks, with a plain fix for each issue. Nothing is uploaded and nothing is stored.
        Three checks — HTTPS, page status and load time, worth 30 points — can only be measured by a live
        server fetch, so they are listed separately and never guessed. This audit does not check backlinks,
        keyword volume, Google rankings or traffic.
      </p>

      <label htmlFor="sc-url">Page URL (optional — used to tell internal links from external links)</label>
      <input id="sc-url" className="input" type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" />
      <label htmlFor="sc-html">Page HTML — open the page, choose View Source, select all, copy, and paste it here</label>
      <textarea id="sc-html" className="input" rows={10} value={html} onChange={(e) => setHtml(e.target.value)} placeholder="<!doctype html> ..." />
      <div className="toolbar">
        <button type="button" className="btn" onClick={() => runAudit(html, url)}>Audit this HTML</button>
        <button type="button" className="btn secondary" onClick={() => loadSample(SAMPLE_GOOD_HTML, "https://rosewoodbakery.example/")}>Try a good example</button>
        <button type="button" className="btn secondary" onClick={() => loadSample(SAMPLE_BAD_HTML, "https://badsite.example/")}>Try a bad example</button>
      </div>
      {error && <p className="notice" role="alert">{error}</p>}

      {result && (
        <div className="output">
          <h2>Score: {result.score}/{result.maxScore}</h2>
          <p>{result.summary}</p>
          <div className="kv">
            <div className="stat"><b>{result.checks.filter((c) => c.status === "pass").length}</b>Passed</div>
            <div className="stat"><b>{result.checks.filter((c) => c.status === "warn").length}</b>Need attention</div>
            <div className="stat"><b>{result.checks.filter((c) => c.status === "fail").length}</b>Failed</div>
            <div className="stat"><b>{result.words}</b>Words</div>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 16 }}>
            <caption className="sr-only">Audit results</caption>
            <thead>
              <tr><th scope="col" style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid var(--border)" }}>Check</th><th scope="col" style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid var(--border)" }}>Result</th><th scope="col" style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid var(--border)" }}>Detail and fix</th></tr>
            </thead>
            <tbody>
              {result.checks.map((c) => (
                <tr key={c.name}>
                  <td style={{ padding: "8px", verticalAlign: "top" }}>{c.name}</td>
                  <td style={{ padding: "8px", verticalAlign: "top" }}><b>{c.status.toUpperCase()}</b> ({c.points}/{c.max})</td>
                  <td style={{ padding: "8px", verticalAlign: "top" }}>{c.detail}<br /><b>Fix:</b> {c.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3>Not measured in the browser (30 points)</h3>
          <p>
            A web page cannot download other websites: browsers block cross-site fetches (CORS), and most sites
            do not allow it. So these three checks are shown as not measured, not guessed:
          </p>
          <ul>
            {result.liveChecks.map((c) => (
              <li key={c.name}><b>{c.name} ({c.max} points):</b> {c.detail} {c.fix}</li>
            ))}
          </ul>
          {msg && <p className="success" role="status">{msg}</p>}
          <Actions
            hasResult={!!result}
            onCopyAll={() => copy(buildReport(result))}
            onDownload={() => downloadText("sitecheck-audit.txt", buildReport(result))}
            onReset={() => { setResult(null); setHtml(""); setUrl(""); setError(""); }}
          />
        </div>
      )}

      <section aria-labelledby="sc-live">
        <h2 id="sc-live">Full live audit by URL (100 points)</h2>
        <p>
          For the full 100-point audit — including HTTPS, page status and load time — the page must be fetched
          by a server. Two ways to do that:
        </p>
        {HF_DEMO_URL ? (
          <p><a href={HF_DEMO_URL} target="_blank" rel="noreferrer">Open the live SiteCheck demo</a> — paste a URL there and get the full 100-point audit, free, no sign-up.</p>
        ) : (
          <p><b>Live demo:</b> being prepared. The link will appear here once the free demo is live.</p>
        )}
        <p>
          <b>Run it on your own computer:</b> the free Python prototype (audit.py + app.py) fetches the page
          server-side. Run <code>python3 app.py</code> and open <code>http://127.0.0.1:8000</code>.
          No installation, no API key, no cost.
        </p>
        <p>
          The CreatorToolbox Cloudflare Worker already has a server-side page fetcher, but it powers the
          owner-only SEO dashboard (/seo/audit) and is not connected to this public tool. Connecting it is a
          separate deployment decision, not part of this page.
        </p>
      </section>
    </div>
  );
}
