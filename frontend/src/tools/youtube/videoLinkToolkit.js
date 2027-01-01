// Video Link Toolkit — pure URL parsing, 100% browser-local.
// This module NEVER fetches platform media and cannot download videos
// from YouTube, TikTok, Facebook, Pinterest, Instagram or any other
// platform. It only reads the structure of a link the user pastes:
// platform, ID, a clean share link with tracking parameters removed,
// YouTube thumbnail image addresses, embed code, playlist and
// timestamp links, and direct-file detection for the user's own files.

const TRACKING_PARAMS = new Set([
  "si", "feature", "fbclid", "gclid", "dclid", "msclkid", "igsh", "igshid",
  "_r", "_t", "ref", "ref_src", "ref_url", "s", "t", "share_id", "sender_device",
  "is_from_webapp", "web_id", "checksum", "previous_page", "mid",
]);

export const MAX_BATCH_LINKS = 1000;

function stripTracking(url) {
  const clean = new URL(url.toString());
  for (const key of [...clean.searchParams.keys()]) {
    if (TRACKING_PARAMS.has(key) || key.startsWith("utm_")) clean.searchParams.delete(key);
  }
  clean.hash = "";
  return clean;
}

function parseStartSeconds(url) {
  const raw = url.searchParams.get("t") || url.searchParams.get("start") || "";
  if (!raw) return null;
  if (/^\d+$/.test(raw)) return Number(raw);
  const m = raw.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
  if (!m || (!m[1] && !m[2] && !m[3])) return null;
  return Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0);
}

export function youtubeThumbnails(id) {
  return [
    { label: "Max resolution (1280 × 720, may not exist for older videos)", url: `https://img.youtube.com/vi/${id}/maxresdefault.jpg` },
    { label: "High quality (480 × 360)", url: `https://img.youtube.com/vi/${id}/hqdefault.jpg` },
    { label: "Medium quality (320 × 180)", url: `https://img.youtube.com/vi/${id}/mqdefault.jpg` },
  ];
}

export function youtubeEmbedCode(id, responsive = true) {
  const iframe = `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube video player" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  if (!responsive) return iframe.replace("<iframe ", '<iframe width="560" height="315" ');
  return `<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden">\n  ${iframe.replace("<iframe ", '<iframe style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" ')}\n</div>`;
}

export function buildTimestampLink(cleanUrl, seconds) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  const url = new URL(cleanUrl);
  url.searchParams.set("t", `${total}s`);
  return url.toString();
}

const DIRECT_FILE_EXTENSIONS = ["mp4", "webm", "mov", "mp3"];

function result(fields) {
  return {
    ok: true, error: "", platform: "", platformLabel: "", kind: "",
    id: null, cleanUrl: "", playlistId: null, playlistUrl: "",
    startSeconds: null, thumbnails: [], embedCode: "", embedNote: "",
    fileName: "", extension: "", username: "", note: "", ...fields,
  };
}

