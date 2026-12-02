# CreatorToolbox — Self-audit (living record)

**Method:** the full-site audit framework from Ghulam Ali SEO's reel
"Why Your Website isn't Ranking in Google" (posted 2026-01-13, reel 5,
https://www.facebook.com/reel/1266910191937428/). First run: **2026-11-08**.

**Rule of this document:** every value below is either verified in the
repo or quoted from a named Search Console check with its date. Anything
not measured is marked **NOT MEASURED** — never filled in with a guess,
a tool estimate, or the reel's figures.

## The method (from the reel)

1. Search Console audit: Core Web Vitals, Pages/indexing, Crawl stats.
2. Detailed audits: keyword, content, on-page, technical, backlink.
3. "Figure it out, fix it" — fix what the audit finds, then re-audit.

Two corrections to the reel's wording, recorded so nobody repeats them
as fact:

- Poor Core Web Vitals do **not** make a URL "not eligible for ranking"
  — Core Web Vitals are a ranking signal, not an eligibility gate.
- Crawl rate follows a site's quality and popularity; it is a symptom
  to read, not a lever to pull directly. Fast hosting, a light theme,
  internal linking, publishing frequency and backlinks influence it
  over time.
- The reel points viewers at a paid Chrome extension / Ahrefs access
  sold by a third-party seller. **Do not use reseller or shared paid
  accounts** for this site — no paid tools, no grey-market access.

## 1. Search Console audit (2026-11-08)

### Core Web Vitals

- Local only: LCP ≤ 264 ms, CLS ≤ 0.036, INP proxy ≤ 32 ms (headless
  Chromium against `vite preview`, 2026-11-05; `docs/SEO_REPORT.md` §5,
  raw data `docs/perf-local-2026-11-05.json`).
- Production field data: **NOT MEASURED**. Procedure: PageSpeed Insights
  per URL, or the Search Console Core Web Vitals report when it shows
  data. open item 2.

### Pages / indexing (Search Console, checked 2026-11-08 16:41 PKT)

- Indexed (5 of 7 checked): homepage (last crawl 5 Nov, 8:35 PM),
  word-counter, image-compressor, instagram-caption-generator,
  youtube-hashtag-generator (indexed 8 Nov, last crawl 2:17 PM, after
  the 14:16 indexing request).
- Not indexed (2): youtube-title-generator, youtube-description-generator
  — "Crawled - currently not indexed", last crawl 6 Nov, 8:55 AM.
  Indexing was NOT requested for these two (awaiting decision).
- Indexing → Pages report: "Processing data" (no counts yet).
- Sitemap: Search Console still "Couldn't fetch", 0 discovered
  (re-submitted fresh 8 Nov). The file itself is verified live and
  valid (HTTP 200, 54 URLs, `application/xml`); Bing Webmaster read it
  fine (54 discovered). Do not keep re-submitting blindly — the daily
  check watches it.
- Source: `hidden_files/gsc-performance-2026-11-08.md` (goal workspace).

### Crawl stats

- **NOT YET CHECKED** — nobody has opened Search Console Settings →
  Crawl stats for this property. open item 1 (next Search Console
  browser session).

## 2. Keyword audit

- Primary term per tool: `frontend/src/config/tools.js` `keywords`
  field; strategy in `docs/KEYWORDS.md`. The head term "free online
  tools" is dominated by big directories; the winnable path is the 21
  long-tail tool pages.
- Intent per tool: classified use / learn / compare — `docs/KEYWORDS.md`
  "Keyword intent" section (reel 4, 2026-11-08). All 21 tool pages
  serve their primary intent.
- Competition (DR / KD scores): **NOT MEASURED** — no paid tool
  (Ahrefs / SEMrush) is connected, and no score is invented. Method for
  future checks: open the top 5 results for the term, check whether the
  exact term is in their titles, and note their authority qualitatively;
  never present a guessed score as a measurement.
- Real Search Console queries so far (1): "free online image compressor"
  — 0 clicks, 1 impression, avg position 98 (8 Nov 2026). Use-intent;
  the image-compressor page already serves it. No striking-distance
  query yet (the band is positions 5–20).

## 3. Content audit

- External duplication: all page copy was written for this site; no
  copied content is used. A plagiarism scan (e.g. Copyscape) has NOT
  been run — Copyscape is paid — so this is recorded as "not run", not
  "passed". open item 7.
- Internal duplication: none found. Titles and descriptions are unique
  per tool (validator-enforced), 143 FAQs across 21 tools, each tool
  page has its own how-to, formats and examples.
- Quality (the reel's checklist): semantically optimised — exact-phrase
  coverage 76/76 (audit 2026-11-08); user-first — every lede states the
  outcome in the searcher's words; 100% topic coverage — per-tool FAQs
  + how-to + formats + examples; mistakes — copy verified in the
  2026-11-08 fixes round. Positive language / active voice: NOT
  formally audited — open item 5.
- The 7 blog articles are non-thin (≥ 4 body sections) and link to
  their tools.

### AI-written content gate (reel 14, 2026-11-09)

Method (from the AI-content reel, Ghulam Ali SEO, 2026-11-08): never ship raw one-prompt output — the reel crosses out the prompt "write an article on this keyword". AI-assisted text may ship only if it passes all 7 checks: (1) semantically written, (2) skimmable, (3) better than the top competitor, (4) easy to read, (5) in the audience's native language (for this site: natural English, not stilted or machine-translated text), (6) no grammatical or punctuation mistakes, (7) active voice. If it cannot be written to that standard, do not use it.

How this fits the existing rules: §11 Rule 3 ("do not copy AI-generated text into the site") still stands for raw copied output. This gate governs AI-assisted drafting: a draft must be checked against all 7 criteria and rewritten to verified facts in our own words before it ships. A draft that fails any check is rewritten or dropped, never published as-is.

Verified status for this site (2026-11-09): no raw one-prompt AI output is published on the site — all copy was written for this site and verified in the 2026-11-08 fixes round (76/76 exact-phrase coverage, 143 FAQs verified). Skimmability is already the shape of the site's direct answers, ledes and FAQs (§11 Rule 2). "Better than the top competitor" and "native language" have NOT been formally audited per page — open item 8.

Honest caveats: "writing is Google's top second ranking factor" is the creator's claim — Google publishes no such ranking of writing as the second factor, so no weight is asserted here. The transcript garbles "ranking factor" as "drinking factor"; the on-screen text ("Much more power then you think") confirms the power claim only, not the factor ranking. The reel shows no screenshots, no traffic figures and no example domain, so there is no demo-data caveat to carry. Nothing in this section claims a ranking, traffic or indexing outcome.

## 4. On-page audit (verified 2026-11-08)

- Title carries the keyword: exact-phrase coverage 76/76 across 21
  tool pages (`hidden_files/keyword-coverage-audit-2026-11-08.md`).
- First paragraph (lede) carries the primary term; question-led H2s on
  the homepage; one H1 per page (`ToolPageLayout`).
- Image alt text: the only images on the site are user-upload previews
  in 4 tools (thumbnail resizer, image compressor, image resizer,
  JPG-to-PNG converter) — all 7 carry descriptive alt text. No content
  images, no `og:image`. (Checked in the repo 2026-11-08.)
- Schema: WebApplication + BreadcrumbList + FAQPage JSON-LD on tool
  pages; no fake reviews, ratings or prices. Rich Results Test on live
  URLs: NOT yet run — open item 3.
- Internal links: 0 broken (`validate:links`, 54 public pages).
  External links on pages: NOT inventoried — open item 4.

## 5. Technical audit (verified 2026-11-08 unless noted)

- Load: local LCP ≤ 264 ms (see §1); production field data NOT
  MEASURED.
- Mobile: responsive, 39/39 checks, 0 overflow (5 Nov 2026).
- `robots.txt`: correct — disallows `/seo/`, `/admin/`, `/api/`,
  `/login/`, `/auth/`; allows all crawlers including AI bots.
- Sitemap: 54 URLs, live HTTP 200, valid XML.
- Deep links return HTTP 200 on both deployments (prerendered);
  `404.html` SPA fallback exists.
- HTTPS on both deployments; no insecure-content issue found.
- No broken URL structure; no 404 pages in the registry
  (`validate:links` 0 broken).

## 6. Backlink audit

- **NOT MEASURED** — no backlink tool is connected (Ahrefs / SEMrush
  are paid). No link-building has been done. No backlink,
  dofollow/nofollow, anchor-text or spam-link number is claimed here;
  for a site deployed 5 Nov 2026 the profile is presumably near-zero,
  but that is an expectation, not a measurement.
- Never buy links, and never use reseller / shared paid accounts (see
  the method note above).

### Link Intersect (Link Gap) method (reel 18, 2026-11-09)

Method (from the "Free Backlinks for Life" reel, Ghulam Ali SEO,
2026-10-18): list your top 50–100 competitor sites, then run each
one through Ahrefs Link Intersect against your own site — the tool
shows the domains linking to competitors but not to you. Outreach
those domains for a link exchange (or a free link; the reel itself
says free links may not come and some sites ask for payment — skip
the paid ones, offer an exchange). The reel's on-screen mock also
shows "USE CLAUDE AI TO SCALE YOUR BACKLINK OUTREACH" — outreach
mail drafted with AI; any such draft still falls under the AI-written
content gate (reel 14, §3 above), and outreach itself is owner work,
not code.

Tool status: Ahrefs is paid (Starter $29/mo; the free plan covers
only websites you own and verify, per Ahrefs' own pricing page —
already recorded in docs/SEO_REPORT.md §9), so Link Intersect is
NOT available via Ahrefs under this project's free-only rule and no
paid plan will be bought without the owner's approval. The reel's
fallback — a seller who runs the Ahrefs work per competitor — is a
grey-market reseller route and is NOT used or recommended (same rule
as reels 8 and 12). Free route verified live 2026-11-09: Linkody's
free backlink gap tool (linkody.com/en/seo-tools/free-backlink-gap)
does the same set-difference — up to 5 competitors, no signup, no
credit card, full results + CSV export, data from a commercial
backlink index. The tool was verified, not run: running it needs the
owner's competitor picks, and the prospect list it returns is owner
outreach work (open item 12).

### Free backlink directory (reel 18, 2026-11-09)

Second method from the same reel: ghulamaliseo.com/backlinks —
verified live 2026-11-09. The page is a living directory of 128
sources ranked by Domain Rating (page title: "High DR Free
Backlinks (DoFollow)"), from DR 99 down to DR 50, mixing tool and
software directories (Product Hunt, AlternativeTo, SaaSHub, Toolify
AI, ToolFame), maker communities (Indie Hackers, Peerlist, BetaList,
HackerNoon, Hashnode) and publications (Forbes, TechCrunch,
Wikipedia, Reddit, Medium). The page's own labels — "DoFollow" and
"real, editorial backlinks" — are the page's claims, NOT verified
here: most entries are self-created profiles or listings, and
whether any given link is dofollow or passes value is per-platform
and unmeasured.

Realistic shortlist for this site (no account or listing created in
this task — owner action only):
- Already live: GitHub (the public repo) and GitHub Pages (the
  canonical site) — both appear in the directory's Elite Authority
  tier.
- Creatable without spend, if the owner decides: Product Hunt,
  AlternativeTo, SaaSHub, Peerlist, Indie Hackers, BetaList,
  HackerNoon, Hashnode, Toolify AI, ToolFame, There's an AI for
  That, Open Tools — tool directories and maker communities where a
  free listing or profile can be created.
- NOT obtainable by signup: Wikipedia, Forbes, TechCrunch,
  VentureBeat, YourStory, Muck Rack, First Round Review — editorial
  coverage, not a form to fill in. Do not list them as planned links.

Honest caveats: the reel's "rankings will come if you build them
all" is the creator's claim, not a promise — no ranking outcome is
claimed here. Directory and profile links are typically weak and
often nofollow; the reel-8 quality rule still governs (one link on
a relevant, trafficked, indexed page beats many directory profiles).
The Ahrefs screenshots in the reel are illustrative mockups
(placeholder domains "yourwebsite.com" / "competitor1.com", garbled
sidebar text), not a real account. The reel ends with a follow-gated
DM offer (the backlinks URL by inbox message); no DM was sent — the
page was verified live directly instead. Nothing in this section
claims a ranking, traffic or indexing outcome.

## Open items

1. Crawl stats — open Search Console Settings → Crawl stats in the next
   browser session; record total crawl requests / download size / avg
   response time with the date. (Parent / browser.)
2. Production Core Web Vitals — PageSpeed Insights on the homepage + 3
   tool pages; record field LCP / INP / CLS. (Parent / browser or a
   future task.)
3. Rich Results Test on live tool-page URLs. (Open since Phase 7.)
4. External-links inventory on tool pages.
5. Positive-language / active-voice pass on page copy.
6. Backlink profile — only when a legitimate free or owned tool is
   available; never buy links.
7. Plagiarism scan — only if a legitimate free route exists; copy is
   original in-repo writing.
8. AI-content gate checks — "better than the top competitor" and
   "native language" have not been formally audited per page; run
   them with the active-voice pass (item 5) before any AI-assisted
   text ships.
9. Titles over 60 characters — CLOSED 2026-11-09 (patch 040):
   youtube-earnings-calculator shortened 64 → 55 and
   jpg-to-png-converter 61 → 54; all 21 rendered titles now measure
   60 or under. Two sit exactly at 60 (youtube-thumbnail-resizer,
   instagram-engagement-calculator) — left as-is, they meet the
   guideline.
10. Meta descriptions under 150 characters — CLOSED 2026-11-09
    (patch 040): all 21 descriptions now measure 150–160 characters,
    lengthened only with verified sentences from each tool's own page
    content. No invented claims or numbers.
11. Inter as the primary font — the body font stack starts with
    Inter, one of Hallmark's named AI-design tells (reel 17).
    Decide in a design pass whether to switch the primary font;
    do not change it on the guideline alone.
12. Backlink acquisition — Link Intersect method recorded (reel 18)
    with a verified free route (Linkody gap tool, up to 5
    competitors, no signup); the directory shortlist is recorded in
    §6. No account, listing or tool run has been done. Owner
    outreach only — pick competitors, run the gap tool, decide which,
    if any, shortlist sources to create, and record each one when it
    goes live.
13. Question-query mining — add the GSC question-regex filter
    (reel 19) as a step in the daily GSC check; run it when the
    query list grows and turn real question queries into FAQ
    patches through the pipeline. Returns nothing today (all 8
    current queries are non-question). **CLOSED 2026-11-15** —
    user approved, step 3a added to the daily-check cron
    (creator-toolbox-weekly-striking-distance).
14. Agent readiness (reel 20) — llms.txt per-tool URLs DONE 2026-12-02
    (patch 057): all 54 tool pages linked, file 37 → 97 lines, tool
    URLs 4 → 58, live on Cloudflare. No Markdown versions of tool
    pages exist (new build surface — owner decision); WebMCP not
    applicable (no MCP server).
15. December 2026 core update watch (reel 21) — rollout not
    started yet (scheduled December 2026); freeze hard changes
    during rollout; after completion + 7 days, compare GSC week
    vs pre-rollout week (baseline UPDATED 2 Dec 2026: 2 clicks, 141
    impressions, avg pos 55.9, Indexed 15) and record the outcome here.
16. Meta ads setup for creators (TikTok 01) — setup method
    verified and recorded; Stage 2 candidate "Meta Ads Setup
    Checklist" added to futureTools.js (checklist only, no ad
    spend, no API). Owner: check own Meta ad accounts for
    verification notices — deadlines are per-account, and
    unverified accounts may have ads limited or paused.
17. AI-scheduled daily blog (YouTube 01, 2026-12-02) — evaluated,
    NOT adopted. The video's daily-post workflow needs Claude
    Pro ($20/mo, scheduled tasks are paid-only) and publishes
    autonomously, which conflicts with the AI-content gate
    (item 8: no auto-publish; AI drafts stay pending approval)
    and with the December freeze (item 15). Owner decision only:
    revisit after the December rollout completes + 7 days, and
    only with a paid Claude plan AND a human review step kept
    in front of every post. No daily AI posting before then.

## How this document is maintained

- The daily check (cron `creator-toolbox-weekly-striking-distance`,
  ~10:17 AM PKT) re-runs the Search Console pass; new verified values
  go here with their date.
- Re-audit after any fix the audit finds. Change a value only with a
  named source and date — never from memory.

## Website launch checklist — 15-point audit (2026-11-08)

Method (from the "Launched a New Website? Do These 15 Things for SEO" reel, Ghulam Ali SEO, 2026-10-18): a fresh site should (1) remove the noindex tag, (2) set up Google Search Console, (3) submit its XML sitemap, (4) request indexing for its homepage, (5) set up Bing Webmaster Tools, (6) install Google Analytics, (7) create a Google Business Profile if eligible, (8) enable HTTPS, (9) test every page on mobile, (10) write a unique title for every page, (11) add a favicon, (12) tell Google its site name, (13) redirect old URLs where necessary, (14) check page speed, (15) allow ChatGPT Search to crawl the site.

Verified status for this site (2026-11-08):

- 1. Noindex — done. No noindex meta on any public page (index.html carries none; robots.txt is Allow: / for all crawlers, disallowing only /seo/, /admin/, /api/, /login/, /auth/). The only "noindex" strings in the repo are in the SEO audit engine code that checks for it.
- 2. Search Console — done. URL-prefix property verified 2026-11-05 via the HTML-file method (account 5439).
- 3. Sitemap submitted — done in part. Submitted 2026-11-08; the file itself is valid and live (HTTP 200, 54 URLs, correct XML) but Search Console still shows "Couldn't fetch", 0 discovered; the daily check owns the re-submit escalation.
- 4. Homepage indexing requested — done. Homepage is indexed (last crawl 5 Nov, 8:35 PM); indexing was also requested for the three unindexed tool pages and the hashtag-generator page has since indexed (last crawl 8 Nov, 2:17 PM).
- 5. Bing Webmaster — done. Set up 2026-11-05; import from Search Console succeeded and the sitemap reads SUCCESS with 54 URLs discovered.
- 6. Google Analytics — not done. The GA4 loader is wired off and no measurement ID exists; that needs a real GA4 property created by the owner (no ID is invented here).
- 7. Google Business Profile — not applicable. This is an international online tools site with no local business or physical location; the reel itself says "if eligible".
- 8. HTTPS — done. Both deployments serve HTTPS (github.io and pages.dev).
- 9. Mobile test — done in part. Responsive audit 39/39 checks, 0 overflow (2026-11-05); a formal per-page mobile test has not been run.
- 10. Unique titles — done. validate:metadata enforces a unique title per tool and reports 0 errors across 54 pages.
- 11. Favicon — done. frontend/public/favicon.svg exists and index.html links it as the site icon.
- 12. Site name — done. WebSite and Organization JSON-LD sit statically in index.html with the name "CreatorToolbox".
- 13. Redirect old URLs — not applicable. New site with no legacy URLs to redirect; the SPA 404.html fallback exists for unknown paths.
- 14. Page speed — done in part. Local measurements only: LCP ≤ 264 ms, CLS ≤ 0.036, INP ≤ 32 ms; production Core Web Vitals are not measured and a per-page PageSpeed check has not been run (see Open items 2 in this document).
- 15. AI-search crawl allowed — done. robots.txt is User-agent: * / Allow: / with no AI-bot disallow anywhere, and llms.txt is live. Note: there is no explicit GPTBot line — AI crawlers are covered by the wildcard Allow.

Honest caveats: the caption lists 15 steps but the video's on-screen checklist shows 11 — favicon, site name, redirects and the mobile test are caption-only and are not spoken or shown. The reel says HTTPS is "not a ranking factor"; Google has confirmed HTTPS is a lightweight ranking signal since 2014, so the reel understates it. Requesting indexing does not assure indexing — this site's own record shows it (title and description pages were requested and are still not indexed). Nothing in this section claims a ranking, traffic or indexing outcome.

## Tool-site keyword mining + semantic terms (reel 12, 2026-11-09)

Method (from the "How to Make Tools Website" video, Ghulam Ali SEO, 2026-02-12): build a tool website in three steps — (1) find an untapped tool niche, (2) build the tool with vibe coding, (3) write semantically optimised content for the tool pages.

Site-level keyword mining (new vs the per-keyword checks already in §2 of this document and in docs/SEO_REPORT.md §10): instead of hunting keywords one by one, find a whole tool site with low authority and high traffic, then mine its entire keyword set — one such site can supply the keyword list for many tool pages. The video's filter example: US keyword database, include a category word (the video uses "calculator"), minimum four-word keywords, lowest domain rating set to 10, and top-five spots held by sites with domain rating under 10. The example run returns about 26,000 keywords by the creator's on-screen count. Those filters and that count are the creator's example, not a measurement for this site; no keyword tool is connected here, so no such list has been produced and no score is invented. Forward rule: when a keyword check is next run, first look for a low-authority, high-traffic tool site in the same category and record its keyword set before checking terms one by one.

Semantic terms for content (new vs the "semantically optimised" line in §3): for each tool topic, get the list of NLP terms that belong to the topic (the video uses NeuronWriter and Rankability for this) and make sure those terms appear in the page copy. The tools named are paid and are not connected under the free-only rule, so no term list has been produced for any tool here; the technique is recorded, not the output. Do not present a guessed term list as a measurement.

Honest caveats: the video's earnings and traffic figures are the creator's claims, unverified by us — his own site at $1,400 a month, a single-tool page with 91,000 visits earning $11,000 a month, another basic tool site at 380,000 visits earning $7,000 a month — and two different dollar figures are given for 91,000-visit examples in the same video, so no figure from it is quoted as a fact for this site. "100+ websites ranked" is the creator's claim. The video points viewers at a keyword tool sold by a third-party reseller for about $20 — do not use reseller or shared paid accounts for this site. The 10 niches and 3 easiest-to-rank sites the video promises are not listed in its transcript, so no niche list is recorded here. Nothing in this section promises a ranking, traffic or indexing outcome.

## On-page checklist — the 8-box per-page gate (reel 16, 2026-11-09)

Method (from the "Master SEO to Get Found on Google + AI Search" reel, Ghulam Ali SEO, 2026-10-04 — the "Last Part" of a Master SEO + AI Search series): every page needs eight boxes ticked — (1) title tag with the keyword, under 60 characters, click-worthy; (2) one H1 per page, the page title carrying the keyword; (3) H2 carrying the primary keyword as the main section heading; (4) H3 for the remaining headings and sub-sections; (5) a short, descriptive URL carrying the keyword; (6) a meta description of 150–160 characters written like ad copy — it does not help ranking but boosts CTR; (7) internal linking to money pages, the most important step, never skipped; (8) image optimization — descriptive file names, keywords in alt text, images in WebP format always.

Measured status for this site (2026-11-09, measured from the repo — titles and descriptions counted from frontend/src/config/tools.js; headings from frontend/src/components/ToolPageLayout.jsx):

- Title tag — 21 of 21 rendered titles are 60 characters or under (rendered title = tool.title + " | CreatorToolbox"; re-measured 2026-11-09, patch 040). youtube-earnings-calculator was shortened 64 → 55 ("Free YouTube Earnings Calculator (RPM)") and jpg-to-png-converter 61 → 54 ("Free JPG to PNG Converter (No Upload)"); keywords and meaning kept, slugs and H1s untouched. Two sit exactly at 60 (youtube-thumbnail-resizer, instagram-engagement-calculator) — left as-is, they meet the guideline. The tool.title field alone is at most 43 characters. Open item 9 — closed 2026-11-09 by patch 040.
- One H1 — PASS on all 21 tool pages. ToolPageLayout renders exactly one <h1>{tool.name}</h1> and the H1 carries the keyword (it is the tool name).
- H2 carries the keyword — PARTIAL. Each tool page has 6 H2s; only 1 of the 6 carries the keyword ("How to use the {tool.name}"). The other 5 are fixed template labels shared by all 21 pages (Supported formats and limitations; Example use cases; Tool facts; Frequently asked questions; Related tools). The reel's model is one H2 as the main section; this site deliberately uses H2s as section labels. Recorded as a measured difference, not a defect — no heading change is made on the guideline alone.
- H3 — hierarchy is H1 → 6 H2s → H3 related-tool names (4 per page). PASS as designed; it differs from the reel's model (reel: H3 for all other sub-sections; site: H3 for related tool names only).
- URL — PASS. All 21 slugs are short, descriptive keyword slugs with no IDs or parameters.
- Meta description — 21 of 21 in the 150–160 range (re-measured 2026-11-09, patch 040; was 0 of 21, lengths 95–141). Measured lengths now run 150–160 characters (shortest: instagram-bio-generator and tiktok-caption-generator, 150; longest: youtube-description-generator, tiktok-hashtag-generator, image-resizer and word-counter, 160). Every added sentence comes from the tool's own page content (how-to, formats, FAQs) — no invented claims, no invented numbers. The validator requires ≥ 40 characters and uniqueness, which all 21 meet. Open item 10 — closed 2026-11-09 by patch 040.
- Internal linking — PASS. Every tool page links to 4 related tool pages (validator-checked, 0 broken), plus breadcrumbs and the shared nav; patch 036 closed the no-JavaScript gap. For this site the tool pages are the money pages (the AdSense inventory), so the related-tools block serves that role.
- Image optimization — NOT APPLICABLE to current pages. The only site image is favicon.svg; there are no content images and no og:image (verified reel 5, re-confirmed 2026-11-09: frontend/public/ holds only favicon.svg). WebP-always is recorded here as the rule for any future content or og:image. User-upload previews are client-side, not site assets; their alt text is descriptive (verified reel 5).

Honest caveats: the reel shows no traffic data and no Search Console screenshots — its slides are illustrative mockups (placeholder domain "yoursite.com", mock code snippets), so there is no demo-data caveat to carry beyond that. The end card repeats the creator's "100 sites ranked" claim (same claim as reel 7), unverified by us. The reel promotes his free SEO course on every frame and points to the full video on YouTube, which was not reviewed here. The under-60 title and 150–160 description figures are the creator's guidelines: Google truncates long titles and shows roughly 150–160-character snippets, but neither figure is a ranking rule, and the meta description does not affect ranking — the reel itself says so. Nothing in this section claims a ranking, traffic or indexing outcome.

## AI-slop design audit — the Hallmark tells, measured (reel 17, 2026-11-09)

Method (from the "Ugly AI generated websites?" reel, aiwithdivyam, 2026-11-06): AI coding assistants fall back on the same design defaults — purple gradients, repetitive identical cards, oversized headings, Inter font, bounce-on-hover, decorative emoji — and the Hallmark skill (Nutlope/hallmark, MIT licence, usehallmark.com; for Claude Code, Codex, Cursor and OpenCode) runs 57 "slop-test gates" plus a self-critique pass against those tells, with generate / audit / redesign / study commands and 50 design themes. The application here is a measured check of each tell against this site's real CSS and JSX, counted 2026-11-09.

- Purple gradients — PASS. Zero purple or violet anywhere in frontend/src (no "purple", "violet", #8b5cf6, #a855f7 or #7c3aed in any .css, .jsx or .js file). The hero gradient is dark green (#176B58 → #102A43) with gold (232,168,56) and green (58,185,141) radial glows — deliberate brand colours, not the purple-gradient cliché. The only gradients on the site are the hero's.
- Inter font — HIT (1 of 6 tells). The body font stack is Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif (frontend/src/styles/global.css:7), and Inter is one of Hallmark's named default tells. Recorded as a measured hit, not a forced fix: changing the primary font is a design decision for the owner, and Inter with system fallbacks is a standard UI choice. Open item 11.
- Oversized headings — PASS (measured). The hero H1 is 2.9rem on desktop and 1.9rem on mobile (global.css:23,99) — a normal hero range, not the extreme oversized AI-hero size.
- Repetitive identical cards — MEASURED AS DESIGNED. The 21 tool cards sit in a uniform auto-fill grid (minmax 240px, global.css:47) — that is the directory pattern, and each card carries its own icon chip, name and copy. Hallmark's gate targets identical-card rows on a landing page; a uniform directory grid is the correct UX for this site, so no change is made.
- Hover lift — PASS (measured). Card hover is translateY(-3px) with a 0.15s ease transition and a soft shadow (global.css:48–49) — a subtle lift, not the bounce-on-hover tell. Buttons lift 1px.
- Decorative emoji — PASS (measured). The only non-text glyphs in the UI are ✦ (hero badge, Home.jsx) and ✓ / ✗ check marks (YoutubeWorkflow.jsx, Aeo.jsx) — functional marks, not decorative emoji.

Honest caveats: the reel's "48,000+ stars" claim is unverified — the latest verified figure found is ~41,408 stars on 29 October 2026 (other late-October sources show 33.8k–43.8k), so the 48k figure is not adopted here. Stars measure attention, not outcomes; no independent study is cited that Hallmark-built pages convert better or are judged more trustworthy. Hallmark emits HTML + CSS, not production React components, so the skill cannot build this site's pages directly — its audit and redesign commands are the applicable part, and any AI-assisted prototype still falls under the reel-12 rebuild-to-standards rule (docs/ROADMAP.md). The reel's install is DM-gated (repo name and setup guide offered by DM); no DM was sent and no install was performed — the skill was verified from its public repo page and independent write-ups instead. Nothing in this section claims a ranking, traffic or indexing outcome.

## Question-query mining — the GSC regex filter (reel 19, 2026-11-15)

Method (from the "Google Hack #01" reel, Tech.vision24, 2026-11-13): in Google Search Console, Performance → Search results → + Add filter → Query → Custom (regex) → Matches regex, paste a question-word pattern, and the Queries table shows only question queries — the exact questions people search, instead of guessed topics. The reel gets the pattern from ChatGPT or Claude with the prompt "Create a regex that filters Search Console queries to only questions". The pattern as shown on screen (read from the video frame):

`^(who|what|why|how|when|where|which|can|does|do|is|are|should|will|could|would)\b`

How it works: `^` anchors to the start of the query, the group lists the question words, `\b` keeps the match to whole words (so "how" does not match "however"). Search Console uses RE2 syntax, matches partially and ignores case by default; the pattern uses no lookarounds or backreferences, so it is valid RE2. Verified 2026-11-15: the pattern was tested against 12 sample queries and matched exactly the question queries ("how to start a blog", "what is a backlink", do/does/should questions) and none of the non-question ones. Google's own June 2021 Search Central post suggested `what|how|when|why` for queries an FAQ could answer — the same idea with a shorter list.

Rule for this site: a question query from this filter is a candidate FAQ for the matching tool page ONLY through the patch pipeline — real GSC query with its clicks, impressions, CTR and position, one patch per page, answer true of the tool. A question that matches no tool page gets no page and no forced content. The filter complements the daily check's striking-distance pass (position 5–20, 0 clicks) and CTR step; it does not replace them. Proposed: add the filter as a step in the daily GSC check (parent decision — the cron body is parent-owned). Open item 13.

Measured status for this site (2026-11-15): the filter returns nothing today. All 8 current GSC queries (Last 28 days to 2026-11-14, 0 clicks, 11 impressions: "image compressor free online", "compress image online tool", "online image compressor", "image compression free online", "photo compressor free online", "free photo compress", "photo compressor online", "free online image compressor") are non-question queries — none starts with a question word, confirmed by testing the pattern against all eight. So no FAQ edit results from this reel today. Re-run the filter when the query list grows.

Honest caveats: the reel opens with a Shark Tank India pitch clip — the "100Cr Business" overlay and the ₹14.2 crore (last 3 months) / ₹1.6 crore average revenue figures are from that TV pitch, unverified by us, and they are about that founder's business, not SEO results. The Search Console screenshots are mockups/demo data (0.8K clicks / 19K impressions; "how to start a blog" 980 clicks / 21.5K impressions; "what is a backlink" 640 / 11.2K) — not a real property's data and not this site's. "Rank #1 on Google" in the overlay is a marketing claim, not a guarantee: the filter reveals question queries, it does not rank pages. The pattern only catches questions that START with a question word — a question phrased later in the query ("image compressor how to use") is missed, so the filter undercounts questions. The reel shows no course pitch, affiliate link or DM gate — the regex is shown on screen in full. Nothing in this section claims a ranking, traffic or indexing outcome.

## Multi-agent AI SEO audit — claude-seo, re-verified (reel 20, 2026-11-26)

Method (from the "APNI WEBSITE KA DEEP SEO AUDIT FREE MEIN?" reel, AH Digital Studio, 2026-11-25): install the AgriciDaniel/claude-seo repo in Muse, give it the site URL, and 15–20 sub-agents audit the site in parallel — technical SEO, content quality, structured data, AI search (GEO), local SEO, e-commerce — then a complete audit report (PDF) is produced; feed the report and the site files back to the AI model, have it fix the gaps, and redeploy.

Repo verified live 2026-11-26 (github.com/AgriciDaniel/claude-seo): public, MIT licence, created 2026-02-07, 32,562 stars, 3,963 forks, 768 commits, 35 releases. About line: "Universal SEO skill for Claude Code. 26 sub-skills + 19 sub-agents covering technical SEO, E-E-A-T, schema, GEO/AEO, agent readiness (Lighthouse Agentic Browsing, WebMCP, llms.txt), backlinks, local SEO, e-commerce, international SEO, Google APIs, and PDF/Excel reporting. 9 optional extensions for live SEO data." Install (inside Claude Code 1.0.33 or newer): `/plugin marketplace add AgriciDaniel/claude-seo`, `/plugin install claude-seo@agricidaniel-claude-seo`, `/seo setup`. A full audit runs 10–15 minutes with up to 17 agents in parallel; reports are saved as Markdown, and `/seo google report` turns them into a polished PDF. Commands include /seo audit, /seo technical, /seo content, /seo schema, /seo geo, /seo agentic, /seo backlinks, /seo local, /seo ecommerce.

Measured status for this site (2026-11-26): the same repo was already verified for reel 2 (2026-11-06, vikasBuildsApp) and the conclusion then was no patch — this site already has its own Phase 5 SEO Intelligence engine (deterministic audit, 11 modules, /seo dashboard) covering technical SEO, content quality, structured data and GEO. That conclusion was never written into this document; it is recorded here now. The one audit dimension the repo covers that this site's own audit does NOT check is agent readiness (`/seo agentic`: Lighthouse Agentic Browsing score, AI-agent access, llms.txt, Markdown page versions, WebMCP). Measured against it:
- llms.txt — live (37 lines, GitHub main 2026-11-26): all 54 tools listed by name, plus key pages with URLs; only 4 of the 54 tool pages are linked. Per-tool URLs are still missing — the same minor gap recorded in the 2026-11-10 full re-check. Open item 14.
- robots.txt — AI crawlers allowed: User-agent: * / Allow: /, with no AI-bot disallow anywhere (no GPTBot line — covered by the wildcard). PASS.
- Markdown versions of tool pages — none exist. Pages are prerendered HTML; no .md equivalents are generated. Recorded as a gap, not a fix: adding a Markdown mirror of 54 tool pages is a new build surface and an owner decision. Open item 14.
- WebMCP — not applicable. The site has no MCP server or endpoint (static frontend + a REST Workers API); there is nothing for an agent to connect to over MCP. Not a gap.

Why it is not installed here: claude-seo is a plugin for Claude Code — it needs Claude Code 1.0.33+ and a Claude Code plan to run. This project is built and maintained in Muse, not Claude Code, and its own deterministic audit engine already exists. Installing a Claude Code plugin into this workflow is not applicable; the repo is recorded as a reference method, not adopted.

Honest caveats: the repo's own copy disagrees with itself on size — the About line says 26 sub-skills + 19 sub-agents while the README body says 29 sub-skills and 20 specialist agents (up to 17 in parallel). The reel's spoken "15–20 sub-agents" sits inside that range, so it is not adopted as an exact figure. "Free" in the reel means the repo is free and open-source (MIT) — running it still needs a Claude Code plan, which the reel does not mention. The PDF is not the audit's default output — audits save as Markdown and only `/seo google report` produces a PDF, so the reel's "audit gives a PDF" is shorthand. The video shows the install running in Muse ("Install claude-seo repo on VM", "Running claude-seo install script") but shows no audit running, no findings and no PDF on screen — the audit outcome is promised, not demonstrated. The repo's "Real results" (its own site: 10.8K Search Console clicks in its first 12 weeks, 99 mobile PageSpeed) is the project's own self-reported screenshot, unverified by us. Its pricing table's $106,500 agency-year comparison is labelled "illustrative" by the repo itself. The video's star/fork figures on screen (32.3k stars, 3.9k forks) match the live counts above. Nothing in this section claims a ranking, traffic or indexing outcome.

## December 2026 core update — preannounced; freeze-and-measure posture (reel 21, 2026-11-26)

Method (from the "Google Dec Update is preannounced. Be ready for it." reel, Ghulam Ali - GM, 2026-11-26): Google pre-announced the December 2026 core update before December arrived; while the update rolls out, make no hard and fast changes to the site; sit calmly and watch what happens; after the rollout completes, audit the site and assess the situation.

Verified — primary source (Google Search Status Dashboard, incident AXrqxXXdtSjj3672ux7X, checked 2026-11-26): incident began 2026-11-24 07:02 US/Pacific; at 07:03 PST Google "Preannounced the December 2026 core update, which focuses on multiple improvements to how our systems understand and rank relevant content (including for longer and more complex questions), as well as improving personalized results for people who have personalization turned on. This core update applies to all locations and languages where Google Search is available, and our guidance about general core updates applies. This update is scheduled to be released in December 2026." The update is NOT live yet and Google has given no exact date (Search Engine Land: a Google spokesperson confirmed it is not live and not active, with no date yet). The November 2026 core update completed the same day, 24 Nov 2026 (reported by Search Engine Journal and Search Engine Roundtable). Google's core-update guidance: wait at least seven days after an update concludes, then compare that week with the week preceding the rollout's initiation.

Why this matters for this site: the update's stated focus — "longer and more complex questions" — is exactly the ground this site's question work stands on (question-query mining, patch 046; FAQ additions from real GSC queries, patches 048/049/052). A core update that re-ranks long questions can move this site's question-adjacent pages either way; that is a measurement question, not a reason to change content mid-rollout.

Baseline, pre-December-update (26 Nov 2026 evening GSC snapshot, hidden_files/gsc-performance-2026-11-26-evening.md — Last 28 days, Web): 2 clicks, 73 impressions, avg CTR 2.7%, avg position 46.2. Indexed 15, Not indexed 2. This is the number to compare against after the December rollout completes.

Site posture (recorded here; these are our rules, not Google's words): no hard or structural changes during the December rollout — no redesign, no slug or title overhaul, no mass FAQ rewrite. Routine daily striking-distance work (small FAQ additions from real GSC queries) continues — it is ordinary publishing, not a reaction to the rollout. After Google marks the rollout complete: wait at least a full week, then compare that week's GSC figures with the week before the rollout began, and only then decide whether any page needs a fix. Do not treat a mid-rollout dip as a penalty — a core update does not penalize a site; a drop means the page was reassessed against the updated systems.

Honest caveats on the reel: "instantly Google ko signal jayega that person is panicking" is the creator's own framing — Google says nothing about a "panic signal". What Google's guidance actually implies runs the other way: changes made mid-rollout make it harder to tell what caused a later movement, so waiting keeps the measurement clean. "If you get penalize otherwise happy to go" is imprecise — a core update does not penalize a site. "Chaar din baaki hai" (26 Nov to December) is correct: 4 days of November remained. The video is talking-head only (frames r001–r007 carry one burned-in overlay, "Breaking: Dec 2026 Google update preanounced"); no dashboard, screenshot or data is shown on screen — the pre-announcement itself was verified from Google's own dashboard, not from the video. Nothing in this section claims a ranking, traffic or indexing outcome.

## Meta Business setup — Business Portfolio vs Business Suite, verified (TikTok 01, 2026-11-30)

Method (from the "How To Setup Meta Business Portfolio, Meta Business Suite & Ad Account" TikTok, @kashifaliceo, 2026-11-28): a 12-minute Urdu walkthrough of the Meta advertising stack — a diagram of Business Portfolio vs Business Suite, then live in Business Suite showing a Facebook Page, the ad-account verification alert, and Portfolio Settings (Pages, Datasets & pixels, Threads accounts). No subtitles exist on the video, so the content was reconstructed from 48 frames plus the caption — no transcript was available.

Verified — Meta's own structure, checked 2026-11-30 against Meta Help Center pages as cited by current (November 2026) guides: Business Manager was renamed "business portfolio" in 2024. A business portfolio is the container — it holds Pages, Instagram accounts, Threads accounts, ad accounts, catalogs, pixels/datasets, domains, and the people and permissions for them, managed in Settings inside Meta Business Suite. Meta Business Suite is the day-to-day work tool — posting and scheduling, a unified inbox (Facebook, Messenger, Instagram, WhatsApp), insights, and simple ads — free to use, at business.facebook.com, and it needs a business portfolio before it can be used. The video's diagram matches this split: the Portfolio tree holds Page, Instagram, WhatsApp, Ad Account, Meta Pixel and website domain; the Suite tree holds Page, Instagram, WhatsApp, Post/Schedule, Inbox/Comments and Insights. The video's own Business Suite alert (28 Nov 2026) reads: "Verify your ad account to keep running ads. Starting soon, ad accounts will need to be verified in order to run new ads. Verification is free and takes just a few steps." That alert is real in substance — Meta has been rolling out advertiser + payer (beneficiary) verification since September 2026 with per-account deadlines, and unverified accounts may have ad performance limited or ads paused; Meta said it wants verified advertisers to drive 90% of its ad revenue by the end of 2026 (announced 11 March 2026). Datasets & pixels: Events Manager datasets receive events from the Meta Pixel and the Conversions API — the video shows a "Store Bundle Pixel" dataset receiving events through both.

Honest caveats on the video: the diagram draws Business Suite as a parallel container with its own tree (Page / Instagram / WhatsApp under Suite) — that is misleading, because the Suite owns no assets; the portfolio owns them and the Suite is the work surface over the same assets. The video shows setup only — no ad campaign is created or run in Ads Manager in the sampled frames, so "Meta Ads chalana" (running ads) is the goal while the video covers the setup half. The "ClickCreative" mark in the corner is the creator's own brand, not Meta's. Nothing in this section claims a ranking, traffic or indexing outcome.

Why this matters for this site: the audience is creators, and creators who promote their content run Meta ads — but the site has no Meta-ads content at all today. The setup method is recorded here, and the matching tool idea is recorded as a Stage 2 candidate (Meta Ads Setup Checklist, futureTools.js) — checklist only, no ad spend, no API. No tool page is built by this patch. Owner note: the verification alert is directly relevant to the owner's own Meta ad accounts — check them for verification notices, since deadlines are per-account.

## AI-scheduled daily blog — personal-brand course, evaluated, not adopted (YouTube 01, 2026-12-02)

Method (from "How to Build a Personal Brand Website With AI (Full Course)", Kunaal Naik | AI Agents, uploaded 22 Nov 2026, 41.3 min): a recording of a live "AI agent accelerator weekly flow" session. Collect everything about yourself — LinkedIn profile (Resources → Save to PDF), resume, and an extract of your own ChatGPT/Claude chat history — into an "about me" folder; give Claude Cowork the goal "create a personal brand website based on all the information available in about me folder" and ask it to extract and summarise what belongs on the site; then give it three sample personal-brand sites as reference (Dan Koe, Dan Martell, Seth Godin — few-shot prompting: "give it what good looks like"), let it screenshot them, pull the patterns, and build an index.html; create free Vercel and GitHub accounts; connect Vercel to Claude via Connectors and ask Claude to deploy — sandbox (private demo) first, production on request ("deploy this on Vercel to production"); make changes by dropping a new file (e.g. a photo) in the folder and asking for a redeploy; add a custom domain from the Vercel project dashboard (the domain itself must be purchased); finally delegate the blog — ask Claude to add a blog section and schedule daily 11 AM research that publishes one short post a day with title, content and sources.

Verified — checked 2026-12-02 against the vendors' own docs: Vercel Hobby is $0 (100 GB Fast Data Transfer, 1M function invocations, 100 deployments/day, 50 domains per project, 1 concurrent build) BUT it is for personal, non-commercial projects only — a site that earns from AdSense or affiliates is commercial use, which Hobby forbids. The Vercel MCP server is real (mcp.vercel.com, OAuth; `deploy_to_vercel` since July 2026, verified from Vercel's changelog) and Claude connects to it as a custom connector — but custom connectors in claude.ai / Cowork need a Claude Pro, Max, Team or Enterprise plan, not the free plan. Claude scheduled tasks are real (Claude Cowork scheduled tasks and Claude Code cloud scheduled tasks, formerly "routines"; they run on Anthropic's cloud on the chosen cadence even with the laptop closed — Anthropic support, updated 2 Dec 2026) — but they are on paid plans only, starting at Claude Pro $20/month (5 routines/day on Pro), and are NOT on the Free plan. Attaching a custom domain in Vercel costs nothing on Hobby; the domain itself must be bought — the video says this on screen. GitHub Free is real (unlimited public repos, Pages) but GitHub plays almost no role in the shown workflow: no git push is shown anywhere; the site deploys from local files through Claude into Vercel's MCP, not through a GitHub → Vercel integration.

Honest caveats on the video: the description's first line is a paid masterclass link (learn.datasciencemasterminds.com) and the close tells viewers to sell this exact service to executives and founders for $200–500 "so you recover the fees that you paid us" — the video is partly a lead magnet, not a neutral tutorial. The "$3,000–4,000 corporate training deal closed because ChatGPT surfaced my website" is an unverifiable anecdote, not evidence the method ranks a site. The daily blog loop is demonstrated once — one post is written live and a schedule is created — but no second day's autonomous publish is shown, so the loop is shown starting, not proven running. The auto-captions garble product names throughout (Vercel → "versal", Claude → "Cloud", Cowork → "co-work"); the method above was reconstructed from the captions plus the frames, which show the real screens (incognito Google search, the hand-drawn index.html → Cowork → Vercel diagram with sandbox/production stages, the Vercel project dashboard with its custom-domain card, and Claude Cowork with the deployed site). The video had 357 views and 4 likes at download — a small audience for a "Full Course". Nothing in this section claims a ranking, traffic or indexing outcome.

Why this is not adopted for this site: (1) It is not free — the daily-post step needs Claude Pro at $20/month, and this project is free-only unless the owner approves a budget. (2) Autonomous publishing conflicts with this site's own AI-content gate (patch 035, open item 8) and the Phase 5 rule that AI drafts save as "pending approval" and are never auto-published. (3) The December core-update freeze (open item 15) allows routine FAQ work only — daily AI-generated posts during a core-update rollout are the opposite of that posture, and a new article would also add a sitemap URL (89 → 90), which is beyond FAQ-only work. (4) Vercel is not in this site's stack (GitHub Pages canonical + Cloudflare Pages, final stack), and Vercel Hobby's non-commercial term would be breached by an AdSense-earning site anyway. (5) The custom-domain chapter adds nothing new — it is already an owner decision (patch 042 item 5), and on this stack a domain attaches in Cloudflare/Pages settings, not in Vercel. (6) The "Google your name" presence check is already covered by the daily GSC check, which tracks the brand query "creatortoolbox" (position 10.0 on 2 Dec 2026); turning it into a tool would need a search API, and SERP scraping is forbidden by the roadmap. Recorded as open item 17: revisit only after the December rollout completes + 7 days, only with a paid Claude plan, and only with a human review step kept in front of every post.

## Patch 050 — PDF toolkit (2026-11-23)

Thirteen PDF tools added (merge, split, compress, rotate, images-to-PDF,
PDF-to-images, PDF-to-text, watermark, add page numbers, sign, PDF-to-Word
text-based, OCR PDF & images, HTML-to-PDF) plus a PDF Tools category.
Site grows 41 → 54 tools, 6 → 7 categories, 75 → 89 public pages.
All processing is client-side (pdf-lib, PDF.js, Tesseract.js, docx,
html2pdf.js); nothing is uploaded. Honest limits are stated on each
page: the compressor re-saves with compressed streams (typical savings
0–20%, no image re-encoding); PDF to Word is text-based (layout not
rebuilt); Sign adds a visible signature image (not a certified digital
signature); OCR is English only and its engine downloads from a public
CDN on first use; encrypted PDFs cannot be opened (pdf-lib cannot
decrypt). No fake tool was built: unlock/decrypt and layout-perfect
Office conversion were explicitly deferred, not faked.

Rendered SEO/GSO/AEO audit (same engine as the 2026-11-10 homepage
audit — backend pageAudit/gsoAnalysis/aeoAnalysis against the
browser-rendered DOM of the production build; script
scripts/audit-pdf-pages.mjs, full results
docs/pdf-pages-audit-2026-11-23.json):

- All 13 tool pages: SEO 100, GSO 91–93, AEO 7/8. Averages across the
  13 tool pages + the category page: SEO 100, GSO 92.
- The one AEO check every tool page fails is "Direct answer early" —
  a known quirk of the audit tool: it takes the first paragraph from
  whitespace-collapsed body text, which has no paragraph breaks, so
  the "first paragraph" is the whole page text (>400 chars). The
  homepage scores 7/8 for the same reason. Not chased; the audit
  engine is backend code and out of scope for this patch.
- The /pdf-tools category page: SEO 100, GSO 92, AEO 3/8 — category
  pages carry no FAQ/examples/table by design (same as the other six
  categories), so the AEO content checks do not apply to them.
- Two defects found by the audit and fixed before deploy: the OCR
  page title rendered at 61 characters (the "&" counts as "&amp;" in
  the audit — "(Tesseract)" dropped from the title) and the HTML to
  PDF sample invoice contained an <h1> (changed to <h2> — one H1 per
  page restored).
- All 13 tool descriptions measure 150–160 characters; all rendered
  titles measure 60 or under; 5 real FAQs per page with FAQPage
  JSON-LD; sitemap 89 URLs, metadata/links 0 errors; tests 78/78
  (unit+security+SEO 51, backend 22, e2e 5); functional browser smoke
  19/19 (merge/split/text-extraction/compress exercised end to end
  with real files, zero console errors).
