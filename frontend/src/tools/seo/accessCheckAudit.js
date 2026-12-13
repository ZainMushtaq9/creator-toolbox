// AccessCheck audit engine — client-side port of the Python prototype
// (~/workspace/entrepreneur-cycle-3/build/audit.py).
//
// Same 14 checks, same thresholds, same points, same plain-English fixes.
// Unlike SiteCheck, every AccessCheck check reads the pasted HTML, so the
// browser score is the full 100 points — there is no live-fetch check to
// leave out. HTTPS, page status and load time are NOT part of AccessCheck
// (they measure a server fetch, not accessibility), so they are not listed
// here at all and are never invented.
//
// Honest limits, carried over from the Python prototype and stated on the
// tool page: this is an audit aid, not legal advice and not proof of WCAG
// compliance. Colour contrast is measured only from colour pairs in inline
// styles and <style> blocks; external CSS is not checked. Alt text is
// checked for presence, not accuracy. Keyboard use, screen-reader
// announcements, focus visibility and reading order cannot be checked
// from HTML alone and need a person.
//
// No network access, no sign-up, no upload: the HTML a user pastes never
// leaves their browser. Pure functions, no DOM dependency, so the same
// code can be tested in Node.

const GENERIC_LINK_TEXT = new Set(["click here", "here", "read more", "more", "link", "click"]);

function getAttr(tag, name) {
  const m = new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"|\\b${name}\\s*=\\s*'([^']*)'|\\b${name}\\s*=\\s*([^\\s>]+)`, "i").exec(tag);
  if (!m) return null;
  return m[1] ?? m[2] ?? m[3] ?? "";
}

function decodeEntities(s) {
  return String(s)
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, " ");
}

