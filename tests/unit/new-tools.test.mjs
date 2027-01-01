// Unit tests — pure logic for the QR code, WebP, meta tag, JSON and
// password tools. Run: `node --test tests/unit/new-tools.test.mjs`
// (repo root). Components are React UI and are not covered here.
import { test } from "node:test";
import assert from "node:assert/strict";

import { normalizeQrInput, qrFileName, QR_MAX_CHARS } from "../../frontend/src/tools/image/qrCode.js";
import { webpOutputName, formatBytes, qualityLabel } from "../../frontend/src/tools/image/webpConverter.js";
import { buildMetaTags, escapeAttr, metaWarnings } from "../../frontend/src/tools/seo/metaTagGenerator.js";
import { formatJson, minifyJson, jsonStats } from "../../frontend/src/tools/text/jsonFormatter.js";
import { generatePassword, poolFor, entropyBits, strengthLabel } from "../../frontend/src/tools/text/passwordGenerator.js";

// --- JSON formatter ---

test("formatJson pretty-prints with 2-space indent by default", () => {
  const result = formatJson('{"a":1,"b":[2,3]}');
  assert.equal(result.ok, true);
  assert.equal(result.output, '{\n  "a": 1,\n  "b": [\n    2,\n    3\n  ]\n}');
  assert.equal(result.error, "");
});

test("formatJson supports 4-space and tab indent", () => {
  assert.equal(formatJson('{"a":1}', 4).output, '{\n    "a": 1\n}');
  assert.equal(formatJson('{"a":1}', "tab").output, '{\n\t"a": 1\n}');
});

test("minifyJson removes whitespace", () => {
  const result = minifyJson('{\n  "a": 1,\n  "b": [ 2, 3 ]\n}');
  assert.equal(result.ok, true);
  assert.equal(result.output, '{"a":1,"b":[2,3]}');
});

test("invalid JSON reports 1-based line and column when position is known", () => {
  // Trailing comma: V8 reports a character position for this error.
  const result = formatJson('{\n  "a": 1,\n}');
  assert.equal(result.ok, false);
  assert.equal(result.output, "");
  assert.equal(result.line, 3);
  assert.equal(result.column, 1);
  assert.match(result.error, /line 3, column 1/);
});

test("invalid JSON without a position still gives a clear error", () => {
  const result = minifyJson("not json");
  assert.equal(result.ok, false);
  assert.match(result.error, /Invalid JSON/);
  // line/column may be null when the engine gives no position; either way
  // they must not be bogus numbers.
  assert.ok(result.line === null || result.line >= 1);
  assert.ok(result.column === null || result.column >= 1);
});

test("empty JSON input is an error, not a crash", () => {
  const result = formatJson("   ");
  assert.equal(result.ok, false);
  assert.match(result.error, /Paste some JSON/);
});

test("jsonStats counts keys recursively and measures depth and bytes", () => {
  const stats = jsonStats('{"a":{"b":1},"c":[{"d":2},3]}');
  assert.equal(stats.ok, true);
  assert.equal(stats.keys, 4); // a, b, c, d
  assert.equal(stats.depth, 3); // object > array > object
  assert.equal(stats.bytes, 29);
});

test("jsonStats handles top-level primitives and empty containers", () => {
  assert.deepEqual(
    (({ ok, keys, depth }) => ({ ok, keys, depth }))(jsonStats("42")),
    { ok: true, keys: 0, depth: 0 },
  );
  assert.equal(jsonStats("{}").depth, 1);
  assert.equal(jsonStats("[]").depth, 1);
  assert.equal(jsonStats('{"a":1}').depth, 1);
  // UTF-8 bytes, not characters: "é" is 2 bytes plus the quotes.
  assert.equal(jsonStats('"é"').bytes, 4);
});

test("jsonStats reports invalid JSON with ok=false", () => {
  const stats = jsonStats("{oops}");
  assert.equal(stats.ok, false);
  assert.ok(stats.error.length > 0);
});

// --- Password generator ---

// Deterministic random source for tests: cycles through a fixed sequence,
// always returning an in-range index.
function seededRandom(seed = 1) {
  let state = seed;
  return (maxExclusive) => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return state % maxExclusive;
  };
}

const ALL_CLASSES = { length: 16, lowercase: true, uppercase: true, numbers: true, symbols: true };

