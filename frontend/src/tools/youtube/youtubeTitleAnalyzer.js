// YouTube Title and Description Analyzer — rule-based, text only.
// Paste a title, description, main keyword and tags. No YouTube account,
// no YouTube API, no video processing, no upload. The text never leaves
// the browser.
//
// What the score is: this tool's own 0-100 check of length, keyword use
// and structure. It does NOT predict views, clicks or virality, and it
// cannot know what YouTube's search or recommendation systems will do.
// That is stated on the tool page.
//
// 8 checks, 100 points:
//   Title length 15, Title clarity 10, Keyword in title 15,
//   Keyword in description 10, Description length 15,
//   Description structure 15, Tags 10, Word repetition 10.

const SPAM_WORDS = [
  "free!!!", "click now", "click here", "shocking", "unbelievable",
  "you won't believe", "you wont believe", "guaranteed", "100% free",
  "amazing!!!", "must watch", "viral",
];

function check(name, status, detail, fix, points, max) {
  return { name, status, detail, fix, points, max };
}

export function analyzeTitleDescription({ title = "", description = "", keyword = "", tags = "" }) {
  const t = String(title || "").trim();
  const d = String(description || "").trim();
  const kw = String(keyword || "").trim().toLowerCase();
  if (!t) {
    throw new Error("Paste a video title first.");
  }
  if (!d) {
    throw new Error("Paste a video description too — the tool checks the title and the description together.");
  }
  const checks = [];
  let score = 0;
  const add = (c) => {
    checks.push(c);
    score += c.points;
  };

  // 1. Title length — 15 (YouTube allows 100 characters; about 40-70 shows well in search)
  if (t.length >= 40 && t.length <= 70) {
    add(check("Title length", "pass", `${t.length} characters — in the 40-70 range that shows well in search.`, "Nothing to do.", 15, 15));
  } else if ((t.length >= 30 && t.length < 40) || (t.length > 70 && t.length <= 100)) {
    add(check("Title length", "warn", `${t.length} characters.`,
      t.length < 40 ? "Aim for 40-70 characters so the title says enough to earn the click." : "Aim for 40-70 characters — longer titles are cut off in search results.",
      7, 15));
  } else {
    add(check("Title length", "fail", `${t.length} characters.`,
      t.length < 30 ? "Your title is too short to say what the video is about. Aim for 40-70 characters." : "Your title is over 100 characters — YouTube cuts it off. Aim for 40-70 characters.",
      0, 15));
  }

  // 2. Title clarity — 10 (caps, spam words, repeated punctuation)
  const letters = t.replace(/[^A-Za-z]/g, "");
  const upper = letters.replace(/[^A-Z]/g, "").length;
  const allCaps = letters.length >= 10 && upper / letters.length > 0.6;
  const spamFound = SPAM_WORDS.filter((w) => t.toLowerCase().includes(w));
  const shoutPunct = /[!?]{2,}/.test(t);
  const issues = [];
  if (allCaps) issues.push("mostly capital letters");
  if (spamFound.length) issues.push(`spam-style words (${spamFound.join(", ")})`);
  if (shoutPunct) issues.push("repeated ! or ?");
  if (!issues.length) {
    add(check("Title clarity", "pass", "No all-caps, spam-style words or repeated punctuation.", "Nothing to do.", 10, 10));
  } else if (issues.length === 1) {
    add(check("Title clarity", "warn", `One issue: ${issues[0]}.`,
      "Write the title the way you would say it. Capitals and exclamation marks do not make people click — a clear promise does.", 5, 10));
  } else {
    add(check("Title clarity", "fail", `Issues: ${issues.join("; ")}.`,
      "Rewrite the title in normal sentence case, without spam words or repeated punctuation. A clear title beats a loud one.", 0, 10));
  }

  // 3. Keyword in title — 15
  if (!kw) {
    add(check("Keyword in title", "warn", "No main keyword given, so this check could not be measured. Type your main keyword for the full score.",
      "Type the one phrase a viewer would search for, for example 'sourdough bread'. It should appear in the title.", 0, 15));
  } else {
    const pos = t.toLowerCase().indexOf(kw);
    if (pos === -1) {
      add(check("Keyword in title", "fail", `The keyword '${kw}' does not appear in the title.`,
        `Put your main keyword in the title, near the start — '${kw}' should be one of the first things a viewer reads.`, 0, 15));
    } else if (pos <= 60) {
      add(check("Keyword in title", "pass", `The keyword '${kw}' appears in the title.`, "Nothing to do.", 15, 15));
    } else {
      add(check("Keyword in title", "warn", `The keyword '${kw}' appears, but late in the title.`,
        "Move the keyword nearer the start of the title — search results cut long titles off.", 7, 15));
    }
  }

  // 4. Keyword in description, first 150 characters — 10
  if (!kw) {
    add(check("Keyword in description", "warn", "No main keyword given, so this check could not be measured.",
      "Type your main keyword above. It should appear in the first 150 characters of the description.", 0, 10));
  } else if (d.toLowerCase().slice(0, 150).includes(kw)) {
    add(check("Keyword in description", "pass", `The keyword '${kw}' appears in the first 150 characters of the description.`, "Nothing to do.", 10, 10));
  } else if (d.toLowerCase().includes(kw)) {
    add(check("Keyword in description", "warn", `The keyword '${kw}' appears in the description, but after the first 150 characters.`,
      "Move the keyword into the first sentence of the description — only the first lines show in search results.", 5, 10));
  } else {
    add(check("Keyword in description", "fail", `The keyword '${kw}' does not appear in the description at all.`,
      "Repeat your main keyword in the first sentence of the description, in a natural sentence.", 0, 10));
  }

  // 5. Description length — 15
  if (d.length >= 200) {
    add(check("Description length", "pass", `${d.length} characters — enough to explain what the video covers.`, "Nothing to do.", 15, 15));
  } else if (d.length >= 100) {
    add(check("Description length", "warn", `${d.length} characters.`,
      "Write at least 200 characters: one or two sentences saying what the video teaches, who it is for, and what the viewer will learn.", 7, 15));
  } else {
    add(check("Description length", "fail", `${d.length} characters — too short to explain the video.`,
      "Write at least 200 characters: one or two sentences saying what the video teaches, who it is for, and what the viewer will learn.", 0, 15));
  }

  // 6. Description structure — 15 (timestamps, links, call to action)
  const hasTimestamps = /\b\d{1,2}:\d{2}\b/.test(d);
  const hasLink = /https?:\/\//i.test(d);
  const hasCta = /\b(subscribe|like|comment|watch|share|follow)\b/i.test(d);
  const found = [
    hasTimestamps ? "timestamps" : null,
    hasLink ? "links" : null,
    hasCta ? "call to action" : null,
  ].filter(Boolean);
  if (found.length >= 2) {
    add(check("Description structure", "pass", `Found: ${found.join(", ")}.`, "Nothing to do.", 15, 15));
  } else if (found.length === 1) {
    add(check("Description structure", "warn", `Found only: ${found.join(", ")}.`,
      "Add at least two of these: timestamps (0:00), a link to your site or playlist, and a call to action such as 'Subscribe for more'.", 7, 15));
  } else {
    add(check("Description structure", "fail", "No timestamps, links or call to action found.",
      "Add timestamps (0:00), a link to your site or playlist, and a call to action such as 'Subscribe for more'.", 0, 15));
  }

  // 7. Tags — 10
  const tagList = String(tags || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!tagList.length) {
    add(check("Tags", "warn", "No tags pasted, so this check could not be measured. Paste your tags for the full score.",
      "Add 3-15 tags, comma-separated, starting with your main keyword and close variations of it.", 0, 10));
  } else if (tagList.length >= 3 && tagList.length <= 15) {
    add(check("Tags", "pass", `${tagList.length} tags.`, "Nothing to do.", 10, 10));
  } else if (tagList.length > 15 && tagList.length <= 30) {
    add(check("Tags", "warn", `${tagList.length} tags — more than the 15 YouTube uses.`,
      "Keep your best 15 tags. Extra tags are ignored, so put your main keyword first.", 5, 10));
  } else {
    add(check("Tags", "fail", `${tagList.length} tags.`,
      tagList.length < 3 ? "Add at least 3 tags, starting with your main keyword." : "Cut your tags to 15 — extra tags are ignored.",
      0, 10));
  }

  // 8. Word repetition in the title — 10
  const titleWords = t.toLowerCase().match(/[a-z][a-z'-]+/g) || [];
  const counts = {};
  titleWords.forEach((w) => { counts[w] = (counts[w] || 0) + 1; });
  const maxRepeat = Math.max(0, ...Object.values(counts));
  if (maxRepeat <= 2) {
    add(check("Word repetition", "pass", "No word in the title is repeated more than twice.", "Nothing to do.", 10, 10));
  } else if (maxRepeat === 3) {
    add(check("Word repetition", "warn", "One word is repeated 3 times in the title.",
      "Say it once. Repeating a word does not help search — it makes the title hard to read.", 5, 10));
  } else {
    add(check("Word repetition", "fail", `One word is repeated ${maxRepeat} times in the title.`,
      "Say it once. Repeating a word does not help search — it makes the title hard to read.", 0, 10));
  }

  const fails = checks.filter((c) => c.status === "fail").length;
  const warns = checks.filter((c) => c.status === "warn").length;
  const summary = `Score ${score}/100. ${fails} failed, ${warns} need attention. ` +
    "This is this tool's own check of length, keyword use and structure. It does not predict views or virality — " +
    "a good title improves the chance of being clicked, it cannot guarantee it.";

  return { score, maxScore: 100, checks, summary, titleLength: t.length, descriptionLength: d.length, tags: tagList };
}

export const SAMPLE_GOOD = {
  title: "How to Make Sourdough Bread at Home in 5 Simple Steps",
  description: "Sourdough bread is easier than you think. In this video I show you how to make sourdough bread at home in 5 simple steps, with no special equipment. You will learn how to mix the dough, fold it, shape a loaf, and bake it until the crust is crisp. This recipe works for beginners and uses only flour, water, salt and starter. Watch the full video, then try the recipe this weekend. Subscribe for a new baking video every week. Full recipe: https://example.com/sourdough-recipe 0:00 Introduction 1:20 Mixing the dough 4:10 Folding and shaping 7:30 Baking the loaf",
  keyword: "sourdough bread",
  tags: "sourdough, bread, baking, homemade bread, sourdough recipe, easy bread, baking for beginners, how to make bread",
};

export const SAMPLE_BAD = {
  title: "WOW!!! FREE!!! CLICK NOW!!!",
  description: "watch my video",
  keyword: "sourdough bread",
  tags: "",
};
