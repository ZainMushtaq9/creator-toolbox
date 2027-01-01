import { useState } from "react";
import { parseBatchLinks, buildTimestampLink, youtubeEmbedCode, linksToCsv, linksToTxt, MAX_BATCH_LINKS } from "./videoLinkToolkit.js";
import { useCopy } from "../shared.jsx";
import { downloadText } from "../../utils/format.js";

const OWN_CONTENT_STEPS = [
  ["YouTube (your own videos)", "Open YouTube Studio → Content → open the video's ⋮ menu → Download. YouTube gives you the file you uploaded (up to 720p for older uploads). Steps may vary slightly by app version."],
  ["TikTok (your own videos)", "Open your video in the TikTok app → Share → Save video. If Save is missing, check the video's privacy settings — saving can be switched off per video."],
  ["Facebook (your own videos)", "Open the video → ••• menu → Download video where offered, or use Settings → Download Your Information to export your own content in bulk."],
  ["Instagram (your own content)", "Use Accounts Centre → Your information and permissions → Download your information to export your own posts and Reels."],
  ["Pinterest (your own Pins)", "Open your Pin and use the share/download options Pinterest offers for your own content, or download the original file from where you created it."],
];

function ResultCard({ r, copy }) {
  const [seconds, setSeconds] = useState(r.startSeconds ?? 90);
  const [responsive, setResponsive] = useState(true);
  if (!r.ok) {
    return (
      <li>
        <div>
          <p><strong>Could not read this link</strong></p>
          <p style={{ wordBreak: "break-all" }}>{r.input}</p>
          <p>{r.error}</p>
        </div>
      </li>
    );
  }
  const embed = r.platform === "youtube" && r.id && r.kind !== "Playlist"
    ? youtubeEmbedCode(r.id, responsive)
    : r.embedCode;
  return (
    <li>
      <div style={{ width: "100%" }}>
        <p><strong>{r.platformLabel} · {r.kind}</strong>{r.id ? <> · ID: <code>{r.id}</code></> : null}</p>
        <p style={{ wordBreak: "break-all" }}>Clean share link: <a href={r.cleanUrl} target="_blank" rel="noopener noreferrer">{r.cleanUrl}</a></p>
        <div className="toolbar">
          <button type="button" className="btn btn-sm secondary" onClick={() => copy(r.cleanUrl)}>Copy clean link</button>
          {r.playlistUrl && <button type="button" className="btn btn-sm secondary" onClick={() => copy(r.playlistUrl)}>Copy playlist link</button>}
          {r.platform === "direct-file" && (
            <a className="btn btn-sm secondary" href={r.cleanUrl} download={r.fileName} target="_blank" rel="noopener noreferrer">
              Download {r.fileName}
            </a>
          )}
        </div>
        {r.playlistUrl && <p style={{ wordBreak: "break-all" }}>Playlist: <a href={r.playlistUrl} target="_blank" rel="noopener noreferrer">{r.playlistUrl}</a></p>}
        {r.startSeconds !== null && r.startSeconds !== undefined && (
          <p>The pasted link starts at {r.startSeconds} seconds.</p>
        )}
        {r.thumbnails.length > 0 && (
          <div>
            <p><img src={r.thumbnails[1].url} alt="YouTube video thumbnail preview" width="320" height="180" loading="lazy" style={{ maxWidth: "100%", height: "auto", borderRadius: 8 }} /></p>
            <p>Thumbnail images (the preview loads from YouTube's image server):</p>
            <ul>
              {r.thumbnails.map((t) => (
                <li key={t.url}>
                  <a href={t.url} target="_blank" rel="noopener noreferrer" download>{t.label}</a>
                </li>
              ))}
            </ul>
            <p>Right-click or long-press the opened image to save it. Only reuse thumbnails you own or have permission for.</p>
          </div>
        )}
        {r.platform === "youtube" && r.kind !== "Playlist" && (
          <div>
            <label htmlFor={`ts-${r.id}`}>Start at (seconds)</label>
            <input id={`ts-${r.id}`} className="input" type="number" min="0" value={seconds}
              onChange={(e) => setSeconds(e.target.value)} style={{ maxWidth: 180 }} />
            <div className="toolbar">
              <button type="button" className="btn btn-sm secondary" onClick={() => copy(buildTimestampLink(r.cleanUrl, seconds))}>
                Copy timestamp link
              </button>
            </div>
            <label>
              <input type="checkbox" checked={responsive} onChange={(e) => setResponsive(e.target.checked)} />{" "}
              Responsive embed (fills its container, keeps 16:9)
            </label>
          </div>
        )}
        {embed && (
          <div>
            <label htmlFor={`embed-${r.id}`}>Embed code</label>
            <textarea id={`embed-${r.id}`} className="input" rows={4} readOnly value={embed} />
            <div className="toolbar">
              <button type="button" className="btn btn-sm secondary" onClick={() => copy(embed)}>Copy embed code</button>
            </div>
          </div>
        )}
        {r.embedNote && <p>{r.embedNote}</p>}
        {r.note && <p>{r.note}</p>}
      </div>
    </li>
  );
}

export default function VideoLinkToolkit() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const { msg, setMsg, copy } = useCopy();

  const analyze = () => {
    setMsg("");
    if (!input.trim()) { setError("Paste at least one video link first."); setResults([]); return; }
    setError("");
    setResults(parseBatchLinks(input));
  };
  const reset = () => { setInput(""); setResults([]); setError(""); setMsg(""); };
  const okCount = results.filter((r) => r.ok).length;

  return (
    <div>
      <p className="notice">
        This tool does <strong>not</strong> download videos from YouTube, TikTok, Facebook, Pinterest,
        Instagram or any other platform, and it does not remove watermarks. It reads the structure of a
        link you paste — platform, ID, clean share link, YouTube thumbnail, embed code, playlist and
        timestamp links. Respect copyright: only download content you own or have permission for, using
        each platform's official steps below.
      </p>
      <label htmlFor="video-links">Video link (or up to {MAX_BATCH_LINKS} links, one per line)</label>
      <textarea id="video-links" className="input" rows={4} value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={"https://www.youtube.com/watch?v=dQw4w9WgXcQ\nhttps://www.tiktok.com/@user/video/1234567890"} />
      <div className="toolbar">
        <button type="button" className="btn" onClick={analyze}>Analyze Link</button>
        <button type="button" className="btn ghost" onClick={reset}>Reset</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {msg && <p className="success" role="status">{msg}</p>}
      {results.length > 0 && (
        <div>
          <p>{okCount} of {results.length} link{results.length === 1 ? "" : "s"} read successfully.</p>
          <ul className="result-list">
            {results.map((r, i) => <ResultCard key={`${r.cleanUrl || r.input}-${i}`} r={r} copy={copy} />)}
          </ul>
          {okCount > 1 && (
            <div className="toolbar">
              <button type="button" className="btn secondary" onClick={() => downloadText("video-links.csv", linksToCsv(results), "text/csv")}>Download CSV</button>
              <button type="button" className="btn secondary" onClick={() => downloadText("video-links.txt", linksToTxt(results))}>Download TXT</button>
            </div>
          )}
        </div>
      )}
      <h3>Download your own content — official steps</h3>
      {OWN_CONTENT_STEPS.map(([title, steps]) => (
        <details key={title}>
          <summary>{title}</summary>
          <p>{steps}</p>
        </details>
      ))}
      <p className="notice info">
        Parsing runs in your browser — pasted links are not uploaded. The only network request is the
        YouTube thumbnail preview image, which your browser loads from YouTube's image server.
      </p>
    </div>
  );
}