test("generatePassword returns the requested length", () => {
  assert.equal(generatePassword(ALL_CLASSES, seededRandom(7)).length, 16);
  assert.equal(generatePassword({ ...ALL_CLASSES, length: 8 }, seededRandom(7)).length, 8);
  assert.equal(generatePassword({ ...ALL_CLASSES, length: 64 }, seededRandom(7)).length, 64);
});

test("generatePassword includes at least one character from each selected class", () => {
  for (let seed = 1; seed <= 25; seed++) {
    const password = generatePassword({ ...ALL_CLASSES, length: 8 }, seededRandom(seed));
    assert.match(password, /[a-z]/, password);
    assert.match(password, /[A-Z]/, password);
    assert.match(password, /[0-9]/, password);
    assert.match(password, /[^a-zA-Z0-9]/, password);
  }
});

test("generatePassword with one class uses only that class", () => {
  const password = generatePassword({ length: 20, numbers: true }, seededRandom(3));
  assert.match(password, /^[0-9]{20}$/);
});

test("excludeAmbiguous removes 0, O, 1, l and I from pool and password", () => {
  const options = { ...ALL_CLASSES, length: 64, excludeAmbiguous: true };
  const pool = poolFor(options);
  for (const ch of "0O1lI|") assert.ok(!pool.includes(ch), `pool contains ${ch}`);
  for (let seed = 1; seed <= 10; seed++) {
    const password = generatePassword(options, seededRandom(seed));
    assert.ok(!/[0O1lI|]/.test(password), password);
  }
});

test("generatePassword is deterministic with an injected randomIndex", () => {
  const a = generatePassword(ALL_CLASSES, seededRandom(42));
  const b = generatePassword(ALL_CLASSES, seededRandom(42));
  assert.equal(a, b);
  // A constant-zero source still yields a full-length password with every
  // class present (guaranteed picks survive the shuffle).
  const zeros = generatePassword({ ...ALL_CLASSES, length: 8 }, () => 0);
  assert.equal(zeros.length, 8);
  assert.match(zeros, /[a-z]/);
  assert.match(zeros, /[A-Z]/);
  assert.match(zeros, /[0-9]/);
});

test("generatePassword rejects invalid length and no selected class", () => {
  assert.throws(() => generatePassword({ ...ALL_CLASSES, length: 3 }, seededRandom()), /between 4 and 128/);
  assert.throws(() => generatePassword({ ...ALL_CLASSES, length: 129 }, seededRandom()), /between 4 and 128/);
  assert.throws(() => generatePassword({ length: 16 }, seededRandom()), /at least one character type/);
});

test("entropyBits is length * log2(pool size) and strengthLabel bands it", () => {
  // Numbers only: pool of 10, so 10 chars ≈ 33.2 bits.
  const bits = entropyBits({ length: 10, numbers: true });
  assert.ok(Math.abs(bits - 10 * Math.log2(10)) < 1e-9);
  assert.equal(entropyBits({ length: 16 }), 0);
  assert.equal(strengthLabel(30), "Weak");
  assert.equal(strengthLabel(50), "Fair");
  assert.equal(strengthLabel(70), "Strong");
  assert.equal(strengthLabel(100), "Very strong");
  // All four classes at length 16 is a large pool: well over 80 bits.
  assert.ok(entropyBits(ALL_CLASSES) > 80);
});

// --- Meta tag generator ---

test("escapeAttr escapes &, <, > and double quotes", () => {
  assert.equal(escapeAttr('a & b <c> "d"'), "a &amp; b &lt;c&gt; &quot;d&quot;");
  assert.equal(escapeAttr("plain"), "plain");
});

test("buildMetaTags emits the full tag set for complete fields", () => {
  const out = buildMetaTags({
    title: "My Page",
    description: "A short description.",
    url: "https://example.com/page",
    image: "https://example.com/preview.jpg",
    siteName: "Example",
    author: "Jane Smith",
    type: "article",
    robots: "index, follow",
    twitterCard: "summary_large_image",
  });
  assert.ok(out.includes("<title>My Page</title>"));
  assert.ok(out.includes('<meta name="description" content="A short description.">'));
  assert.ok(out.includes('<link rel="canonical" href="https://example.com/page">'));
  assert.ok(out.includes('<meta name="robots" content="index, follow">'));
  assert.ok(out.includes('<meta name="author" content="Jane Smith">'));
  assert.ok(out.includes('<meta property="og:type" content="article">'));
  assert.ok(out.includes('<meta property="og:title" content="My Page">'));
  assert.ok(out.includes('<meta property="og:image" content="https://example.com/preview.jpg">'));
  assert.ok(out.includes('<meta property="og:site_name" content="Example">'));
  assert.ok(out.includes('<meta name="twitter:card" content="summary_large_image">'));
  assert.ok(out.includes('<meta name="twitter:image" content="https://example.com/preview.jpg">'));
});

