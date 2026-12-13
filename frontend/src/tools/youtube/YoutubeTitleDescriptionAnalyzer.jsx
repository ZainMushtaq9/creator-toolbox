import { useState } from "react";
import { useCopy, Actions } from "../shared.jsx";
import { downloadText } from "../../utils/format.js";
import { analyzeTitleDescription, SAMPLE_GOOD, SAMPLE_BAD } from "./youtubeTitleAnalyzer.js";

function buildReport(result, input) {
  const lines = [
    `YouTube Title and Description Analyzer — title: "${input.title}"`,
    `Score: ${result.score}/${result.maxScore} across 8 checks.`,
    `Title length: ${result.titleLength} characters. Description length: ${result.descriptionLength} characters.`,
    "",
    ...result.checks.map((c) => `${c.name}: ${c.status.toUpperCase()} (${c.points}/${c.max}) — ${c.detail} Fix: ${c.fix}`),
    "",
    result.summary,
    "",
    "Limits: this score is this tool's own check of length, keyword use and structure. It does not predict views or virality, and it cannot know what YouTube's search or recommendation systems will do. The tool reads text you paste — it does not connect to your channel and it does not read your video.",
  ];
  return lines.join("\n");
}

export default function YoutubeTitleDescriptionAnalyzer() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [keyword, setKeyword] = useState("");
  const [tags, setTags] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const { msg, copy } = useCopy();

  const runAnalysis = (input) => {
    try {
      const r = analyzeTitleDescription(input);
      setResult(r);
      setError("");
    } catch (e) {
      setResult(null);
      setError(e.message || "Could not run the analysis.");
    }
  };

  const loadSample = (sample) => {
    setTitle(sample.title);
    setDescription(sample.description);
    setKeyword(sample.keyword);
    setTags(sample.tags);
    runAnalysis(sample);
  };

  const input = { title, description, keyword, tags };

  return (
    <div>
      <p className="notice info">
        Paste a video title and description, add your main keyword and tags, and get a score out of 100 across 8
        checks — title length, title clarity, keyword in the title, keyword in the description, description length,
        description structure, tags and word repetition — with a plain fix for each issue. Nothing is uploaded and
        nothing is stored, and the tool does not connect to your YouTube channel. This score is this tool&apos;s own
        check of length, keyword use and structure. It does not predict views or virality: a good title improves the
        chance of being clicked, it cannot guarantee it.
      </p>

      <label htmlFor="yt-title">Video title</label>
      <input id="yt-title" className="input" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="How to Make Sourdough Bread at Home in 5 Simple Steps" />
      <label htmlFor="yt-keyword">Main keyword — the one phrase a viewer would search for (optional, but needed for the full score)</label>
      <input id="yt-keyword" className="input" type="text" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="sourdough bread" />
      <label htmlFor="yt-desc">Video description</label>
      <textarea id="yt-desc" className="input" rows={8} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What the video teaches, who it is for, timestamps, links…" />
      <label htmlFor="yt-tags">Tags — comma-separated (optional, but needed for the full score)</label>
      <input id="yt-tags" className="input" type="text" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="sourdough, bread, baking, homemade bread" />
      <div className="toolbar">
        <button type="button" className="btn" onClick={() => runAnalysis(input)}>Analyse title and description</button>
        <button type="button" className="btn secondary" onClick={() => loadSample(SAMPLE_GOOD)}>Try a good example</button>
        <button type="button" className="btn secondary" onClick={() => loadSample(SAMPLE_BAD)}>Try a bad example</button>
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
            <div className="stat"><b>{result.titleLength}</b>Title characters</div>
            <div className="stat"><b>{result.descriptionLength}</b>Description characters</div>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 16 }}>
            <caption className="sr-only">Title and description analysis</caption>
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
          {msg && <p className="success" role="status">{msg}</p>}
          <Actions
            hasResult={!!result}
            onCopyAll={() => copy(buildReport(result, input))}
            onDownload={() => downloadText("youtube-title-analysis.txt", buildReport(result, input))}
            onReset={() => { setResult(null); setTitle(""); setDescription(""); setKeyword(""); setTags(""); setError(""); }}
          />
        </div>
      )}
    </div>
  );
}