export function parseVideoLink(input) {
  const raw = String(input || "").trim();
  if (!raw) return { ok: false, error: "Paste a video link first." };
  let url;
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return { ok: false, error: "That does not look like a valid link. Paste the full address, starting with https://." };
  }
  if (!url.hostname.includes(".")) {
    return { ok: false, error: "That does not look like a valid link. Paste the full address, starting with https://." };
  }
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const segments = path.split("/").filter(Boolean);

  // Direct media file (the user's own file hosted somewhere).
  const extMatch = path.match(new RegExp(`\\.(${DIRECT_FILE_EXTENSIONS.join("|")})$`, "i"));
  if (extMatch) {
    const fileName = decodeURIComponent(segments[segments.length - 1] || "file");
    return result({
      platform: "direct-file", platformLabel: "Direct file link", kind: "Media file",
      cleanUrl: stripTracking(url).toString(), fileName,
      extension: extMatch[1].toLowerCase(),
      note: "Only download files you own or have permission to use.",
    });
  }

  // YouTube
  if (["youtube.com", "m.youtube.com", "music.youtube.com", "youtube-nocookie.com", "youtu.be"].includes(host)) {
    const playlistId = url.searchParams.get("list");
    const startSeconds = parseStartSeconds(url);
    let id = null;
    let kind = "Video";
    if (host === "youtu.be") id = segments[0] || null;
    else if (path === "/watch") id = url.searchParams.get("v");
    else if (["shorts", "live", "embed", "v"].includes(segments[0])) {
      id = segments[1] || null;
      kind = segments[0] === "shorts" ? "Short" : segments[0] === "live" ? "Live stream" : "Video";
    }
    if (id && !/^[A-Za-z0-9_-]{11}$/.test(id)) id = null;
    if (!id && playlistId) {
      return result({
        platform: "youtube", platformLabel: "YouTube", kind: "Playlist",
        id: playlistId, cleanUrl: `https://www.youtube.com/playlist?list=${playlistId}`,
        playlistId, playlistUrl: `https://www.youtube.com/playlist?list=${playlistId}`,
        embedNote: "Use Share → Embed on the playlist page on YouTube for official embed code.",
      });
    }
    if (!id) return { ok: false, error: "This YouTube link does not contain a video ID this tool can read. Paste a watch, Shorts, live or youtu.be link." };
    return result({
      platform: "youtube", platformLabel: "YouTube", kind, id,
      cleanUrl: `https://www.youtube.com/watch?v=${id}`,
      playlistId: playlistId || null,
      playlistUrl: playlistId ? `https://www.youtube.com/playlist?list=${playlistId}` : "",
      startSeconds,
      thumbnails: youtubeThumbnails(id),
      embedCode: youtubeEmbedCode(id, true),
    });
  }

  // TikTok
  if (["tiktok.com", "m.tiktok.com", "vm.tiktok.com", "vt.tiktok.com"].includes(host)) {
    const videoMatch = path.match(/^\/@([^/]+)\/(video|photo)\/(\d+)/);
    if (videoMatch) {
      return result({
        platform: "tiktok", platformLabel: "TikTok",
        kind: videoMatch[2] === "photo" ? "Photo post" : "Video",
        id: videoMatch[3], username: `@${videoMatch[1]}`,
        cleanUrl: `https://www.tiktok.com/@${videoMatch[1]}/${videoMatch[2]}/${videoMatch[3]}`,
        embedNote: "Use Share → Embed on TikTok for the official embed code.",
      });
    }
    if (host === "vm.tiktok.com" || host === "vt.tiktok.com") {
      return result({
        platform: "tiktok", platformLabel: "TikTok", kind: "Short link",
        cleanUrl: `https://${host}${path}`,
        embedNote: "Short links hide the video ID until TikTok resolves them. Open the link, then paste the full @user/video address for the ID.",
        note: "This tool does not follow short links, so the video ID cannot be read from a vm/vt link.",
      });
    }
    return { ok: false, error: "This TikTok link does not contain a video ID this tool can read. Paste a full @user/video link." };
  }

  // Instagram
  if (["instagram.com", "m.instagram.com"].includes(host)) {
    const m = path.match(/^(?:\/([^/]+))?\/(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/);
    if (m) {
      const kind = m[2] === "p" ? "Post" : "Reel";
      return result({
        platform: "instagram", platformLabel: "Instagram", kind, id: m[3],
        username: m[1] && !["reel","reels","p","tv","explore","accounts"].includes(m[1]) ? `@${m[1]}` : "",
        cleanUrl: `https://www.instagram.com/${m[2] === "p" ? "p" : "reel"}/${m[3]}/`,
        embedNote: "Use the post's ••• menu → Embed on Instagram for the official embed code.",
      });
    }
    return { ok: false, error: "This Instagram link does not contain a post or Reel code this tool can read." };
  }

  // Facebook
  if (["facebook.com", "m.facebook.com", "web.facebook.com", "fb.watch"].includes(host)) {
    if (host === "fb.watch") {
      return result({
        platform: "facebook", platformLabel: "Facebook", kind: "Short link",
        id: segments[0] || null, cleanUrl: `https://fb.watch/${segments[0] || ""}/`,
        embedNote: "Use Share → Embed on Facebook for the official embed code.",
        note: "Short links hide the video ID until Facebook resolves them; this tool does not follow them.",
      });
    }
    const watchId = url.searchParams.get("v");
    const pathMatch = path.match(/\/(reel|videos)\/(\d+)/) || path.match(/^\/share\/(v|r)\/([A-Za-z0-9]+)/);
    const pageMatch = path.match(/^\/([^/]+)\/videos\/(\d+)/);
    if (path === "/watch" && watchId) {
      return result({
        platform: "facebook", platformLabel: "Facebook", kind: "Video", id: watchId,
        cleanUrl: `https://www.facebook.com/watch/?v=${watchId}`,
        embedNote: "Use Share → Embed on Facebook for the official embed code.",
      });
    }
    if (pathMatch) {
      const isShare = path.startsWith("/share/");
      return result({
        platform: "facebook", platformLabel: "Facebook",
        kind: pathMatch[1] === "reel" || pathMatch[1] === "r" ? "Reel" : "Video",
        id: pathMatch[2],
        username: pageMatch && !["watch","reel","share"].includes(pageMatch[1]) ? pageMatch[1] : "",
        cleanUrl: isShare
          ? `https://www.facebook.com/share/${pathMatch[1]}/${pathMatch[2]}/`
          : `https://www.facebook.com/${pathMatch[1]}/${pathMatch[2]}/`,
        embedNote: "Use Share → Embed on Facebook for the official embed code.",
      });
    }
    return { ok: false, error: "This Facebook link does not contain a video ID this tool can read. Paste a watch, reel or share link." };
  }

  // Pinterest
  if (/^(?:[a-z]+\.)?pinterest\.[a-z.]+$/.test(host) || host === "pin.it") {
    const pinMatch = path.match(/^\/pin\/(\d+)/);
    if (pinMatch) {
      return result({
        platform: "pinterest", platformLabel: "Pinterest", kind: "Pin", id: pinMatch[1],
        cleanUrl: `https://www.pinterest.com/pin/${pinMatch[1]}/`,
        embedNote: "Use the Pin's share menu on Pinterest for the official embed options.",
      });
    }
    if (host === "pin.it" && segments[0]) {
      return result({
        platform: "pinterest", platformLabel: "Pinterest", kind: "Short link", id: segments[0],
        cleanUrl: `https://pin.it/${segments[0]}`,
        note: "Short links hide the Pin ID until Pinterest resolves them; this tool does not follow them.",
      });
    }
    return { ok: false, error: "This Pinterest link does not contain a Pin ID this tool can read." };
  }

  // X / Twitter
  if (["x.com", "twitter.com", "mobile.twitter.com"].includes(host)) {
    const m = path.match(/^\/([^/]+)\/status\/(\d+)/);
    if (m) {
      return result({
        platform: "x", platformLabel: "X (Twitter)", kind: "Post", id: m[2],
        cleanUrl: `https://x.com/${m[1]}/status/${m[2]}`,
        embedNote: "Use the post's share menu → Embed post on X for the official embed code.",
      });
    }
    return { ok: false, error: "This X link does not contain a post ID this tool can read." };
  }

  // Vimeo
  if (["vimeo.com", "player.vimeo.com"].includes(host)) {
    const m = path.match(/^\/(?:video\/)?(\d+)/);
    if (m) {
      return result({
        platform: "vimeo", platformLabel: "Vimeo", kind: "Video", id: m[1],
        cleanUrl: `https://vimeo.com/${m[1]}`,
        embedCode: `<iframe src="https://player.vimeo.com/video/${m[1]}" width="640" height="360" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Vimeo video player"></iframe>`,
      });
    }
    return { ok: false, error: "This Vimeo link does not contain a video ID this tool can read." };
  }

  // Anything else: a plain web link, tracking parameters removed.
  return result({
    platform: "web", platformLabel: "Web link", kind: "Link",
    cleanUrl: stripTracking(url).toString(),
    note: "This is not a recognised video platform link, so only the clean link (tracking parameters removed) is shown.",
  });
}

