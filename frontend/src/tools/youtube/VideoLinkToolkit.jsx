import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  parseBatchLinks, countBatchInput, selectResults, buildTimestampLink,
  youtubeEmbedCode, linksToCsv, linksToTxt, MAX_BATCH_LINKS,
} from "./videoLinkToolkit.js";
import { useCopy } from "../shared.jsx";
import { downloadText } from "../../utils/format.js";

// Legal link tools only. Nothing here downloads videos from any
// platform, removes watermarks, or creates zip/archive files. Bulk
// actions are one by one: separate thumbnail image files, CSV/TXT
// export of clean links, or copying clean links.

const PLATFORM_SLUGS = {
  youtube: "youtube-link-toolkit",
  tiktok: "tiktok-link-toolkit",
  facebook: "facebook-link-toolkit",
  instagram: "instagram-link-toolkit",
  pinterest: "pinterest-link-toolkit",
};

const CONFIGS = {
  hub: {
    platform: null, label: "video",
    placeholder: "https://www.youtube.com/watch?v=dQw4w9WgXcQ\nhttps://www.tiktok.com/@user/video/1234567890",
    batch: true,
    steps: [
      ["YouTube (your own videos)", "Open YouTube Studio → Content → open the video's ⋮ menu → Download. YouTube gives you the file you uploaded (up to 720p for older uploads). Steps may vary slightly by app version."],
      ["TikTok (your own videos)", "Open your video in the TikTok app → Share → Save video. If Save is missing, check the video's privacy settings — saving can be switched off per video."],
      ["Facebook (your own videos)", "Open the video → ••• menu → Download video where offered, or use Settings → Download Your Information to export your own content in bulk."],
      ["Instagram (your own content)", "Use Accounts Centre → Your information and permissions → Download your information to export your own posts and Reels."],
      ["Pinterest (your own Pins)", "Open your Pin and use the share/download options Pinterest offers for your own content, or download the original file from where you created it."],
    ],
  },
  youtube: {
    platform: "youtube", label: "YouTube",
    placeholder: "https://www.youtube.com/watch?v=dQw4w9WgXcQ&si=tracking\nhttps://www.youtube.com/shorts/dQw4w9WgXcQ",
    batch: true,
    steps: [["YouTube (your own videos)", "Open YouTube Studio → Content → open the video's ⋮ menu → Download. YouTube gives you the file you uploaded (up to 720p for older uploads). Steps may vary slightly by app version."]],
  },
  tiktok: {
    platform: "tiktok", label: "TikTok",
    placeholder: "https://www.tiktok.com/@creator/video/7300000000000000000?_r=1",
    batch: false,
    steps: [["TikTok (your own videos)", "Open your video in the TikTok app → Share → Save video. If Save is missing, check the video's privacy settings — saving can be switched off per video."]],
  },
  facebook: {
    platform: "facebook", label: "Facebook",
    placeholder: "https://www.facebook.com/watch/?v=1234567890&fbclid=tracking",
    batch: false,
    steps: [["Facebook (your own videos)", "Open the video → ••• menu → Download video where offered, or use Settings → Download Your Information to export your own content in bulk."]],
  },
  instagram: {
    platform: "instagram", label: "Instagram",
    placeholder: "https://www.instagram.com/reel/Cabc123XYZ_/?igsh=tracking",
    batch: false,
    steps: [["Instagram (your own content)", "Use Accounts Centre → Your information and permissions → Download your information to export your own posts and Reels."]],
  },
  pinterest: {
    platform: "pinterest", label: "Pinterest",
    placeholder: "https://www.pinterest.com/pin/123456789012345678/?utm_medium=share",
    batch: false,
    steps: [["Pinterest (your own Pins)", "Open your Pin and use the share/download options Pinterest offers for your own content, or download the original file from where you created it."]],
  },
};