test("buildMetaTags omits tags for empty fields", () => {
  const out = buildMetaTags({ title: "Only a title" });
  assert.equal(out, '<title>Only a title</title>\n<meta property="og:title" content="Only a title">\n<meta name="twitter:title" content="Only a title">');
  assert.equal(buildMetaTags({}), "");
  assert.ok(!buildMetaTags({ title: "T", url: "  " }).includes("canonical"));
});

test("buildMetaTags escapes attribute values and title text", () => {
  const out = buildMetaTags({ title: 'Fish & "Chips" <Menu>', description: 'Say "hi" & go' });
  assert.ok(out.includes("<title>Fish &amp; \"Chips\" &lt;Menu&gt;</title>"));
  assert.ok(out.includes('content="Say &quot;hi&quot; &amp; go"'));
  assert.ok(out.includes('content="Fish &amp; &quot;Chips&quot; &lt;Menu&gt;"'));
});

test("metaWarnings flags long title, off-range description, missing URL and image", () => {
  const warnings = metaWarnings({
    title: "T".repeat(61),
    description: "Too short.",
  });
  assert.equal(warnings.length, 4);
  assert.match(warnings[0], /Title is 61 characters/);
  assert.match(warnings[1], /Description is 10 characters/);
  assert.match(warnings[2], /No page URL/);
  assert.match(warnings[3], /No image URL/);
});

test("metaWarnings is quiet for fields inside the guidance ranges", () => {
  const warnings = metaWarnings({
    title: "A sensible page title",
    description: "D".repeat(155),
    url: "https://example.com/page",
    image: "https://example.com/preview.jpg",
  });
  assert.deepEqual(warnings, []);
});

// --- QR code helpers ---

test("normalizeQrInput trims and accepts normal text", () => {
  assert.deepEqual(normalizeQrInput("  https://example.com  "), {
    ok: true,
    value: "https://example.com",
    error: "",
  });
});

test("normalizeQrInput rejects empty and over-long input", () => {
  assert.equal(normalizeQrInput("").ok, false);
  assert.equal(normalizeQrInput("   ").ok, false);
  assert.match(normalizeQrInput("").error, /Enter some text/);
  const tooLong = normalizeQrInput("x".repeat(QR_MAX_CHARS + 1));
  assert.equal(tooLong.ok, false);
  assert.match(tooLong.error, /may not fit/);
  assert.equal(normalizeQrInput("x".repeat(QR_MAX_CHARS)).ok, true);
});

test("qrFileName makes a safe PNG name from the text", () => {
  assert.equal(qrFileName("https://example.com/menu"), "qr-code-example-com-menu.png");
  assert.equal(qrFileName("Hello World!"), "qr-code-hello-world.png");
  assert.equal(qrFileName(""), "qr-code.png");
  assert.equal(qrFileName("!!!"), "qr-code.png");
  assert.ok(qrFileName("a".repeat(200)).length <= "qr-code-".length + 40 + ".png".length);
});

// --- WebP helpers ---

test("webpOutputName swaps the extension for .webp", () => {
  assert.equal(webpOutputName("photo.JPG"), "photo.webp");
  assert.equal(webpOutputName("archive.tar.png"), "archive.tar.webp");
  assert.equal(webpOutputName("photo"), "photo.webp");
  assert.equal(webpOutputName(""), "image.webp");
  assert.equal(webpOutputName(".png"), "image.webp");
});

test("formatBytes formats B, KB and MB sizes", () => {
  assert.equal(formatBytes(0), "0 B");
  assert.equal(formatBytes(512), "512 B");
  assert.equal(formatBytes(1536), "1.5 KB");
  assert.equal(formatBytes(1024), "1 KB");
  assert.equal(formatBytes(20 * 1024 * 1024), "20 MB");
  assert.equal(formatBytes(-5), "0 B");
  assert.equal(formatBytes("nope"), "0 B");
});

