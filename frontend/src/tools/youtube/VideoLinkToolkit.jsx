import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  parseBatchLinks, countBatchInput, selectResults, buildTimestampLink,
  youtubeEmbedCode, linksToCsv, linksToTxt, MAX_BATCH_LINKS,
} from "./videoLinkToolkit.js";
import { useCopy } from "../shared.jsx";
import { downloadText } from "../../utils/format.js";
import { SOCIAL_VIDEO_PLATFORMS, getSocialPlatform } from "../../config/socialVideoDirectory.js";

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
  x: "x-link-toolkit",
  snapchat: "snapchat-link-toolkit",
  reddit: "reddit-link-toolkit",
  linkedin: "linkedin-link-toolkit",
  vimeo: "vimeo-link-toolkit",
  dailymotion: "dailymotion-link-toolkit",
  twitch: "twitch-link-toolkit",
  threads: "threads-link-toolkit",
  likee: "likee-link-toolkit",
  rumble: "rumble-link-toolkit",
};

const CONFIGS = {
  hub: {
    platform: null, label: "video",
    placeholder: "https://www.youtube.com/watch?v=dQw4w9WgXcQ\nhttps://www.tiktok.com/@user/video/1234567890",
    batch: true,
  },
  youtube: {
    platform: "youtube", label: "YouTube",
    placeholder: "https://www.youtube.com/watch?v=dQw4w9WgXcQ&si=tracking\nhttps://www.youtube.com/shorts/dQw4w9WgXcQ",
    batch: true,
  },
  tiktok: {
    platform: "tiktok", label: "TikTok",
    placeholder: "https://www.tiktok.com/@creator/video/7300000000000000000?_r=1",
    batch: false,
  },
  facebook: {
    platform: "facebook", label: "Facebook",
    placeholder: "https://www.facebook.com/watch/?v=1234567890&fbclid=tracking",
    batch: false,
  },
  instagram: {
    platform: "instagram", label: "Instagram",
    placeholder: "https://www.instagram.com/reel/Cabc123XYZ_/?igsh=tracking",
    batch: false,
  },
  pinterest: {
    platform: "pinterest", label: "Pinterest",
    placeholder: "https://www.pinterest.com/pin/123456789012345678/?utm_medium=share",
    batch: false,
  },
  x: { platform: "x", label: "X", placeholder: "https://x.com/user/status/1700000000000000000?s=20", batch: false },
  snapchat: { platform: "snapchat", label: "Snapchat", placeholder: "https://www.snapchat.com/@creator/spotlight/abc123", batch: false },
  reddit: { platform: "reddit", label: "Reddit", placeholder: "https://www.reddit.com/r/videos/comments/abc123/title/", batch: false },
  linkedin: { platform: "linkedin", label: "LinkedIn", placeholder: "https://www.linkedin.com/posts/user_activity-1234567890-abcd", batch: false },
  vimeo: { platform: "vimeo", label: "Vimeo", placeholder: "https://vimeo.com/123456789", batch: false },
  dailymotion: { platform: "dailymotion", label: "Dailymotion", placeholder: "https://www.dailymotion.com/video/x7abc12", batch: false },
  twitch: { platform: "twitch", label: "Twitch", placeholder: "https://www.twitch.tv/videos/123456789", batch: false },
  threads: { platform: "threads", label: "Threads", placeholder: "https://www.threads.net/@creator/post/Cabc123XYZ_", batch: false },
  likee: { platform: "likee", label: "Likee", placeholder: "https://likee.video/@creator/video/123456", batch: false },
  rumble: { platform: "rumble", label: "Rumble", placeholder: "https://rumble.com/vabc12-my-title.html", batch: false },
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
        This tool does <strong>not</strong> download videos from {config.platform ? config.label : "YouTube, TikTok, Facebook, Instagram, Pinterest, X, Snapchat, Reddit, LinkedIn, Vimeo, Dailymotion, Twitch, Threads, Likee, Rumble"} or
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
      <h3>Official download/export — your own content</h3>
      {(config.platform ? [getSocialPlatform(config.platform)].filter(Boolean) : SOCIAL_VIDEO_PLATFORMS).map((pl) => (
        <details key={pl.slug}>
          <summary>{pl.name} (your own content) — {pl.route}</summary>
          <ol>{pl.ownSteps.map((step, i) => <li key={i}>{step}</li>)}</ol>
          <p>{pl.officialOption} {pl.exportOption}</p>
          <p>
            <a href={pl.officialUrl} target="_blank" rel="noopener noreferrer">Official {pl.name} page</a>
            {" "}(verified {pl.verified}). Menu names may vary slightly by app version.
          </p>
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
          <Link to="/tools/pinterest-link-toolkit">Pinterest</Link>,{" "}
          <Link to="/tools/x-link-toolkit">X</Link>,{" "}
          <Link to="/tools/snapchat-link-toolkit">Snapchat</Link>,{" "}
          <Link to="/tools/reddit-link-toolkit">Reddit</Link>,{" "}
          <Link to="/tools/linkedin-link-toolkit">LinkedIn</Link>,{" "}
          <Link to="/tools/vimeo-link-toolkit">Vimeo</Link>,{" "}
          <Link to="/tools/dailymotion-link-toolkit">Dailymotion</Link>,{" "}
          <Link to="/tools/twitch-link-toolkit">Twitch</Link>,{" "}
          <Link to="/tools/threads-link-toolkit">Threads</Link>,{" "}
          <Link to="/tools/likee-link-toolkit">Likee</Link>,{" "}
          <Link to="/tools/rumble-link-toolkit">Rumble</Link>. See all of them in the{" "}
          <Link to="/social-video-tools">Social Video Tools category</Link>.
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

export function XLinkToolkit() { return <Toolkit configKey="x" />; }
export function SnapchatLinkToolkit() { return <Toolkit configKey="snapchat" />; }
export function RedditLinkToolkit() { return <Toolkit configKey="reddit" />; }
export function LinkedinLinkToolkit() { return <Toolkit configKey="linkedin" />; }
export function VimeoLinkToolkit() { return <Toolkit configKey="vimeo" />; }
export function DailymotionLinkToolkit() { return <Toolkit configKey="dailymotion" />; }
export function TwitchLinkToolkit() { return <Toolkit configKey="twitch" />; }
export function ThreadsLinkToolkit() { return <Toolkit configKey="threads" />; }
export function LikeeLinkToolkit() { return <Toolkit configKey="likee" />; }
export function RumbleLinkToolkit() { return <Toolkit configKey="rumble" />; }