function hexToRgb(value) {
  let v = String(value).trim().replace(/^#/, "");
  if (v.length === 3) v = [...v].map((c) => c + c).join("");
  if (v.length !== 6 || !/^[0-9a-fA-F]{6}$/.test(v)) return null;
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
}

function luminance(rgb) {
  const channel = (c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const [r, g, b] = rgb.map(channel);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg, bg) {
  const l1 = luminance(fg);
  const l2 = luminance(bg);
  const light = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (light + 0.05) / (dark + 0.05);
}

function colourPair(style) {
  const fg = /(?<![a-z-])color\s*:\s*(#[0-9a-fA-F]{3,6})/.exec(style);
  const bg = /background(?:-color)?\s*:\s*(#[0-9a-fA-F]{3,6})/.exec(style);
  if (fg && bg) return [fg[1], bg[1]];
  return null;
}

export function parseHtml(html) {
  const text = String(html || "");
  const p = {
    title: "",
    htmlLang: "",
    viewport: "",
    images: [], // alt values (null if the attribute is missing)
    inputs: [], // { id, ariaLabel, ariaLabelledby }
    labelsFor: new Set(),
    buttons: [], // { text, ariaLabel }
    links: [], // { text, href }
    headings: [], // levels in document order, e.g. [1, 2, 2, 3]
    ids: [],
    tabindexPositive: 0,
    media: [], // { tag, hasTrack }
    landmarks: new Set(),
    styleText: "",
    inlineColours: [], // [fgHex, bgHex]
  };

  let inTitle = false;
  let inStyle = false;
  let inScript = false;
  let current = null; // { kind: "button"|"a", item }
  let inMedia = null;

  // Tokenise tags; the text between two tags is handled like
  // HTMLParser.handle_data in the Python prototype.
  const tagRe = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
  let lastIndex = 0;
  let m;
  const handleData = (data) => {
    if (inScript) return;
    if (inStyle) {
      p.styleText += data;
      return;
    }
    if (inTitle) p.title += data.trim();
    else if (current) current.item.text += data;
  };

  while ((m = tagRe.exec(text)) !== null) {
    handleData(text.slice(lastIndex, m.index));
    lastIndex = tagRe.lastIndex;
    const isEnd = m[1] === "/";
    const tag = m[2].toLowerCase();
    const attrs = m[0];

    if (isEnd) {
      if (tag === "style") inStyle = false;
      else if (tag === "script") inScript = false;
      else if (tag === "title") inTitle = false;
      else if (tag === "button" || tag === "a") current = null;
      else if (tag === "video" || tag === "audio") inMedia = null;
      continue;
    }

    if (tag === "style") { inStyle = true; continue; }
    if (tag === "script") { inScript = true; continue; }

    if (tag === "html") p.htmlLang = getAttr(attrs, "lang") || "";
    else if (tag === "title") inTitle = true;
    else if (tag === "meta" && (getAttr(attrs, "name") || "").toLowerCase() === "viewport") {
      p.viewport = getAttr(attrs, "content") || "";
    } else if (tag === "img") {
      p.images.push(getAttr(attrs, "alt"));
    } else if (tag === "input") {
      if ((getAttr(attrs, "type") || "text").toLowerCase() !== "hidden") {
        p.inputs.push({
          id: getAttr(attrs, "id") || "",
          ariaLabel: getAttr(attrs, "aria-label") || "",
          ariaLabelledby: getAttr(attrs, "aria-labelledby") || "",
        });
      }
    } else if (tag === "label") {
      const forAttr = getAttr(attrs, "for");
      if (forAttr) p.labelsFor.add(forAttr);
    } else if (tag === "button") {
      const item = { text: "", ariaLabel: getAttr(attrs, "aria-label") || "" };
      p.buttons.push(item);
      current = { kind: "button", item };
    } else if (tag === "a") {
      const item = { text: "", href: getAttr(attrs, "href") || "" };
      p.links.push(item);
      current = { kind: "a", item };
    } else if (/^h[1-6]$/.test(tag)) {
      p.headings.push(Number(tag[1]));
    } else if (tag === "header" || tag === "nav" || tag === "main" || tag === "footer") {
      p.landmarks.add(tag);
    } else if (tag === "video" || tag === "audio") {
      const item = { tag, hasTrack: false };
      p.media.push(item);
      inMedia = item;
    } else if (tag === "track" && inMedia) {
      if (["captions", "subtitles"].includes((getAttr(attrs, "kind") || "").toLowerCase())) {
        inMedia.hasTrack = true;
      }
    }

    const id = getAttr(attrs, "id");
    if (id) p.ids.push(id);
    const tab = Number.parseInt(getAttr(attrs, "tabindex") || "0", 10);
    if (!Number.isNaN(tab) && tab > 0) p.tabindexPositive += 1;
    const style = getAttr(attrs, "style");
    if (style) {
      const pair = colourPair(style);
      if (pair) p.inlineColours.push(pair);
    }
  }
  handleData(text.slice(lastIndex));

  // Colour pairs from <style> blocks too (same rule block only),
  // exactly as in the Python prototype.
  for (const block of p.styleText.matchAll(/\{([^}]*)\}/g)) {
    const pair = colourPair(block[1]);
    if (pair) p.inlineColours.push(pair);
  }

  p.buttons.forEach((b) => { b.text = decodeEntities(b.text); });
  p.links.forEach((l) => { l.text = decodeEntities(l.text); });
  return p;
}

function check(name, status, detail, fix, points, max) {
  return { name, status, detail, fix, points, max };
}

export function auditHtml(html, url = "") {
  if (!String(html || "").trim()) {
    throw new Error("Paste the page HTML first. Use View Source in your browser, select all, copy, and paste it here.");
  }
  const p = parseHtml(html);
  const checks = [];
  let score = 0;
  const add = (c) => {
    checks.push(c);
    score += c.points;
  };

  // 1. Page language — 7
  if (p.htmlLang) {
    add(check("Page language", "pass", `lang='${p.htmlLang}'.`, "Nothing to do.", 7, 7));
  } else {
    add(check("Page language", "fail", "No lang attribute on <html>.",
      "Write <html lang='en'> (or the page language). Screen readers use it to pronounce words correctly.", 0, 7));
  }

  // 2. Page title — 7
  if (p.title.trim()) {
    add(check("Page title", "pass", `Title: '${p.title.slice(0, 80)}'.`, "Nothing to do.", 7, 7));
  } else {
    add(check("Page title", "fail", "No page title.",
      "Add a <title> that describes the page. It is the first thing a screen reader announces.", 0, 7));
  }

  // 3. Images alt text — 10
  if (!p.images.length) {
    add(check("Images alt text", "pass", "No images on the page.", "Nothing to do.", 10, 10));
  } else {
    const missing = p.images.filter((alt) => alt === null).length;
    const empty = p.images.filter((alt) => alt === "").length;
    const total = p.images.length;
    if (missing === 0) {
      add(check("Images alt text", "pass",
        `${total} images, all have alt text (${empty} use empty alt, which is correct for decorative images).`,
        "Check that each alt text actually describes the image — this tool checks presence, not accuracy.", 10, 10));
    } else {
      const pct = Math.round((100 * (total - missing)) / total);
      const st = pct > 50 ? "warn" : "fail";
      add(check("Images alt text", st,
        `${total} images, ${missing} have no alt attribute (${pct}% have alt). Empty alt (${empty}) is fine for decorative images.`,
        "Give every meaningful image a short alt text that describes it. Use alt='' only for purely decorative images.",
        st === "warn" ? 5 : 0, 10));
    }
  }

  // 4. Form labels — 10
  if (!p.inputs.length) {
    add(check("Form labels", "pass", "No form fields on the page.", "Nothing to do.", 10, 10));
  } else {
    const unlabelled = p.inputs.filter(
      (inp) => !(inp.ariaLabel || inp.ariaLabelledby || p.labelsFor.has(inp.id)),
    ).length;
    if (unlabelled === 0) {
      add(check("Form labels", "pass", `${p.inputs.length} form fields, all have a label.`, "Nothing to do.", 10, 10));
    } else {
      const st = unlabelled < p.inputs.length ? "warn" : "fail";
      add(check("Form labels", st,
        `${p.inputs.length} form fields, ${unlabelled} have no label.`,
        "Add a <label for='field-id'> for each field, or an aria-label. Placeholder text alone is not a label.",
        st === "warn" ? 5 : 0, 10));
    }
  }

  // 5. Button names — 7
  if (!p.buttons.length) {
    add(check("Button names", "pass", "No buttons on the page.", "Nothing to do.", 7, 7));
  } else {
    const unnamed = p.buttons.filter((b) => !b.text.trim() && !b.ariaLabel.trim()).length;
    if (unnamed === 0) {
      add(check("Button names", "pass", `${p.buttons.length} buttons, all have a name.`, "Nothing to do.", 7, 7));
    } else {
      add(check("Button names", "fail",
        `${p.buttons.length} buttons, ${unnamed} have no visible text and no aria-label.`,
        "Give every button visible text, or an aria-label such as aria-label='Close menu'. An icon alone is not a name.", 0, 7));
    }
  }

  // 6. Link text — 7
  if (!p.links.length) {
    add(check("Link text", "pass", "No links on the page.", "Nothing to do.", 7, 7));
  } else {
    const bad = p.links.filter((l) => !l.text.trim() || GENERIC_LINK_TEXT.has(l.text.trim().toLowerCase()));
    if (!bad.length) {
      add(check("Link text", "pass", `${p.links.length} links, all have descriptive text.`, "Nothing to do.", 7, 7));
    } else {
      const st = bad.length < p.links.length ? "warn" : "fail";
      add(check("Link text", st,
        `${p.links.length} links, ${bad.length} are empty or generic ('click here', 'here', 'read more').`,
        "Write link text that says where the link goes, for example 'Download the price list' instead of 'click here'.",
        st === "warn" ? 3 : 0, 7));
    }
  }

  // 7. Heading order — 10
  if (!p.headings.length) {
    add(check("Heading order", "fail", "No headings at all on the page.",
      "Add headings in order: one H1 for the page topic, then H2 for sections, then H3 inside them.", 0, 10));
  } else {
    const h1Count = p.headings.filter((h) => h === 1).length;
    const skipped = p.headings.some((h, i) => i > 0 && h - p.headings[i - 1] > 1);
    if (h1Count === 1 && !skipped) {
      add(check("Heading order", "pass", `Headings in order: ${p.headings}. One H1.`, "Nothing to do.", 10, 10));
    } else if (h1Count === 1 && skipped) {
      add(check("Heading order", "warn", `One H1, but levels are skipped: ${p.headings}.`,
        "Do not skip heading levels — go H1, then H2, then H3. A skipped level confuses screen-reader navigation.", 5, 10));
    } else {
      add(check("Heading order", "fail", `${h1Count} H1 headings: ${p.headings}.`,
        "Use exactly one H1 per page, for the main topic, and do not skip levels.", 0, 10));
    }
  }

  // 8. Colour contrast (inline / style-block pairs only) — 10
  if (!p.inlineColours.length) {
    add(check("Colour contrast", "warn",
      "No colour pairs were found in inline styles or <style> blocks, so contrast could not be measured. External CSS files were not checked.",
      "If your text colour comes from an external stylesheet, check it with a browser contrast tool. Text must reach a 4.5:1 ratio against its background (WCAG 1.4.3).",
      5, 10));
  } else {
    const ratios = p.inlineColours
      .map(([fgHex, bgHex]) => {
        const fg = hexToRgb(fgHex);
        const bg = hexToRgb(bgHex);
        return fg && bg ? contrastRatio(fg, bg) : null;
      })
      .filter((r) => r !== null);
    if (!ratios.length) {
      add(check("Colour contrast", "warn", "Colour pairs were found but could not be parsed.",
        "Use standard hex colours so the contrast can be measured.", 5, 10));
    } else {
      const worst = Math.min(...ratios);
      if (worst >= 4.5) {
        add(check("Colour contrast", "pass",
          `${ratios.length} colour pairs found in the HTML. Lowest ratio ${worst.toFixed(2)}:1 (needs 4.5:1). External CSS was not checked.`,
          "Nothing to do for the colours found here. Check external CSS colours separately.", 10, 10));
      } else if (worst >= 3.0) {
        add(check("Colour contrast", "warn",
          `${ratios.length} colour pairs found. Lowest ratio ${worst.toFixed(2)}:1, below the 4.5:1 needed for normal text.`,
          "Darken the text or lighten the background until the ratio reaches 4.5:1.", 5, 10));
      } else {
        add(check("Colour contrast", "fail",
          `${ratios.length} colour pairs found. Lowest ratio ${worst.toFixed(2)}:1, well below 4.5:1.`,
          "Darken the text or lighten the background until the ratio reaches 4.5:1. Light grey text on white is the most common failure.", 0, 10));
      }
    }
  }

  // 9. Zoom not disabled — 7
  const vp = p.viewport.toLowerCase();
  if (!p.viewport) {
    add(check("Zoom allowed", "pass", "No viewport meta tag, so zoom is not disabled by it.",
      "Add <meta name='viewport' content='width=device-width, initial-scale=1'> for mobile users.", 7, 7));
  } else if (vp.includes("user-scalable=no") || vp.includes("maximum-scale=1") || vp.includes("maximum-scale=1.0")) {
    add(check("Zoom allowed", "fail", `Viewport disables zoom: '${p.viewport}'.`,
      "Remove user-scalable=no and maximum-scale=1. People with low vision need to zoom.", 0, 7));
  } else {
    add(check("Zoom allowed", "pass", `Viewport: '${p.viewport}'. Zoom is allowed.`, "Nothing to do.", 7, 7));
  }

  // 10. Landmarks — 5
  if (p.landmarks.size) {
    add(check("Landmarks", "pass", `Semantic landmarks found: ${[...p.landmarks].sort()}.`, "Nothing to do.", 5, 5));
  } else {
    add(check("Landmarks", "warn", "No header, nav, main or footer landmarks found.",
      "Use <header>, <nav>, <main> and <footer> instead of only <div>. Screen readers use them to jump around the page.", 0, 5));
  }

  // 11. Duplicate IDs — 5
  const dupes = [...new Set(p.ids.filter((id, i) => p.ids.indexOf(id) !== i))];
  if (!dupes.length) {
    add(check("Duplicate IDs", "pass", `${p.ids.length} IDs, none duplicated.`, "Nothing to do.", 5, 5));
  } else {
    add(check("Duplicate IDs", "fail", `Duplicated IDs: ${dupes.sort().slice(0, 5)}.`,
      "Give every id a unique value. Duplicated IDs break labels, links and scripts that point at them.", 0, 5));
  }

  // 12. Positive tabindex — 5
  if (p.tabindexPositive === 0) {
    add(check("Tab order", "pass", "No positive tabindex values.", "Nothing to do.", 5, 5));
  } else {
    add(check("Tab order", "fail", `${p.tabindexPositive} elements use a positive tabindex.`,
      "Remove tabindex values above 0. Keyboard users expect Tab to follow the order on the page.", 0, 5));
  }

  // 13. Media captions — 5
  if (!p.media.length) {
    add(check("Media captions", "pass", "No video or audio on the page.", "Nothing to do.", 5, 5));
  } else {
    const missing = p.media.filter((mm) => !mm.hasTrack).length;
    if (missing === 0) {
      add(check("Media captions", "pass", `${p.media.length} media elements, all have a captions/subtitles track.`, "Nothing to do.", 5, 5));
    } else {
      add(check("Media captions", "fail", `${p.media.length} media elements, ${missing} have no captions/subtitles track.`,
        "Add <track kind='captions'> to every video, or provide a transcript next to audio.", 0, 5));
    }
  }

  // 14. Skip link — 5
  const skip = p.links.some((l) => l.href.toLowerCase().startsWith("#") && l.text.toLowerCase().includes("skip"));
  if (skip) {
    add(check("Skip link", "pass", "A skip link was found.", "Nothing to do.", 5, 5));
  } else {
    add(check("Skip link", "warn", "No skip link found.",
      "Add a 'Skip to main content' link as the first link on the page, pointing at your <main> element.", 0, 5));
  }

  const fails = checks.filter((c) => c.status === "fail").length;
  const warns = checks.filter((c) => c.status === "warn").length;
  const summary = `Score ${score}/100. ${fails} fail, ${warns} need attention. ` +
    "This is an automated audit aid, not legal advice and not proof of WCAG compliance. " +
    "Keyboard use, screen-reader announcements and whether alt text is accurate still need a person to check.";

  return {
    url,
    score,
    maxScore: 100,
    checks,
    summary,
    images: p.images.length,
    headings: p.headings,
    title: p.title,
  };
}

// Sample pages for the "Try an example" buttons — the same good and bad
// pages as the Python prototype's unit tests (test_audit.py), so the
// JavaScript engine can be checked against the Python scores directly.
export const SAMPLE_GOOD_HTML = `<!doctype html><html lang="en"><head><title>Best Free Tools for Creators</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>p{color:#111111;background-color:#ffffff}</style></head>
<body><a href="#main">Skip to main content</a><header><nav><a href="/tools">Tools</a></nav></header>
<main id="main"><h1>Free Tools</h1><h2>Section</h2><h3>Detail</h3>
<p>Useful content.</p>
<img src="/a.png" alt="tool screenshot">
<form><label for="email">Email</label><input id="email" type="email"></form>
<button>Save</button><button aria-label="Close menu"></button>
<a href="/guide">Read the full guide</a></main><footer>Footer</footer></body></html>`;

export const SAMPLE_BAD_HTML = `<!doctype html><html><head>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<style>p{color:#bbbbbb;background-color:#ffffff}</style></head>
<body><h1>One</h1><h1>Two</h1><h3>Skipped level</h3>
<img src="/a.png"><img src="/b.png" alt="">
<form><input type="text" id="name"></form>
<button></button>
<a href="/x">click here</a><a href="/y"></a>
<div id="dup">a</div><div id="dup">b</div>
<div tabindex="3">bad tab order</div>
<video src="/v.mp4"></video></body></html>`;