test("qualityLabel describes the slider range in plain words", () => {
  assert.match(qualityLabel(10), /Low/);
  assert.match(qualityLabel(50), /Medium/);
  assert.match(qualityLabel(80), /High/);
  assert.match(qualityLabel(100), /Very high/);
});

// --- Video Link Toolkit (patch 119) ---
import { parseVideoLink, parseBatchLinks, countBatchInput, selectResults, buildTimestampLink, youtubeEmbedCode, linksToCsv, linksToTxt, MAX_BATCH_LINKS } from "../../frontend/src/tools/youtube/videoLinkToolkit.js";

test("parseVideoLink reads a YouTube watch link and strips tracking", () => {
  const r = parseVideoLink("https://www.youtube.com/watch?v=dQw4w9WgXcQ&si=abc123&utm_source=share");
  assert.equal(r.ok, true);
  assert.equal(r.platform, "youtube");
  assert.equal(r.id, "dQw4w9WgXcQ");
  assert.equal(r.cleanUrl, "https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  assert.equal(r.thumbnails.length, 3);
  assert.match(r.thumbnails[0].url, /maxresdefault\.jpg$/);
});

test("parseVideoLink reads Shorts, youtu.be, playlist and timestamp", () => {
  const shorts = parseVideoLink("https://www.youtube.com/shorts/dQw4w9WgXcQ?feature=share");
  assert.equal(shorts.kind, "Short");
  assert.equal(shorts.id, "dQw4w9WgXcQ");
  const short = parseVideoLink("https://youtu.be/dQw4w9WgXcQ?si=xyz&t=1m30s");
  assert.equal(short.id, "dQw4w9WgXcQ");
  assert.equal(short.startSeconds, 90);
  const pl = parseVideoLink("https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PLabc123_-XYZ");
  assert.equal(pl.playlistId, "PLabc123_-XYZ");
  assert.equal(pl.playlistUrl, "https://www.youtube.com/playlist?list=PLabc123_-XYZ");
  const only = parseVideoLink("https://www.youtube.com/playlist?list=PLabc123_-XYZ");
  assert.equal(only.kind, "Playlist");
  assert.equal(buildTimestampLink("https://www.youtube.com/watch?v=dQw4w9WgXcQ", 90),
    "https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90s");
  assert.match(youtubeEmbedCode("dQw4w9WgXcQ", true), /youtube-nocookie\.com\/embed\/dQw4w9WgXcQ/);
});

test("parseVideoLink reads TikTok, Instagram, Facebook, Pinterest, X, Vimeo", () => {
  const tt = parseVideoLink("https://www.tiktok.com/@creator/video/7300000000000000000?_r=1&_t=abc");
  assert.equal(tt.platform, "tiktok");
  assert.equal(tt.id, "7300000000000000000");
  assert.equal(tt.cleanUrl, "https://www.tiktok.com/@creator/video/7300000000000000000");
  const ig = parseVideoLink("https://www.instagram.com/reel/Cabc123XYZ_/?igsh=tracking");
  assert.equal(ig.platform, "instagram");
  assert.equal(ig.kind, "Reel");
  assert.equal(ig.cleanUrl, "https://www.instagram.com/reel/Cabc123XYZ_/");
  const fb = parseVideoLink("https://www.facebook.com/watch/?v=1234567890&fbclid=zzz");
  assert.equal(fb.platform, "facebook");
  assert.equal(fb.id, "1234567890");
  const fbr = parseVideoLink("https://www.facebook.com/reel/9876543210");
  assert.equal(fbr.kind, "Reel");
  const pin = parseVideoLink("https://www.pinterest.com/pin/123456789012345678/?utm_medium=share");
  assert.equal(pin.platform, "pinterest");
  assert.equal(pin.cleanUrl, "https://www.pinterest.com/pin/123456789012345678/");
  const x = parseVideoLink("https://twitter.com/user/status/1700000000000000000?s=20");
  assert.equal(x.cleanUrl, "https://x.com/user/status/1700000000000000000");
  const vm = parseVideoLink("https://vimeo.com/123456789");
  assert.equal(vm.platform, "vimeo");
  assert.match(vm.embedCode, /player\.vimeo\.com\/video\/123456789/);
});

test("parseVideoLink detects direct media files and rejects invalid input", () => {
  const f = parseVideoLink("https://example.com/media/my-video.mp4?utm_source=x");
  assert.equal(f.platform, "direct-file");
  assert.equal(f.fileName, "my-video.mp4");
  assert.equal(f.extension, "mp4");
  assert.equal(parseVideoLink("not a link at all").ok, false);
  assert.equal(parseVideoLink("").ok, false);
  assert.equal(parseVideoLink("https://www.youtube.com/feed/subscriptions").ok, false);
});

test("parseBatchLinks deduplicates and linksToCsv exports clean rows", () => {
  const results = parseBatchLinks(
    "https://youtu.be/dQw4w9WgXcQ?si=a\nhttps://www.youtube.com/watch?v=dQw4w9WgXcQ\nhttps://www.tiktok.com/@c/video/7300000000000000000"
  );
  assert.equal(results.length, 2);
  const csv = linksToCsv(results);
  assert.match(csv, /^platform,type,id,clean_url,playlist_url/);
  assert.match(csv, /YouTube,Video,dQw4w9WgXcQ/);
});

test("per-platform parsing: usernames, short links, country domains", () => {
  const tt = parseVideoLink("https://www.tiktok.com/@creator/video/7300000000000000000");
  assert.equal(tt.username, "@creator");
  const ig = parseVideoLink("https://www.instagram.com/some.user/reel/Cabc123XYZ_/");
  assert.equal(ig.username, "@some.user");
  assert.equal(ig.id, "Cabc123XYZ_");
  const fb = parseVideoLink("https://www.facebook.com/SomePage/videos/1234567890");
  assert.equal(fb.username, "SomePage");
  const pin = parseVideoLink("https://www.pinterest.co.uk/pin/123456789012345678/");
  assert.equal(pin.platform, "pinterest");
  assert.equal(pin.cleanUrl, "https://www.pinterest.com/pin/123456789012345678/");
  assert.equal(parseVideoLink("https://vm.tiktok.com/ZMabc123/").kind, "Short link");
  assert.equal(parseVideoLink("https://fb.watch/abc123/").kind, "Short link");
  assert.equal(parseVideoLink("https://pin.it/abc123").kind, "Short link");
});

test("batch mode handles over 500 links, dedupes, caps at 1000", () => {
  assert.equal(MAX_BATCH_LINKS, 1000);
  const lines = [];
  for (let i = 0; i < 600; i++) lines.push(`https://www.tiktok.com/@c/video/${7300000000000000000n + BigInt(i)}`);
  lines.push(lines[0], lines[1]);
  const results = parseBatchLinks(lines.join("\n"));
  assert.equal(results.length, 600);
  assert.equal(countBatchInput(lines.join("\n")), 602);
  const big = Array.from({ length: 1200 }, (_, i) => `https://youtu.be/${String(i).padStart(11, "0")}`).join("\n");
  assert.equal(parseBatchLinks(big).length, 1000);
});

test("selection modes filter bulk export rows", () => {
  const results = parseBatchLinks([
    "https://youtu.be/dQw4w9WgXcQ",
    "https://www.tiktok.com/@c/video/7300000000000000000",
    "https://www.instagram.com/reel/Cabc123XYZ_/",
  ].join("\n"));
  assert.equal(selectResults(results, "all", new Set()).length, 3);
  assert.equal(selectResults(results, "none", new Set([0, 1])).length, 0);
  const picked = selectResults(results, "selected", new Set([0, 2]));
  assert.equal(picked.length, 2);
  const csv = linksToCsv(picked);
  assert.match(csv, /YouTube/);
  assert.match(csv, /Instagram/);
  assert.doesNotMatch(csv, /TikTok/);
  assert.equal(linksToTxt(picked).split("\n").length, 2);
});

test("patch 121 platforms: X, Snapchat, Reddit, LinkedIn, Vimeo hash", () => {
  const x = parseVideoLink("https://twitter.com/user/status/1700000000000000000?s=20&t=abc");
  assert.equal(x.platform, "x"); assert.equal(x.username, "@user");
  assert.equal(x.cleanUrl, "https://x.com/user/status/1700000000000000000");
  const snap = parseVideoLink("https://www.snapchat.com/@creator/spotlight/abc123?utm_source=share");
  assert.equal(snap.platform, "snapchat"); assert.equal(snap.kind, "Spotlight"); assert.equal(snap.username, "@creator");
  assert.equal(parseVideoLink("https://t.snapchat.com/abc123").kind, "Short link");
  const rd = parseVideoLink("https://www.reddit.com/r/videos/comments/abc123/some-title/?utm_source=share");
  assert.equal(rd.platform, "reddit"); assert.equal(rd.id, "abc123"); assert.equal(rd.username, "r/videos");
  assert.equal(rd.cleanUrl, "https://www.reddit.com/r/videos/comments/abc123/");
  assert.equal(parseVideoLink("https://v.redd.it/xyz789").kind, "Video host link");
  const li = parseVideoLink("https://www.linkedin.com/posts/user_activity-1234567890-abcd?utm_source=share");
  assert.equal(li.platform, "linkedin"); assert.equal(li.id, "1234567890");
  assert.equal(li.cleanUrl, "https://www.linkedin.com/feed/update/urn:li:activity:1234567890/");
  assert.equal(parseVideoLink("https://lnkd.in/abc123").kind, "Short link");
  const vm = parseVideoLink("https://vimeo.com/123456789/hashabc");
  assert.equal(vm.cleanUrl, "https://vimeo.com/123456789/hashabc");
  assert.match(vm.embedCode, /player\.vimeo\.com\/video\/123456789\?h=hashabc/);
});

test("patch 121 platforms: Dailymotion, Twitch, Threads, Likee, Rumble", () => {
  const dm = parseVideoLink("https://www.dailymotion.com/video/x7abc12?playlist=x123");
  assert.equal(dm.platform, "dailymotion"); assert.equal(dm.id, "x7abc12");
  assert.equal(dm.cleanUrl, "https://www.dailymotion.com/video/x7abc12");
  assert.equal(parseVideoLink("https://dai.ly/x7abc12").id, "x7abc12");
  assert.equal(dm.embedCode, "");
  const vod = parseVideoLink("https://www.twitch.tv/videos/123456789?t=1h2m");
  assert.equal(vod.platform, "twitch"); assert.equal(vod.kind, "VOD"); assert.equal(vod.id, "123456789");
  assert.equal(parseVideoLink("https://clips.twitch.tv/SomeClipSlug").kind, "Clip");
  assert.equal(parseVideoLink("https://www.twitch.tv/somechannel").kind, "Channel");
  const th = parseVideoLink("https://www.threads.net/@creator/post/Cabc123XYZ_/?igsh=tracking");
  assert.equal(th.platform, "threads"); assert.equal(th.id, "Cabc123XYZ_"); assert.equal(th.username, "@creator");
  const lk = parseVideoLink("https://likee.video/@creator/video/123456?utm_source=share");
  assert.equal(lk.platform, "likee"); assert.equal(lk.id, "123456"); assert.equal(lk.username, "@creator");
  assert.equal(parseVideoLink("https://l.likee.video/abc123").kind, "Short link");
  const rb = parseVideoLink("https://rumble.com/vabc12-my-title.html?e9s=src");
  assert.equal(rb.platform, "rumble"); assert.equal(rb.id, "vabc12");
  assert.equal(rb.cleanUrl, "https://rumble.com/vabc12-my-title.html");
  assert.equal(rb.embedCode, "");
});

test("social video directory: 15 platforms, official domains, tool slugs exist", async () => {
  const { SOCIAL_VIDEO_PLATFORMS, SOCIAL_VIDEO_FILTERS, SOCIAL_VIDEO_FAQS } =
    await import("../../frontend/src/config/socialVideoDirectory.js");
  const { getTool, toolsByCategory } = await import("../../frontend/src/config/tools.js");
  assert.equal(SOCIAL_VIDEO_PLATFORMS.length, 15);
  assert.equal(SOCIAL_VIDEO_FAQS.length, 7);
  assert.equal(toolsByCategory("social-video-tools").length, 16);
  for (const p of SOCIAL_VIDEO_PLATFORMS) {
    assert.ok(getTool(p.toolSlug), p.slug);
    assert.match(p.officialUrl, /^https:\/\//, p.slug);
    assert.ok(p.ownSteps.length >= 3, p.slug);
    assert.ok(p.verified.includes("2027"), p.slug);
  }
  for (const f of SOCIAL_VIDEO_FILTERS) for (const slug of f.tools) assert.ok(getTool(slug), slug);
});
