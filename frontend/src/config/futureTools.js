// 43 FUTURE tools — Stage 2/3 CANDIDATES ONLY. Do not build them in Stage 1,
// do not list them as working tools, and do not create pages for them.
// Priority after the 21 launch tools are stable: SEO tools first, then developer tools.
// Built 2026-11-10 and removed from this list: Percentage Calculator,
// Age Calculator, BMI Calculator, Loan/EMI Calculator, Unit Converter.
// Built 2026-11-23 (patch 050) and removed from this list: PDF Merger,
// PDF Splitter, PDF to Text (plus 10 more PDF tools built the same day).
// Built 2026-12-05 and removed from this list: Website Audit (SiteCheck) —
// now a public tool at /tools/site-check (see frontend/src/tools/seo/).
// Built 2026-12-05 and added as public tools (Cycle 3 Top 5): AccessCheck
// (/tools/access-check), Resume ATS Checker (/tools/resume-ats-checker),
// CSV Data Cleaner (/tools/csv-data-cleaner), YouTube Title and Description
// Analyzer (/tools/youtube-title-description-analyzer), Privacy Policy and
// Terms Generator (/tools/privacy-policy-terms-generator).
// Each entry: name, pillar, stage ("2" or "3"), note.
export const FUTURE_TOOLS = [
  // SEO tools (priority)
  { name: "Keyword Research Tool", pillar: "seo-intelligence", stage: "2", note: "Free Google research methods; never invent search volume." },
  { name: "Meta Tag Generator", pillar: "seo-intelligence", stage: "2", note: "Title/description/OG preview." },
  { name: "Robots.txt Generator", pillar: "seo-intelligence", stage: "2", note: "Rule builder with validation." },
  { name: "XML Sitemap Generator", pillar: "seo-intelligence", stage: "2", note: "From a URL list." },
  { name: "Page Speed Checker", pillar: "seo-intelligence", stage: "2", note: "Needs backend fetch; show real measured data only." },
  { name: "Backlink Checker (basic)", pillar: "seo-intelligence", stage: "3", note: "Depends on a free data source; do not invent links." },
  { name: "SERP Preview Tool", pillar: "seo-intelligence", stage: "2", note: "Google result preview." },
  { name: "Schema Markup Generator", pillar: "seo-intelligence", stage: "2", note: "JSON-LD builder, validated output." },
  { name: "Keyword Density Checker", pillar: "seo-intelligence", stage: "2", note: "Local text analysis." },
  // Developer tools (priority)
  { name: "JSON Formatter", pillar: "productivity-developer-tools", stage: "2", note: "Validate + pretty-print, local only." },
  { name: "HTML/CSS Formatter", pillar: "productivity-developer-tools", stage: "2", note: "Local formatting." },
  { name: "Base64 Encoder/Decoder", pillar: "productivity-developer-tools", stage: "2", note: "Local only." },
  { name: "URL Encoder/Decoder", pillar: "productivity-developer-tools", stage: "2", note: "Local only." },
  { name: "UUID Generator", pillar: "productivity-developer-tools", stage: "2", note: "Crypto-random, local." },
  { name: "Password Generator", pillar: "productivity-developer-tools", stage: "2", note: "Local only; never store." },
  { name: "Regex Tester", pillar: "productivity-developer-tools", stage: "2", note: "Local test bench." },
  { name: "Markdown Converter", pillar: "productivity-developer-tools", stage: "2", note: "Markdown to HTML preview." },
  { name: "Color Palette Generator", pillar: "file-media-tools", stage: "2", note: "Harmony rules + copy hex." },
  { name: "QR Code Generator", pillar: "file-media-tools", stage: "2", note: "Local generation." },
  // Image / file tools
  { name: "Image Metadata Viewer", pillar: "file-media-tools", stage: "2", note: "EXIF read, local only." },
  { name: "WebP Converter", pillar: "file-media-tools", stage: "2", note: "Canvas-based, local." },
  { name: "Image Cropper", pillar: "file-media-tools", stage: "2", note: "Local canvas crop." },
  { name: "Barcode Generator", pillar: "file-media-tools", stage: "3", note: "Local generation." },
  { name: "Currency Converter (rates note)", pillar: "productivity-developer-tools", stage: "3", note: "Needs a rates source; label the source and date." },
  { name: "Pomodoro Timer", pillar: "ai-productivity", stage: "3", note: "Local timer." },
  { name: "Lorem Ipsum Generator", pillar: "creator-tools", stage: "2", note: "Local text generation." },
  { name: "Hashtag Generator (X/Twitter)", pillar: "creator-tools", stage: "3", note: "Template-based, labelled." },
  { name: "Meta Ads Setup Checklist", pillar: "creator-tools", stage: "2", note: "Portfolio → Page → Instagram link → Ad account → Pixel → verification steps. Checklist only; no ad spend, no API." },
  { name: "LinkedIn Post Generator", pillar: "creator-tools", stage: "3", note: "Template-based, labelled." },
  { name: "Facebook Caption Generator", pillar: "creator-tools", stage: "3", note: "Template-based, labelled." },
  { name: "Pinterest Description Generator", pillar: "creator-tools", stage: "3", note: "Template-based, labelled." },
  { name: "Email Subject Line Generator", pillar: "creator-tools", stage: "3", note: "Template-based, labelled." },
  { name: "Slogan Generator", pillar: "creator-tools", stage: "3", note: "Template-based, labelled." },
  { name: "Name Generator (brand/channel)", pillar: "creator-tools", stage: "3", note: "Template-based, labelled." },
  { name: "Poll/Quiz Maker (basic)", pillar: "ai-productivity", stage: "3", note: "Local only." },
  { name: "Resume Word Checker", pillar: "productivity-developer-tools", stage: "3", note: "Local text analysis." },
  { name: "Plagiarism-style Similarity Checker (local)", pillar: "productivity-developer-tools", stage: "3", note: "Compares two pasted texts only; never claim plagiarism detection." },
  { name: "Reading Time Calculator", pillar: "productivity-developer-tools", stage: "2", note: "Fold into Word Counter or standalone." },
  { name: "Character Counter (standalone)", pillar: "productivity-developer-tools", stage: "2", note: "Fold into Word Counter or standalone." },
  { name: "Stopwatch & Countdown", pillar: "productivity-developer-tools", stage: "3", note: "Local timers." },
  { name: "AI Writing Assistant (labelled)", pillar: "ai-productivity", stage: "3", note: "Only via the NVIDIA backend when it exists; label AI output clearly." },
  { name: "Website Section Templates (AI-assisted guide)", pillar: "ai-productivity", stage: "3", note: "Candidate only. Curated section templates + prompts for Claude/Cursor-style tools; never claim the site builds websites. Blog topic first — owner decides." }
];