function ResultCard({ r, copy, expectedPlatform, selectable, checked, onToggle }) {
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
  const wrongPlatform = expectedPlatform && r.platform !== expectedPlatform;
  const embed = r.platform === "youtube" && r.id && r.kind !== "Playlist"
    ? youtubeEmbedCode(r.id, responsive)
    : r.embedCode;
  return (
    <li>
      <div style={{ width: "100%" }}>
        {selectable && (
          <label>
            <input type="checkbox" checked={checked} onChange={onToggle} />{" "}
            Select this link
            {r.platform !== "youtube" && " (thumbnail download is YouTube-only; this row can be copied or exported)"}
          </label>
        )}
        <p><strong>{r.platformLabel} · {r.kind}</strong>{r.id ? <> · ID: <code>{r.id}</code></> : null}
          {r.username ? <> · Creator: <code>{r.username}</code></> : null}</p>
        {wrongPlatform && (
          <p className="notice info">
            This is a {r.platformLabel} link. The clean link below still works, and the{" "}
            {PLATFORM_SLUGS[r.platform]
              ? <Link to={`/tools/${PLATFORM_SLUGS[r.platform]}`}>{r.platformLabel} Link Toolkit</Link>
              : <Link to="/tools/video-link-toolkit">Video Link Toolkit hub</Link>}{" "}
            is the page made for it.
          </p>
        )}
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

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// One by one, never a zip: fetch each YouTube thumbnail image and save
// it as its own file, with a small delay between files. The browser
// may ask permission for multiple downloads.
async function downloadThumbnailsOneByOne(rows, setMsg) {
  const targets = rows.filter((r) => r.ok && r.platform === "youtube" && r.thumbnails.length > 0);
  if (targets.length === 0) {
    setMsg("No YouTube rows in the current selection, so there are no thumbnails to download. Other platforms export or copy only.");
    return;
  }
  let saved = 0;
  for (const r of targets) {
    try {
      const res = await fetch(r.thumbnails[1].url);
      if (!res.ok) throw new Error("fetch failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `youtube-thumbnail-${r.id}.jpg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      saved += 1;
    } catch {
      window.open(r.thumbnails[1].url, "_blank", "noopener");
    }
    setMsg(`Downloading thumbnails one by one as separate image files: ${saved} of ${targets.length} saved. Your browser may ask permission for multiple downloads. No zip file is created.`);
    await sleep(450);
  }
}

function Toolkit({ configKey }) {
  const config = CONFIGS[configKey];
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [mode, setMode] = useState("all");
  const [selected, setSelected] = useState(() => new Set());
  const [truncated, setTruncated] = useState(0);
  const { msg, setMsg, copy } = useCopy();

  const analyze = () => {
    setMsg("");
    if (!input.trim()) { setError(`Paste at least one ${config.label} link first.`); setResults([]); return; }
    setError("");
    const total = countBatchInput(input);
    setTruncated(config.batch && total > MAX_BATCH_LINKS ? total - MAX_BATCH_LINKS : 0);
    const parsed = parseBatchLinks(input);
    setResults(config.batch ? parsed : parsed.slice(0, 1));
    setSelected(new Set());
    setMode("all");
  };
  const reset = () => {
    setInput(""); setResults([]); setError(""); setMsg("");
    setSelected(new Set()); setMode("all"); setTruncated(0);
  };

  const okCount = results.filter((r) => r.ok).length;
  const activeRows = useMemo(
    () => selectResults(results, mode, selected),
    [results, mode, selected]
  );
  const activeOk = activeRows.filter((r) => r.ok);
  const youtubeActive = activeOk.filter((r) => r.platform === "youtube" && r.thumbnails.length > 0).length;

  const toggle = (index) => setSelected((prev) => {
    const next = new Set(prev);
    if (next.has(index)) next.delete(index); else next.add(index);
    return next;
  });
  const selectAll = () => setSelected(new Set(results.map((r, i) => (r.ok ? i : -1)).filter((i) => i >= 0)));
  const clearSelection = () => setSelected(new Set());

  return (
    <div>
      <p className="notice">
        This tool does <strong>not</strong> download videos from {config.platform ? config.label : "YouTube, TikTok, Facebook, Pinterest, Instagram"} or
        any other platform, and it does not remove watermarks. It reads the structure of a
        link you paste — platform, ID, clean share link{config.platform === "youtube" || !config.platform ? ", YouTube thumbnail, embed code, playlist and timestamp links" : " and embed guidance"}.
        Respect copyright: only download content you own or have permission for, using
        each platform's official steps below.
      </p>
      <label htmlFor={`video-links-${configKey}`}>
        {config.batch
          ? `${config.label === "video" ? "Video" : config.label} link (or up to ${MAX_BATCH_LINKS} links, one per line)`
          : `${config.label} link`}
      </label>
      <textarea id={`video-links-${configKey}`} className="input" rows={config.batch ? 6 : 3} value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={config.placeholder} />
      <div className="toolbar">
        <button type="button" className="btn" onClick={analyze}>Analyze Link</button>
        <button type="button" className="btn ghost" onClick={reset}>Reset</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {msg && <p className="success" role="status">{msg}</p>}
      {truncated > 0 && (
        <p className="notice info">
          {truncated} link{truncated === 1 ? " was" : "s were"} over the {MAX_BATCH_LINKS}-link batch limit and
          not read. Split very large lists into batches of {MAX_BATCH_LINKS} or fewer; large batches can slow
          the browser while the rows render.
        </p>
      )}
      {results.length > 0 && (
        <div>
          <p>{okCount} of {results.length} link{results.length === 1 ? "" : "s"} read successfully
            {config.batch && results.length > 1 ? ` · ${selected.size} selected · ${activeOk.length} in the current selection mode` : ""}.</p>
          {config.batch && results.length > 1 && (
            <fieldset>
              <legend>Bulk actions apply to</legend>
              <label>
                <input type="radio" name={`sel-mode-${configKey}`} checked={mode === "all"}
                  onChange={() => setMode("all")} /> All links
              </label>{" "}
              <label>
                <input type="radio" name={`sel-mode-${configKey}`} checked={mode === "selected"}
                  onChange={() => setMode("selected")} /> Selected only ({selected.size})
              </label>{" "}
              <label>
                <input type="radio" name={`sel-mode-${configKey}`} checked={mode === "none"}
                  onChange={() => setMode("none")} /> None
              </label>
              <div className="toolbar">
                <button type="button" className="btn btn-sm secondary" onClick={selectAll}>Select all</button>
                <button type="button" className="btn btn-sm secondary" onClick={clearSelection}>Clear selection</button>
              </div>
              <p>
                Bulk actions work one by one — no zip or archive file is created. Thumbnail download
                is available for YouTube rows only ({youtubeActive} in the current selection); other
                platforms export or copy only. Your browser may ask permission for multiple downloads.
              </p>
              <div className="toolbar">
                <button type="button" className="btn secondary" disabled={activeOk.length === 0}
                  onClick={() => downloadThumbnailsOneByOne(activeRows, setMsg)}>
                  Download thumbnails one by one ({youtubeActive})
                </button>
                <button type="button" className="btn secondary" disabled={activeOk.length === 0}
                  onClick={() => downloadText("video-links.csv", linksToCsv(activeRows), "text/csv")}>Export CSV</button>
                <button type="button" className="btn secondary" disabled={activeOk.length === 0}
                  onClick={() => downloadText("video-links.txt", linksToTxt(activeRows))}>Export TXT</button>
                <button type="button" className="btn secondary" disabled={activeOk.length === 0}
                  onClick={() => copy(linksToTxt(activeRows))}>Copy clean links</button>
              </div>
            </fieldset>
          )}
          <ul className="result-list">
            {results.map((r, i) => (
              <ResultCard key={`${r.cleanUrl || r.input}-${i}`} r={r} copy={copy}
                expectedPlatform={config.platform}
                selectable={config.batch && results.length > 1 && r.ok}
                checked={selected.has(i)} onToggle={() => toggle(i)} />
            ))}
          </ul>
        </div>
      )}
      <h3>Download your own content — official steps</h3>
      {config.steps.map(([title, steps]) => (
        <details key={title}>
          <summary>{title}</summary>
          <p>{steps}</p>
        </details>
      ))}
      {config.platform && (
        <p>
          Working with links from several platforms? Use the{" "}
          <Link to="/tools/video-link-toolkit">Video Link Toolkit hub</Link>, or the per-platform pages:{" "}
          <Link to="/tools/youtube-link-toolkit">YouTube</Link>,{" "}
          <Link to="/tools/tiktok-link-toolkit">TikTok</Link>,{" "}
          <Link to="/tools/facebook-link-toolkit">Facebook</Link>,{" "}
          <Link to="/tools/instagram-link-toolkit">Instagram</Link>,{" "}
          <Link to="/tools/pinterest-link-toolkit">Pinterest</Link>.
        </p>
      )}
      <p className="notice info">
        Parsing runs in your browser — pasted links are not uploaded. The only network request is the
        YouTube thumbnail preview image, which your browser loads from YouTube's image server.
      </p>
    </div>
  );
}

export default function VideoLinkToolkit() {
  return <Toolkit configKey="hub" />;
}
export function YoutubeLinkToolkit() {
  return <Toolkit configKey="youtube" />;
}
export function TiktokLinkToolkit() {
  return <Toolkit configKey="tiktok" />;
}
export function FacebookLinkToolkit() {
  return <Toolkit configKey="facebook" />;
}
export function InstagramLinkToolkit() {
  return <Toolkit configKey="instagram" />;
}
export function PinterestLinkToolkit() {
  return <Toolkit configKey="pinterest" />;
}
