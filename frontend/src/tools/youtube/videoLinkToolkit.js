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
        platform: "x", platformLabel: "X (Twitter)", kind: "Post", id: m[2], username: "@" + m[1],
        cleanUrl: `https://x.com/${m[1]}/status/${m[2]}`,
        embedNote: "Use the post's share menu → Embed post on X for the official embed code.",
      });
    }
    return { ok: false, error: "This X link does not contain a post ID this tool can read." };
  }

  // Vimeo
  if (["vimeo.com", "player.vimeo.com"].includes(host)) {
    const m = path.match(/^\/(?:video\/)?(\d+)(?:\/([A-Za-z0-9]+))?/);
    if (m) {
      const hash = m[2] || url.searchParams.get("h") || "";
      return result({
        platform: "vimeo", platformLabel: "Vimeo", kind: "Video", id: m[1],
        cleanUrl: `https://vimeo.com/${m[1]}${hash ? `/${hash}` : ""}`,
        embedCode: `<iframe src="https://player.vimeo.com/video/${m[1]}${hash ? `?h=${hash}` : ""}" width="640" height="360" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Vimeo video player"></iframe>`,
        note: hash ? "This link carries a privacy hash for an unlisted video; the clean link and embed keep it, so share them only with people who may watch." : "",
      });
    }
    return { ok: false, error: "This Vimeo link does not contain a video ID this tool can read." };
  }

  // Snapchat
  if (["snapchat.com", "t.snapchat.com"].includes(host)) {
    const spot = path.match(/^\/@([^/]+)\/spotlight\/([A-Za-z0-9_-]+)/) || path.match(/^\/spotlight\/([A-Za-z0-9_-]+)/);
    if (spot) {
      const user = spot.length === 3 ? spot[1] : "";
      const id = spot.length === 3 ? spot[2] : spot[1];
      return result({
        platform: "snapchat", platformLabel: "Snapchat", kind: "Spotlight", id,
        username: user ? `@${user}` : "",
        cleanUrl: user ? `https://www.snapchat.com/@${user}/spotlight/${id}` : `https://www.snapchat.com/spotlight/${id}`,
        embedNote: "Snapchat does not offer a general public embed for Spotlight posts; share the clean link instead.",
      });
    }
    const prof = path.match(/^\/(?:add\/|@)([^/]+)/);
    if (prof && host === "snapchat.com") {
      return result({
        platform: "snapchat", platformLabel: "Snapchat", kind: "Profile", id: prof[1],
        username: `@${prof[1]}`, cleanUrl: `https://www.snapchat.com/add/${prof[1]}`,
        note: "This is a profile link, not a single Snap or Spotlight post, so no post ID can be read from it.",
      });
    }
    if (host === "t.snapchat.com" && segments[0]) {
      return result({
        platform: "snapchat", platformLabel: "Snapchat", kind: "Short link", id: segments[0],
        cleanUrl: `https://t.snapchat.com/${segments[0]}`,
        note: "Short links hide the post until Snapchat resolves them; this tool does not follow them. Open the link, then paste the full address.",
      });
    }
    return { ok: false, error: "This Snapchat link does not contain a Spotlight or profile ID this tool can read." };
  }

  // Reddit
  if (["reddit.com", "old.reddit.com", "redd.it", "v.redd.it"].includes(host)) {
    if (host === "redd.it" && segments[0]) {
      return result({
        platform: "reddit", platformLabel: "Reddit", kind: "Post (short link)", id: segments[0],
        cleanUrl: `https://redd.it/${segments[0]}`,
        embedNote: "Use the post share menu on Reddit for official embed options.",
      });
    }
    if (host === "v.redd.it" && segments[0]) {
      return result({
        platform: "reddit", platformLabel: "Reddit", kind: "Video host link", id: segments[0],
        cleanUrl: `https://v.redd.it/${segments[0]}`,
        note: "v.redd.it is Reddit's video host address; it does not carry the subreddit or post title. Paste the reddit.com post link for those.",
      });
    }
    const m = path.match(/^\/r\/([^/]+)\/comments\/([A-Za-z0-9]+)/);
    if (m) {
      return result({
        platform: "reddit", platformLabel: "Reddit", kind: "Post", id: m[2],
        username: `r/${m[1]}`,
        cleanUrl: `https://www.reddit.com/r/${m[1]}/comments/${m[2]}/`,
        embedNote: "Use the post share menu on Reddit for official embed options.",
      });
    }
    return { ok: false, error: "This Reddit link does not contain a post ID this tool can read. Paste a /r/<subreddit>/comments/ link." };
  }

  // LinkedIn
  if (["linkedin.com", "lnkd.in"].includes(host)) {
    if (host === "lnkd.in" && segments[0]) {
      return result({
        platform: "linkedin", platformLabel: "LinkedIn", kind: "Short link", id: segments[0],
        cleanUrl: `https://lnkd.in/${segments[0]}`,
        note: "Short links hide the post until LinkedIn resolves them; this tool does not follow them. Open the link, then paste the full address.",
      });
    }
    const act = path.match(/activity[-:](\d+)/) || path.match(/ugcPost[-:](\d+)/) || path.match(/share[-:](\d+)/);
    if (act) {
      return result({
        platform: "linkedin", platformLabel: "LinkedIn", kind: "Post", id: act[1],
        cleanUrl: `https://www.linkedin.com/feed/update/urn:li:activity:${act[1]}/`,
        embedNote: "Use the post menu on LinkedIn (Embed this post, where offered) for the official embed code.",
      });
    }
    return { ok: false, error: "This LinkedIn link does not contain a post activity ID this tool can read. Paste a /posts/ or /feed/update/ link." };
  }

  // Dailymotion
  if (["dailymotion.com", "dai.ly"].includes(host)) {
    const m = path.match(/^\/(?:video|embed\/video)\/([A-Za-z0-9]+)/) || (host === "dai.ly" ? path.match(/^\/([A-Za-z0-9]+)/) : null);
    if (m) {
      return result({
        platform: "dailymotion", platformLabel: "Dailymotion", kind: "Video", id: m[1],
        cleanUrl: `https://www.dailymotion.com/video/${m[1]}`,
        embedNote: "Use the Share options on Dailymotion for the official embed code; this tool does not invent one.",
      });
    }
    return { ok: false, error: "This Dailymotion link does not contain a video ID this tool can read. Paste a /video/ or dai.ly link." };
  }

  // Twitch
  if (["twitch.tv", "clips.twitch.tv"].includes(host)) {
    if (host === "clips.twitch.tv" && segments[0]) {
      return result({
        platform: "twitch", platformLabel: "Twitch", kind: "Clip", id: segments[0],
        cleanUrl: `https://clips.twitch.tv/${segments[0]}`,
        embedNote: "Twitch embeds need your own site domain as the parent parameter, so use the clip share options on Twitch for official embed code.",
      });
    }
    const vod = path.match(/^\/videos\/(\d+)/);
    if (vod) {
      return result({
        platform: "twitch", platformLabel: "Twitch", kind: "VOD", id: vod[1],
        cleanUrl: `https://www.twitch.tv/videos/${vod[1]}`,
        embedNote: "Twitch embeds need your own site domain as the parent parameter, so use the share options on Twitch for official embed code.",
      });
    }
    const clip = path.match(/^\/([^/]+)\/clip\/([A-Za-z0-9_-]+)/);
    if (clip) {
      return result({
        platform: "twitch", platformLabel: "Twitch", kind: "Clip", id: clip[2],
        username: clip[1], cleanUrl: `https://www.twitch.tv/${clip[1]}/clip/${clip[2]}`,
        embedNote: "Twitch embeds need your own site domain as the parent parameter, so use the clip share options on Twitch for official embed code.",
      });
    }
    if (segments.length === 1 && !["directory", "settings", "subscriptions", "wallet", "drops"].includes(segments[0])) {
      return result({
        platform: "twitch", platformLabel: "Twitch", kind: "Channel", id: segments[0],
        username: segments[0], cleanUrl: `https://www.twitch.tv/${segments[0]}`,
        note: "This is a channel link, not a single VOD or clip, so no video ID can be read from it.",
      });
    }
    return { ok: false, error: "This Twitch link does not contain a VOD, clip or channel this tool can read." };
  }

  // Threads
  if (["threads.net", "threads.com"].includes(host)) {
    const m = path.match(/^\/@([^/]+)\/post\/([A-Za-z0-9_-]+)/);
    if (m) {
      return result({
        platform: "threads", platformLabel: "Threads", kind: "Post", id: m[2],
        username: `@${m[1]}`, cleanUrl: `https://www.threads.net/@${m[1]}/post/${m[2]}`,
        embedNote: "Use the post share menu on Threads for official sharing options; this tool does not invent embed code.",
      });
    }
    const prof = path.match(/^\/@([^/]+)/);
    if (prof) {
      return result({
        platform: "threads", platformLabel: "Threads", kind: "Profile", id: prof[1],
        username: `@${prof[1]}`, cleanUrl: `https://www.threads.net/@${prof[1]}`,
        note: "This is a profile link, not a single post, so no post code can be read from it.",
      });
    }
    return { ok: false, error: "This Threads link does not contain a post code this tool can read. Paste an @user/post link." };
  }

  // Likee
  if (["likee.video", "l.likee.video", "likee.com"].includes(host)) {
    const m = path.match(/^\/@([^/]+)\/video\/([A-Za-z0-9_-]+)/) || path.match(/^\/video\/([A-Za-z0-9_-]+)/);
    if (m) {
      const user = m.length === 3 ? m[1] : "";
      const id = m.length === 3 ? m[2] : m[1];
      return result({
        platform: "likee", platformLabel: "Likee", kind: "Video", id,
        username: user ? `@${user}` : "",
        cleanUrl: user ? `https://likee.video/@${user}/video/${id}` : `https://likee.video/video/${id}`,
        embedNote: "Use the share options on Likee for official sharing; this tool does not invent embed code.",
      });
    }
    if (host === "l.likee.video" && segments[0]) {
      return result({
        platform: "likee", platformLabel: "Likee", kind: "Short link", id: segments[0],
        cleanUrl: `https://l.likee.video/${segments[0]}`,
        note: "Short links hide the video until Likee resolves them; this tool does not follow them. Open the link, then paste the full address.",
      });
    }
    return { ok: false, error: "This Likee link does not contain a video ID this tool can read. Paste a full @user/video link." };
  }

  // Rumble
  if (["rumble.com"].includes(host)) {
    const m = path.match(/^\/(v[A-Za-z0-9]+)(-[^/]*)?\.html/) || path.match(/^\/embed\/(v[A-Za-z0-9]+)/) || path.match(/^\/(v[A-Za-z0-9]+)\/?$/);
    if (m) {
      return result({
        platform: "rumble", platformLabel: "Rumble", kind: "Video", id: m[1],
        cleanUrl: `https://rumble.com/${m[1]}${m[2] && m[2].startsWith("-") ? m[2] : ""}.html`,
        embedNote: "Use the share or embed options on Rumble for the official embed code; this tool does not invent one.",
      });
    }
    return { ok: false, error: "This Rumble link does not contain a video code this tool can read. Paste a rumble.com/v... link." };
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
