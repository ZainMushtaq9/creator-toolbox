// Social Video Tools directory integrity (ethical own-content links).
// Run: node --test tests/unit/social-video-directory.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  SOCIAL_VIDEO_PLATFORMS,
  SOCIAL_VIDEO_FILTERS,
  SOCIAL_VIDEO_FAQS,
  OFFICIAL_DOMAINS,
} from "../../frontend/src/config/socialVideoDirectory.js";
import { TOOLS, CATEGORIES, getTool } from "../../frontend/src/config/tools.js";

// Patch 121: 15 platforms, each with its own link toolkit. Shorts,
// Reels, Stories and Watch are variants covered on the YouTube,
// Instagram and Facebook toolkit pages, not separate directory cards.
const EXPECTED = [
  "YouTube", "TikTok", "Facebook", "Instagram", "Pinterest", "X",
  "Snapchat", "Reddit", "LinkedIn", "Vimeo", "Dailymotion", "Twitch",
  "Threads", "Likee", "Rumble",
];

test("directory has exactly the 15 named platforms, unique slugs", () => {
  assert.deepEqual(SOCIAL_VIDEO_PLATFORMS.map((p) => p.name), EXPECTED);
  assert.equal(new Set(SOCIAL_VIDEO_PLATFORMS.map((p) => p.slug)).size, 15);
});

test("every card is complete and verified on an official domain", () => {
  for (const p of SOCIAL_VIDEO_PLATFORMS) {
    for (const field of ["description", "label", "officialOption", "exportOption", "formats", "restrictions", "officialUrl", "verified", "mark", "keywords"]) {
      assert.ok(p[field], `${p.slug} missing ${field}`);
    }
    assert.ok(p.ownSteps.length >= 2, `${p.slug} ownSteps`);
    assert.ok(p.permissionSteps.length >= 2, `${p.slug} permissionSteps`);
    assert.ok(p.verified.startsWith("2027-01-01"), p.slug);
    const url = new URL(p.officialUrl);
    assert.equal(url.protocol, "https:", p.slug);
    assert.ok(
      OFFICIAL_DOMAINS.some((d) => url.hostname === d || url.hostname.endsWith(`.${d}`)),
      `${p.slug} non-official domain ${url.hostname}`,
    );
    if (p.toolSlug) assert.ok(getTool(p.toolSlug), `${p.slug} toolSlug`);
  }
});

test("no third-party downloader domains or bypass wording", () => {
  const banned = ["yt-dlp", "y2mate", "savefrom", "snaptik", "ssstik", "snapinsta", "fdown", "getfvid", "9xbuddy", "keepvid", "clipconverter"];
  const text = JSON.stringify(SOCIAL_VIDEO_PLATFORMS).toLowerCase();
  for (const b of banned) assert.ok(!text.includes(b), `banned term ${b}`);
});

test("filters map to real tools only", () => {
  assert.equal(SOCIAL_VIDEO_FILTERS.length, 4); // all + short + long + export
  for (const f of SOCIAL_VIDEO_FILTERS) {
    for (const slug of f.tools || []) assert.ok(getTool(slug), `${f.slug} -> ${slug}`);
  }
  const empty = SOCIAL_VIDEO_FILTERS.filter((f) => f.slug !== "all" && !(f.tools || []).length);
  for (const f of empty) assert.ok(f.note, `${f.slug} empty filter needs honest note`);
});

test("social-video-tools category holds exactly the 16 link toolkits", () => {
  assert.ok(CATEGORIES.some((c) => c.slug === "social-video-tools" && c.path === "/social-video-tools"));
  const inCat = TOOLS.filter((t) => t.category === "social-video-tools").map((t) => t.slug).sort();
  assert.deepEqual(inCat, [
    "dailymotion-link-toolkit", "facebook-link-toolkit", "instagram-link-toolkit",
    "likee-link-toolkit", "linkedin-link-toolkit", "pinterest-link-toolkit",
    "reddit-link-toolkit", "rumble-link-toolkit", "snapchat-link-toolkit",
    "threads-link-toolkit", "tiktok-link-toolkit", "twitch-link-toolkit",
    "video-link-toolkit", "vimeo-link-toolkit", "x-link-toolkit",
    "youtube-link-toolkit",
  ]);
});

test("FAQs answer the downloader question honestly", () => {
  assert.ok(SOCIAL_VIDEO_FAQS.length >= 4);
  assert.match(SOCIAL_VIDEO_FAQS[0].a, /^No\./);
});
