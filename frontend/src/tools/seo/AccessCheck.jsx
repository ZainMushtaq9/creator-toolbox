import { useState } from "react";
import { useCopy, Actions } from "../shared.jsx";
import { downloadText } from "../../utils/format.js";
import { auditHtml, SAMPLE_GOOD_HTML, SAMPLE_BAD_HTML } from "./accessCheckAudit.js";

// Live demo (Hugging Face Spaces) for the full URL audit.
// Empty for now: no Space has been prepared for AccessCheck. Fill this
// in with the real Space URL once it exists — until then the page shows a
// "being prepared" note instead of a dead link. Do not invent a URL here.
const HF_DEMO_URL = "";

// Local Python prototype (audit.py + app.py, Cycle 3): run it on your own
// computer with `python3 app.py`, then open http://127.0.0.1:8000.
// It fetches the live page server-side, so it can audit a URL directly —
// the browser page below audits HTML you paste in, with the same 14 checks.

function buildReport(result) {
  const lines = [
    `AccessCheck audit — ${result.url || "(pasted HTML)"}`,
    `Score: ${result.score}/${result.maxScore} across 14 accessibility checks.`,
    "",
    ...result.checks.map((c) => `${c.name}: ${c.status.toUpperCase()} (${c.points}/${c.max}) — ${c.detail} Fix: ${c.fix}`),
    "",
    result.summary,
    "",
    "Limits: this is an automated audit aid, not legal advice and not proof of WCAG compliance. Colour contrast is measured only from colour pairs in inline styles and <style> blocks; external CSS was not checked. Alt text is checked for presence, not accuracy. Keyboard use, screen-reader announcements, focus visibility and reading order need a person to check.",
  ];
  return lines.join("\n");
}

export default function AccessCheck() {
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
        This tool audits one page for accessibility, in your browser. Paste the page source and get a score out of 100
        across 14 checks — page language, title, image alt text, form labels, button names, link text, heading order,
        colour contrast, zoom, landmarks, duplicate IDs, tab order, media captions and a skip link — with a plain fix
        for each issue. Nothing is uploaded and nothing is stored. This is an audit aid, not legal advice and not proof
        of WCAG compliance: automated checks cover only part of WCAG, and keyboard use, screen-reader announcements
        and whether alt text is accurate still need a person to check.
      </p>

      <label htmlFor="ac-url">Page URL (optional — shown in the report only)</label>
      <input id="ac-url" className="input" type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" />
      <label htmlFor="ac-html">Page HTML — open the page, choose View Source, select all, copy, and paste it here</label>
      <textarea id="ac-html" className="input" rows={10} value={html} onChange={(e) => setHtml(e.target.value)} placeholder="<!doctype html> ..." />
      <div className="toolbar">
        <button type="button" className="btn" onClick={() => runAudit(html, url)}>Audit this HTML</button>
        <button type="button" className="btn secondary" onClick={() => loadSample(SAMPLE_GOOD_HTML, "https://example.com/")}>Try a good example</button>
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
            <div className="stat"><b>{result.images}</b>Images</div>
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
          <h3>What this audit cannot check</h3>
          <ul>
            <li><b>Colour contrast from external CSS:</b> only colours written in inline styles and <code>&lt;style&gt;</code> blocks are measured. If your text colour comes from an external stylesheet, check it with a browser contrast tool. Text must reach a 4.5:1 ratio against its background (WCAG 1.4.3).</li>
            <li><b>Whether alt text is accurate:</b> the tool checks that alt text exists, not that it describes the image. A wrong alt text passes the presence check — read it yourself.</li>
            <li><b>Keyboard and screen-reader use:</b> try the page with only a keyboard, and listen to it with a screen reader. No HTML check can replace that.</li>
            <li><b>Whole sites and logged-in pages:</b> this is one page at a time, from HTML you paste in. It does not crawl a site or check pages behind a login.</li>
          </ul>
          {msg && <p className="success" role="status">{msg}</p>}
          <Actions
            hasResult={!!result}
            onCopyAll={() => copy(buildReport(result))}
            onDownload={() => downloadText("accesscheck-audit.txt", buildReport(result))}
            onReset={() => { setResult(null); setHtml(""); setUrl(""); setError(""); }}
          />
        </div>
      )}

      <section aria-labelledby="ac-live">
        <h2 id="ac-live">Full audit by URL (same 14 checks, fetched live)</h2>
        <p>
          The browser version above runs the full 100-point audit on HTML you paste in. To audit a URL directly,
          the page must be fetched by a server. Two ways to do that:
        </p>
        {HF_DEMO_URL ? (
          <p><a href={HF_DEMO_URL} target="_blank" rel="noreferrer">Open the live AccessCheck demo</a> — paste a URL there and get the same 14-check audit, free, no sign-up.</p>
        ) : (
          <p><b>Live demo:</b> being prepared. The link will appear here once the free demo is live.</p>
        )}
        <p>
          <b>Run it on your own computer:</b> the free Python prototype (audit.py + app.py) fetches the page
          server-side. Run <code>python3 app.py</code> and open <code>http://127.0.0.1:8000</code>.
          No installation, no API key, no cost.
        </p>
      </section>
    </div>
  );
}