export function parseBatchLinks(text) {
  const lines = String(text || "")
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, MAX_BATCH_LINKS);
  const seen = new Set();
  const results = [];
  for (const line of lines) {
    const parsed = parseVideoLink(line);
    const key = parsed.ok ? parsed.cleanUrl : `error:${line}`;
    if (seen.has(key)) continue;
    seen.add(key);
    results.push({ input: line, ...parsed });
  }
  return results;
}

function csvCell(value) {
  const s = String(value ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function linksToCsv(results) {
  const rows = [["platform", "type", "id", "clean_url", "playlist_url"]];
  for (const r of results) {
    if (!r.ok) continue;
    rows.push([r.platformLabel, r.kind, r.id || "", r.cleanUrl, r.playlistUrl || ""]);
  }
  return rows.map((row) => row.map(csvCell).join(",")).join("\n");
}

export function linksToTxt(results) {
  return results.filter((r) => r.ok).map((r) => r.cleanUrl).join("\n");
}

export function countBatchInput(text) {
  return String(text || "").split(/[\s,]+/).map((x) => x.trim()).filter(Boolean).length;
}

// Selection modes for bulk actions: "all" | "selected" | "none".
// selected is a Set (or array) of row indexes. Bulk actions then work
// one by one on the returned rows — no zip/archive is ever created.
export function selectResults(results, mode, selected) {
  if (mode === "none") return [];
  if (mode === "selected") {
    const set = selected instanceof Set ? selected : new Set(selected || []);
    return results.filter((r, i) => set.has(i));
  }
  return [...results];
}
