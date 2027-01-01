import { GUIDES } from "./guides.js";

// SINGLE SOURCE OF TRUTH for all tools, categories, slugs, SEO metadata,
// FAQs and related tools. Routes, sitemap, navigation and internal links
// are all generated from this registry — do NOT hardcode tool lists elsewhere.
export const CATEGORIES = [
  { slug: "youtube-tools", path: "/youtube-tools", name: "YouTube Tools", icon: "Youtube", description: "Titles, descriptions, hashtags, tags, thumbnails and earnings estimates for YouTube creators." },
  { slug: "instagram-tools", path: "/instagram-tools", name: "Instagram Tools", icon: "Instagram", description: "Captions, hashtags, bios and calculators for Instagram posts and profiles." },
  { slug: "tiktok-tools", path: "/tiktok-tools", name: "TikTok Tools", icon: "Music2", description: "Free TikTok tools in your browser: hook ideas, captions and hashtags for your videos — copy-ready, no sign-up, nothing uploaded." },
  { slug: "social-video-tools", path: "/social-video-tools", name: "Social Video Tools", icon: "Clapperboard", description: "Official links to download your own social videos, plus clean share links, IDs, YouTube thumbnails and embed codes. Free, in your browser." },
  { slug: "image-tools", path: "/image-tools", name: "Image Tools", icon: "Image", description: "Compress, resize and convert images, make QR codes and convert to WebP right in your browser — no upload needed." },
  { slug: "text-tools", path: "/text-tools", name: "Text Tools", icon: "Type", description: "Free text tools in your browser: count words, convert case, format JSON, generate passwords, clean CSV data and check a CV. No sign-up." },
  { slug: "calculator-tools", path: "/calculator-tools", name: "Calculator Tools", icon: "Calculator", description: "Free everyday calculators — percentages, age, BMI, loan EMI and unit conversion — that run in your browser with the formula shown." },
  { slug: "pdf-tools", path: "/pdf-tools", name: "PDF Tools", icon: "FileText", description: "Merge, split, compress, rotate, watermark, sign and convert PDF files in your browser — free, no sign-up, and nothing is ever uploaded to a server." },
  { slug: "seo-tools", path: "/seo-tools", name: "SEO Tools", icon: "Search", description: "Free SEO tools for your website — a small SEO toolbox to audit a page, check accessibility and generate meta tags, right in your browser." }
];

export const TOOLS = [
  {
    slug: "youtube-title-generator", name: "YouTube Title Generator", category: "youtube-tools",
    title: "Free YouTube Title Generator Online",
    description: "Generate catchy YouTube video titles and title ideas from your topic using proven templates — how-to, list, curiosity or question. Free, instant, no sign-up.",
    keywords: "youtube title generator, video title ideas, catchy youtube titles, youtube video title generator, youtube title ideas",
    howTo: ["Enter your video topic or main keyword.", "Pick a style (how-to, list, curiosity or question).", "Click Generate Titles.", "Copy your favourite title and tweak it to fit your video."],
    formats: "Text output. Copy any title to your clipboard. No file upload.",
    examples: ["Topic: budget travel in Pakistan → “7 Budget Travel Mistakes in Pakistan (I Learned the Hard Way)”", "Topic: sourdough for beginners → “Sourdough for Beginners: Your First Loaf in 5 Simple Steps”"],
    faqs: [
      { q: "Does this tool use AI?", a: "No. This generator uses hand-written templates, not AI. That keeps it free, instant and private — your topic never leaves your browser." },
      { q: "Will these titles guarantee more views?", a: "No title can guarantee views. A good title helps people click, but the video itself has to deliver on the promise." },
      { q: "Is the tool free?", a: "Yes, completely free with no sign-up." },
      { q: "Is my topic uploaded to a server?", a: "No. Title generation runs locally in your browser." },
      { q: "What makes a good YouTube title?", a: "A good title is specific, puts the main keyword near the front, and promises one clear benefit. Aim for around 60–70 characters so it is not cut off in search results — YouTube allows 100 characters in the title field." },
      { q: "Where can I find video title ideas for my next video?", a: "Enter your topic here — this generator gives you video title ideas in four styles (how-to, list, curiosity or question) that you can copy and adapt to fit your video." },
      { q: "Is this a YouTube video title generator?", a: "Yes. It turns your topic into catchy YouTube titles and YouTube title ideas using hand-written templates — free, instant and private, with nothing uploaded to a server." }
    ],
    // Contextual in-body links to related tools (patch 097).
    contextLinks: [
      { slug: "youtube-thumbnail-resizer", anchor: "free thumbnail resizer", before: "Title and thumbnail work as one unit, so after picking a title, fit the artwork with the ", after: " before you upload." },
    ],
    related: ["youtube-description-generator", "youtube-hashtag-generator", "youtube-tag-generator", "youtube-shorts-title-generator"]
  },
  {
    slug: "youtube-description-generator", name: "YouTube Description Generator", category: "youtube-tools",
    title: "Free YouTube Description Generator Online",
    description: "Create a structured YouTube video description from a template — hook, summary, timestamps and call to action. Paste it into YouTube Studio and adjust the links.",
    keywords: "youtube description generator, video description template, youtube description template, youtube video description",
    howTo: ["Enter your video title and topic.", "Add 2–3 key points your video covers.", "Click Generate Description.", "Copy it into YouTube Studio and adjust the links."],
    formats: "Text output, ready to paste into YouTube Studio.",
    examples: ["A how-to video description with a clear first line, because YouTube shows only the first 1–2 lines in search.", "A vlog description with timestamps and social links placeholders."],
    faqs: [
      { q: "Does this tool use AI?", a: "No. It uses templates, not AI. Your input stays in your browser." },
      { q: "What should the first line of a description say?", a: "Put the most important words first — the topic and the benefit — because only the first lines show in search results." },
      { q: "Can I add my own links?", a: "Yes. The template leaves placeholders for links; replace them with your own before publishing." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "How long can a YouTube description be?", a: "YouTube allows up to 5,000 characters. Only the first 1–2 lines (about 150 characters) show in search results, so put the topic and the benefit first." },
      { q: "Can I use this as a YouTube description template?", a: "Yes. This tool works as a YouTube description template and a video description template in one — it gives you a structured layout with a hook, summary, timestamps placeholder and call to action that you can reuse for every video." }
    ],
    // Contextual in-body links to related tools (patch 097).
    contextLinks: [
      { slug: "word-counter", anchor: "word counter", before: "Descriptions have a character limit, so run the finished text through the ", after: " to count characters before pasting it into YouTube Studio." },
    ],
    related: ["youtube-title-generator", "youtube-hashtag-generator", "youtube-tag-generator", "word-counter"]
  },
  {
    slug: "youtube-hashtag-generator", name: "YouTube Hashtag Generator", category: "youtube-tools",
    title: "Free YouTube Hashtag Generator Online",
    description: "Generate relevant YouTube hashtags from your topic, ready to copy into your description. YouTube shows up to three by your title, so a few good ones beat a long list.",
    keywords: "youtube hashtag generator, youtube hashtags generator, hashtag generator youtube, hashtag generator for youtube, youtube hashtags, video hashtags, hashtags for youtube shorts, youtube hashtags to copy and paste",
    howTo: ["Enter your video topic.", "Click Generate Hashtags.", "Copy the hashtags and paste them into your description or title area."],
    formats: "Text output, ready to paste. YouTube shows up to three hashtags by your title; more than 60 on one video and it ignores all of them.",
    examples: ["Topic: home workout → #HomeWorkout #FitnessAtHome #NoEquipmentWorkout", "Topic: street food → #StreetFood #FoodVlog #Foodie"],
    faqs: [
      { q: "Does this tool use AI?", a: "No. Hashtags are matched from keyword templates, not AI." },
      { q: "How many hashtags should I use?", a: "Three to five relevant ones is a good number. YouTube shows up to three by your title, and if a video has more than 60 hashtags it ignores every one of them. Irrelevant hashtags do not help." },
      { q: "Do hashtags guarantee discovery?", a: "No. They help categorise a video, but titles, thumbnails and watch time matter far more." },
      { q: "Is my topic uploaded anywhere?", a: "No, everything runs locally in your browser." },
      { q: "Can I use these hashtags for YouTube Shorts?", a: "Yes. The same hashtags work for Shorts — keep them short and relevant to the video, and put the most important one first." },
      { q: "Where can I find YouTube hashtags to copy and paste?", a: "Right here — enter your topic and this tool generates video hashtags you can copy and paste into your description or title area. Keep them relevant to the video — three to five good ones is plenty." },
      { q: "How does this YouTube hashtags generator work?", a: "Enter your video topic and click Generate Hashtags. The tool builds copy-ready hashtags from hand-written templates — not AI — and nothing is uploaded. Three to five relevant ones is plenty; YouTube shows up to three by your title." },
      { q: "Should hashtags go in the title or the description?", a: "Either works, and both become clickable links. Most creators put them at the end of the description to keep the title clean — YouTube still shows up to three of them by the title. If you add one to the title itself, keep the title easy to read." }
    ],
    // Contextual in-body link to the tags tool (patch 109).
    contextLinks: [
      { slug: "youtube-tag-generator", anchor: "YouTube tag generator", before: "Hashtags are the visible labels viewers can click. The hidden keywords in YouTube Studio are a different field — use the ", after: " for those." },
    ],
    related: ["youtube-tag-generator", "youtube-title-generator", "instagram-hashtag-generator", "tiktok-hashtag-generator"]
  },
  {
    slug: "youtube-tag-generator", name: "YouTube Tag Generator", category: "youtube-tools",
    title: "Free YouTube Tag Generator Online",
    description: "Generate tag suggestions for your video's tags field, including broad, specific and long-tail variations. Copy the comma-separated list into YouTube Studio.",
    keywords: "youtube tag generator, youtube tags, video tags, youtube tags generator",
    howTo: ["Enter your main keyword or topic.", "Click Generate Tags.", "Copy the comma-separated tags into YouTube Studio."],
    formats: "Comma-separated text output.",
    examples: ["Keyword: drone photography → drone photography, drone shots, aerial photography tips", "Keyword: learn guitar → learn guitar, guitar for beginners, guitar lessons"],
    faqs: [
      { q: "Does this tool use AI?", a: "No. Tags are generated from keyword templates in your browser." },
      { q: "Do tags still matter on YouTube?", a: "They play a small role, mainly when viewers misspell a topic. Titles, descriptions and content matter much more." },
      { q: "How many tags should I add?", a: "A focused set of 10–20 relevant tags is enough. Stuffing hundreds of tags does not help." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "What is YouTube's tag character limit?", a: "The tags field holds 500 characters in total, commas included. This generator returns a comma-separated list — paste it into YouTube Studio and trim the least relevant tags if you run over the limit." },
      { q: "What are YouTube tags, and how do I add video tags?", a: "YouTube tags are keywords in your video's tags field that help YouTube understand what the video is about. This YouTube tags generator suggests broad, specific and long-tail video tags — copy the comma-separated list into YouTube Studio." }
    ],
    related: ["youtube-hashtag-generator", "youtube-title-generator", "youtube-description-generator", "word-counter"]
  },
  {
    slug: "youtube-thumbnail-resizer", name: "YouTube Thumbnail Resizer", category: "youtube-tools",
    title: "Free YouTube Thumbnail Resizer (1280 × 720)",
    description: "Resize any image to 1280 × 720 pixels for a YouTube thumbnail. Choose fit or contain, then download — processed locally in your browser, nothing is uploaded.",
    keywords: "youtube thumbnail resizer, 1280x720 thumbnail, resize thumbnail, youtube thumbnail size, youtube thumbnail size converter, youtube thumbnail resize, youtube thumbnail size in px",
    howTo: ["Upload an image (JPG, PNG or WebP).", "Choose fit (cover) or contain (letterboxed).", "Click Resize Thumbnail.", "Download the 1280 × 720 image."],
    formats: "Input: JPG, PNG, WebP. Output: JPG or PNG at exactly 1280 × 720 px. File size limit: 20 MB.",
    examples: ["A phone photo resized to a crisp 1280 × 720 thumbnail.", "A wide screenshot fitted to thumbnail size without stretching."],
    faqs: [
      { q: "What image formats can I turn into a YouTube thumbnail?", a: "Upload a JPG, PNG or WebP image up to 20 MB. The tool outputs a JPG or PNG at exactly 1280 × 720 pixels, processed locally in your browser." },
      { q: "Is my image uploaded to a server?", a: "No. Resizing happens locally with the Canvas API. Your image never leaves your device." },
      { q: "What size does YouTube recommend?", a: "The standard YouTube thumbnail size is 1280 × 720 pixels (16:9). This tool resizes your image to a 1280x720 thumbnail at exactly that size, ready to upload." },
      { q: "Will the image be stretched?", a: "No. Cover mode crops the edges to fill the frame; contain mode keeps the whole image with padding." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "What is the maximum file size for a YouTube thumbnail?", a: "YouTube accepts thumbnails up to 2 MB, at least 640 pixels wide, in JPG, PNG, GIF or WebP. A 1280 × 720 JPG from this tool is usually well under that limit." },
      { q: "What does a YouTube thumbnail size converter do?", a: "A YouTube thumbnail size converter resizes your image to the 1280 × 720 pixels YouTube recommends for thumbnails. Upload a JPG, PNG or WebP image (up to 20 MB) and this tool converts it to exactly 1280 × 720, free with no sign-up, processed locally in your browser." },
      { q: "How does YouTube thumbnail resize work here?", a: "Upload a JPG, PNG or WebP image (up to 20 MB), choose fit (cover) or contain (letterboxed), and the tool resizes it to exactly 1280 × 720 pixels — the size YouTube recommends for thumbnails. Resizing happens locally in your browser, free with no sign-up." },
      { q: "What is the YouTube thumbnail size in px?", a: "The YouTube thumbnail size in px is 1280 × 720 pixels (16:9). This tool resizes your image to exactly 1280 × 720 — upload a JPG, PNG or WebP image (up to 20 MB), choose fit (cover) or contain (letterboxed), and download the resized thumbnail. Resizing happens locally in your browser, free with no sign-up." }
    ],
    contextLinks: [
      { slug: "video-link-toolkit", anchor: "Video Link Toolkit", before: "Need the thumbnail from an existing video link first? The ", after: " reads a YouTube link and gives you its thumbnail images, clean share link and embed code." },
    ],
    related: ["image-resizer", "image-compressor", "video-aspect-ratio-calculator", "jpg-to-png-converter", "video-link-toolkit"]
  },
  {
    slug: "video-aspect-ratio-calculator", name: "Video Aspect Ratio Calculator", category: "youtube-tools",
    title: "Free Video Aspect Ratio Calculator Online",
    description: "Calculate aspect ratios (16:9, 9:16, 1:1, 4:5, 4:3, 21:9) and the matching width or height for any video or image size. Enter one side or pick a preset ratio.",
    keywords: "aspect ratio calculator, video aspect ratio, 16:9 calculator, 9:16 calculator, 4:3 calculator, 21:9 calculator, image aspect ratio calculator",
    howTo: ["Enter a width and height, or pick a preset ratio.", "Enter one known side.", "The calculator works out the other side and the simplified ratio."],
    formats: "Numbers only. No files involved.",
    examples: ["1920 × 1080 → 16:9 widescreen (YouTube, desktop video).", "1080 × 1920 → 9:16 vertical (Shorts, Reels, TikTok).", "1080 × 1080 → 1:1 square feed post."],
    faqs: [
      { q: "What is an aspect ratio?", a: "It is the proportional relationship between width and height — for example 16:9 means 16 units wide for every 9 units tall." },
      { q: "Which ratio should I use for YouTube Shorts?", a: "9:16 vertical (1080 × 1920). For standard YouTube videos use 16:9 (1920 × 1080)." },
      { q: "Does the calculator upload anything?", a: "No. It is a plain calculation in your browser." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "How do I find the aspect ratio of an image?", a: "Enter the image's width and height and the calculator shows the simplified ratio — for example 1920 × 1080 becomes 16:9." },
      { q: "Does this work as a 16:9 calculator, or as an image aspect ratio calculator?", a: "Both. It works as a 16:9 calculator, a 9:16 calculator, a 4:3 calculator and a 21:9 calculator — enter a width and height, or pick a preset ratio, and it works out the other side and the simplified ratio for any video or image size." }
    ],
    // Contextual in-body links to related tools (patch 097).
    contextLinks: [
      { slug: "youtube-thumbnail-resizer", anchor: "thumbnail size converter", before: "Once you know the frame is 16:9, the ", after: " fits your image to the 1280 × 720 pixels YouTube recommends." },
    ],
    related: ["youtube-thumbnail-resizer", "instagram-post-size-calculator", "image-resizer", "youtube-earnings-calculator"]
  },
  {
    slug: "youtube-earnings-calculator", name: "YouTube Earnings Calculator", category: "youtube-tools",
    title: "Free YouTube Earnings Calculator (RPM)",
    description: "Estimate YouTube earnings from views and RPM. This is an estimate only — actual revenue depends on audience, niche, season and ads. Try $1, $3 and $8 RPM.",
    keywords: "youtube earnings calculator, youtube money calculator, youtube rpm calculator, how much does youtube pay per view, youtube pay per 1000 views",
    howTo: ["Enter your monthly views.", "Enter an RPM (revenue per 1,000 views) — try $1, $3 and $8 to see the range.", "Read the estimated monthly and yearly earnings."],
    formats: "Numbers only. Formula: estimated earnings = (views ÷ 1,000) × RPM.",
    examples: ["100,000 views at $3 RPM → about $300.", "1,000,000 views at $5 RPM → about $5,000. Both are estimates, not guarantees."],
    faqs: [
      { q: "Is this an exact earnings figure?", a: "No. It is an estimate. Real RPM varies by country, niche, advertiser demand and season, and YouTube takes a share." },
      { q: "What is RPM?", a: "Revenue per mille — the money a creator earns per 1,000 views after YouTube's share, roughly $1–$10 for most channels." },
      { q: "Does watch time or subscribers change the result?", a: "Yes, indirectly. Higher watch time and a valuable audience usually raise RPM, but this calculator only uses views and RPM." },
      { q: "Is my data stored?", a: "No. The calculation runs locally in your browser." },
      { q: "How much does YouTube pay per 1,000 views?", a: "That is your RPM — revenue per 1,000 views after YouTube's share. It varies by niche and audience country; roughly $1–$10 for most channels. Enter your own RPM from YouTube Studio for a better estimate." },
      { q: "What is the difference between CPM and RPM?", a: "CPM is what advertisers pay per 1,000 ad impressions. RPM is what you actually earn per 1,000 views after YouTube's 45% share — and RPM is the number this calculator uses." },
      { q: "How much does YouTube pay per view?", a: "YouTube does not pay a fixed amount per view — what you earn depends on your RPM, the money you earn per 1,000 views after YouTube's share. Use this YouTube money calculator to estimate your earnings from your views and RPM." },
      { q: "What is YouTube pay per 1000 views?", a: "YouTube pay per 1000 views is your RPM — revenue per 1,000 views after YouTube's share. Enter that RPM from YouTube Studio into this YouTube RPM calculator to estimate your monthly earnings." }
    ],
    related: ["video-aspect-ratio-calculator", "youtube-title-generator", "instagram-engagement-calculator", "youtube-shorts-title-generator"]
  },
  {
    slug: "youtube-shorts-title-generator", name: "YouTube Shorts Title Generator", category: "youtube-tools",
    title: "Free YouTube Shorts Title Generator Online",
    description: "Generate short, punchy titles for YouTube Shorts — under 60 characters where possible, built for vertical scrolling. Pick a style and copy your favourite.",
    keywords: "youtube shorts title generator, shorts title ideas, youtube shorts titles, youtube shorts title ideas",
    howTo: ["Enter your Shorts topic.", "Pick a style (hook, how-to or curiosity).", "Click Generate Titles.", "Copy a title under 60 characters if you can."],
    formats: "Text output. Titles aim for under 60 characters so they are not cut off on mobile.",
    examples: ["Topic: 30-second pasta → “30-Second Pasta? Yes, Really.”", "Topic: morning routine → “My 5-Minute Morning Routine”"],
    faqs: [
      { q: "Does this tool use AI?", a: "No. It uses templates, not AI, and runs entirely in your browser." },
      { q: "How long should a Shorts title be?", a: "Short — ideally under 60 characters — so it is fully visible on a phone screen." },
      { q: "Can I use these titles for TikTok or Reels too?", a: "Yes, the same short hook-style titles work on other short-video platforms." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "What makes a good Shorts title?", a: "Keep it short and front-load the subject — only the first 40–50 characters show in the Shorts feed on most phones. A hook, a number or a clear result works better than a joke with no topic in it." },
      { q: "Where can I find YouTube Shorts title ideas?", a: "Here — enter your Shorts topic and this tool generates Shorts title ideas and YouTube Shorts titles you can copy, all aiming for under 60 characters so they are not cut off on mobile." }
    ],
    related: ["youtube-title-generator", "tiktok-hook-generator", "tiktok-caption-generator", "youtube-hashtag-generator"]
  },
  {
    slug: "instagram-caption-generator", name: "Instagram Caption Generator", category: "instagram-tools",
    title: "Free Instagram Caption Generator Online",
    description: "Generate Instagram captions for posts and Reels from your topic and mood — short, funny, aesthetic or motivational — using templates, not AI. Copy one.",
    keywords: "instagram caption generator, instagram captions, caption ideas, captions for instagram, instagram reels caption",
    howTo: ["Enter your post topic.", "Pick a mood (aesthetic, funny, motivational or minimal).", "Click Generate Captions.", "Copy your favourite and add your own hashtags."],
    formats: "Text output. Captions are short enough for Instagram posts and Reels.",
    examples: ["Topic: golden hour photo, aesthetic mood → “Chasing light, collecting moments.”", "Topic: gym progress, motivational mood → “Small steps. Every single day.”"],
    faqs: [
      { q: "Does this tool use AI?", a: "No. Captions come from templates. Your topic never leaves your browser." },
      { q: "How long should an Instagram caption be?", a: "Short captions (under 125 characters) show fully in the feed; longer storytelling captions work when the photo needs context." },
      { q: "Are emojis included?", a: "Some templates include emojis. Remove or change any that do not fit your style." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "Can I use these captions for Reels?", a: "Yes. The same captions work for Reels — keep the hook in the first line, since only about the first 125 characters show before the “more” cut." },
      { q: "Where can I find caption ideas for Instagram?", a: "Use this generator to get caption ideas for posts and Reels — enter your topic, pick a mood, and copy the line that fits. These captions for Instagram work as an Instagram Reels caption too: keep the hook in the first line, since only about the first 125 characters show before the “more” cut." }
    ],
    // Contextual in-body links to related tools (patch 097).
    contextLinks: [
      { slug: "word-counter", anchor: "character counter", before: "Captions are cut off in the feed, so check the length with the ", after: " and trim the opening line if it runs long." },
    ],
    related: ["instagram-hashtag-generator", "instagram-bio-generator", "tiktok-caption-generator", "instagram-engagement-calculator"]
  },
  {
    slug: "instagram-hashtag-generator", name: "Instagram Hashtag Generator", category: "instagram-tools",
    title: "Free Instagram Hashtag Generator Online",
    description: "Generate relevant Instagram hashtags from your topic, mixing popular and niche tags so your post can be discovered. Copy the 5 that fit into your caption.",
    keywords: "instagram hashtag generator, instagram hashtags, instagram hashtags for reels, instagram hashtag limit",
    howTo: ["Enter your post topic.", "Click Generate Hashtags.", "Copy the 5 hashtags that fit your post best and paste them in your caption or first comment."],
    formats: "Text output. Instagram allows up to 5 hashtags per post — pick the 5 that fit your post best.",
    examples: ["Topic: travel photography → #TravelPhotography #Wanderlust #PhotoOfTheDay", "Topic: home baking → #HomeBaker #BakingLove #FreshBread"],
    faqs: [
      { q: "Does this tool use AI?", a: "No. Hashtags are matched from keyword templates in your browser." },
      { q: "How many hashtags should I use?", a: "Instagram allows 5 hashtags per post. Use the 5 most relevant ones — a short, accurate set works better than a long, loose one." },
      { q: "Do hashtags guarantee reach?", a: "No. They help discovery, but the photo, caption and engagement matter more." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "Can I use these hashtags for Reels?", a: "Yes — the same 5-hashtag limit applies to Reels, and the same tags work there." },
      { q: "What is the Instagram hashtag limit for Reels?", a: "The Instagram hashtag limit is 5 hashtags per post, and the same limit applies to Reels. The generator gives you a pool of tags, so choose the 5 Instagram hashtags for Reels that fit your post." }
    ],
    related: ["instagram-caption-generator", "youtube-hashtag-generator", "tiktok-hashtag-generator", "instagram-bio-generator"]
  },
  {
    slug: "instagram-bio-generator", name: "Instagram Bio Generator", category: "instagram-tools",
    title: "Free Instagram Bio Generator Online",
    description: "Generate a short Instagram bio from your name, niche and vibe — under 150 characters, ready to paste. Pick your vibe: clean, creative or professional.",
    keywords: "instagram bio generator, instagram bio ideas, instagram profile bio",
    howTo: ["Enter your name or handle and your niche.", "Pick a vibe (clean, creative or professional).", "Click Generate Bios.", "Copy one under 150 characters into your profile."],
    formats: "Text output. Instagram bios are limited to 150 characters.",
    examples: ["Niche: food blogger → “Tasting my way through the city, one plate at a time.”", "Niche: fitness coach → “Helping busy people get strong | Coach | DM ‘START’”"],
    faqs: [
      { q: "Does this tool use AI?", a: "No. Bios are built from templates in your browser." },
      { q: "How long can an Instagram bio be?", a: "150 characters. This generator aims to stay under that limit." },
      { q: "Can I add emojis and line breaks?", a: "Yes — edit the generated bio to add emojis or line breaks before pasting it in." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "What should I put in my Instagram bio?", a: "Three things: who you are, what followers get, and one call to action. Put your main keyword first — Instagram search reads the bio — and keep it under 150 characters." },
      { q: "Where can I find Instagram bio ideas for my profile?", a: "Use this generator to turn your name, niche and vibe into an Instagram profile bio under 150 characters. Try a few options, then keep the one that says who you are, what followers get, and one call to action." }
    ],
    related: ["instagram-caption-generator", "instagram-hashtag-generator", "instagram-engagement-calculator", "word-counter"]
  },
  {
    slug: "instagram-post-size-calculator", name: "Instagram Post Size Calculator", category: "instagram-tools",
    title: "Free Instagram Post Size Calculator Online",
    description: "Find the right size for Instagram posts, Reels, Stories and profile pictures — square, portrait, landscape, vertical. Square 1080 × 1080, Story 1080 × 1920.",
    keywords: "instagram post size, instagram dimensions, instagram image size, instagram story size, instagram reel size",
    howTo: ["Pick a format (feed square, portrait, landscape, Story/Reel or profile picture).", "Read the recommended pixel size and ratio.", "Resize your image to match before uploading."],
    formats: "Reference sizes: square 1080 × 1080 (1:1), portrait 1080 × 1350 (4:5), landscape 1080 × 566 (1.91:1), Story/Reel 1080 × 1920 (9:16).",
    examples: ["Feed square post → 1080 × 1080.", "Story or Reel → 1080 × 1920 vertical.", "Portrait feed post → 1080 × 1350 (4:5) — the tallest a feed photo can be."],
    faqs: [
      { q: "What size should an Instagram feed photo be?", a: "1080 × 1080 for square, or 1080 × 1350 for portrait (4:5), which uses more screen space." },
      { q: "What size are Instagram Stories?", a: "1080 × 1920 pixels (9:16 vertical). Keep important text away from the top and bottom edges." },
      { q: "Does Instagram compress my photos?", a: "Yes, Instagram compresses uploads, so starting from the recommended size gives the best result." },
      { q: "Is this calculator free?", a: "Yes, free with no sign-up." },
      { q: "What are the Instagram dimensions for an image, a Story and a Reel?", a: "The Instagram dimensions in this calculator are: Instagram image size 1080 × 1080 for a square feed post (or 1080 × 1350 portrait), Instagram story size 1080 × 1920 (9:16), and Instagram reel size 1080 × 1920 (9:16). Pick the format first, then resize your image to match before uploading." }
    ],
    // Contextual in-body links to related tools (patch 097).
    contextLinks: [
      { slug: "youtube-thumbnail-resizer", anchor: "YouTube thumbnail size tool", before: "Posting the same artwork on YouTube as well? Use the ", after: " to fit it to 1280 × 720." },
    ],
    related: ["image-resizer", "video-aspect-ratio-calculator", "youtube-thumbnail-resizer", "instagram-engagement-calculator"]
  },
  {
    slug: "instagram-engagement-calculator", name: "Instagram Engagement Calculator", category: "instagram-tools",
    title: "Free Instagram Engagement Calculator Online",
    description: "Calculate your Instagram engagement rate from likes, comments, saves and followers. Formula shown, no data stored. Enter your numbers and read the rate.",
    keywords: "instagram engagement calculator, engagement rate calculator, instagram engagement rate checker",
    howTo: ["Enter likes, comments and saves for a post (or averages).", "Enter your follower count.", "Read the engagement rate."],
    formats: "Numbers only. Formula: engagement rate = ((likes + comments + saves) ÷ followers) × 100.",
    examples: ["1,200 likes + 80 comments on 20,000 followers → about 6.4% engagement.", "A rate of 1–3% is typical; above 3% is strong for most accounts."],
    faqs: [
      { q: "What is a good Instagram engagement rate?", a: "Roughly 1–3% is typical. Smaller accounts often see higher rates; very large accounts often see lower ones." },
      { q: "Should I include saves and shares?", a: "Yes — saves and shares are strong signals. This calculator includes saves; add shares to the comments field if you want them counted." },
      { q: "Is my account data stored?", a: "No. The calculation runs locally in your browser." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "Can I check another account's engagement rate?", a: "You need that account's public numbers — likes, comments and follower count. Saves, shares and reach are only visible to the account owner in Instagram Insights, so this calculator works from follower count." },
      { q: "What is engagement rate by reach?", a: "The same engagements divided by reach instead of followers. Reach is a truer denominator, but only the account owner can see it in Insights." },
      { q: "Is this an Instagram engagement rate checker?", a: "Yes — use it as an engagement rate calculator: enter likes, comments and saves plus your follower count, and it works out the engagement rate with the formula shown. It runs locally in your browser and stores no account data." }
    ],
    related: ["instagram-caption-generator", "instagram-post-size-calculator", "youtube-earnings-calculator", "instagram-bio-generator"]
  },
  {
    slug: "tiktok-hook-generator", name: "TikTok Hook Generator", category: "tiktok-tools",
    title: "Free TikTok Hook Generator Online",
    description: "Generate scroll-stopping opening lines for TikTok videos — the first 3 seconds decide whether viewers stay. Pick a style and say it in the first 3 seconds.",
    keywords: "tiktok hook generator, tiktok hooks, video hook ideas, tiktok hook ideas",
    howTo: ["Enter your video topic.", "Pick a hook style (curiosity, bold claim or mistake).", "Click Generate Hooks.", "Say the hook in the first 3 seconds of your video."],
    formats: "Text output. Hooks are one short spoken line.",
    examples: ["Topic: budgeting → “Stop doing this with your salary.”", "Topic: skincare → “I tried this for 30 days — here is what happened.”"],
    faqs: [
      { q: "Does this tool use AI?", a: "No. Hooks are built from templates in your browser." },
      { q: "Why do hooks matter on TikTok?", a: "Viewers decide in about 3 seconds whether to keep watching. A clear hook earns those seconds." },
      { q: "Should the hook match the video?", a: "Yes — a hook that overpromises and under-delivers hurts watch time and trust." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "What makes a good TikTok hook?", a: "Say something specific in the first 2–3 seconds — a curiosity gap, a number, a bold claim, or a direct callout of who the video is for. Never open with a greeting or an introduction." },
      { q: "Where can I find TikTok hook ideas for my videos?", a: "Use this generator for video hook ideas: enter your topic, pick a style, and copy a line to say in the first 3 seconds. These TikTok hooks are one short spoken line, so keep the hook specific and matching what the video delivers." }
    ],
    related: ["tiktok-caption-generator", "youtube-shorts-title-generator", "tiktok-hashtag-generator", "youtube-title-generator"]
  },
  {
    slug: "tiktok-caption-generator", name: "TikTok Caption Generator", category: "tiktok-tools",
    title: "Free TikTok Caption Generator Online",
    description: "Generate short TikTok captions from your topic — conversational, punchy and under the 2,200-character limit. Pick a funny, casual or informative tone.",
    keywords: "tiktok caption generator, tik tok caption generator, tiktok captions, tik tok captions, tiktok caption ideas, caption for tiktok",
    howTo: ["Enter your video topic.", "Pick a tone (funny, casual or informative).", "Click Generate Captions.", "Copy one and add 3–5 hashtags."],
    formats: "Text output. TikTok captions can be up to 2,200 characters, but short captions usually perform better.",
    examples: ["Topic: morning coffee → “POV: the first sip hits different.”", "Topic: study tips → “Study smarter, not longer. Save this.”"],
    faqs: [
      { q: "Does this tool use AI?", a: "No. Captions are generated from templates in your browser." },
      { q: "How long should a TikTok caption be?", a: "Short — one or two lines plus hashtags. Most viewers read the video, not a long caption." },
      { q: "Can I use these on Reels or Shorts too?", a: "Yes, short casual captions transfer well across short-video platforms." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "How long can a TikTok caption be?", a: "TikTok captions for videos can be up to 2,200 characters — that is the limit in TikTok's Content Posting API reference for the video caption field. The 4,000-character figure applies to photo-post descriptions, not video captions. Short captions of one or two lines usually work better than long ones." },
      { q: "Where can I find TikTok caption ideas?", a: "Use this generator to get a caption for TikTok from your topic and tone — conversational, punchy and short. Try a few TikTok caption ideas, then copy the one that fits your video and add 3–5 hashtags." },
      { q: "Is this tik tok caption generator free to use?", a: "Yes. This TikTok caption generator is free with no sign-up — enter your topic, pick a tone, and copy a caption. Everything runs in your browser." }
    ],
    related: ["tiktok-hook-generator", "tiktok-hashtag-generator", "instagram-caption-generator", "youtube-shorts-title-generator"]
  },
  {
    slug: "tiktok-hashtag-generator", name: "TikTok Hashtag Generator", category: "tiktok-tools",
    title: "Free TikTok Hashtag Generator Online",
    description: "Generate relevant TikTok hashtags from your topic, mixing broad discovery tags with niche ones. Copy 3–5 into your caption — TikTok caps captions at 5 hashtags.",
    keywords: "tiktok hashtag generator, tiktok hashtags, hashtags for tiktok, tiktok hashtag ideas, tiktok tag generator",
    howTo: ["Enter your video topic.", "Click Generate Hashtags.", "Copy 3–5 hashtags into your caption."],
    formats: "Text output. 3–5 relevant hashtags per video is a good starting point.",
    examples: ["Topic: easy recipes → #EasyRecipes #FoodTok #QuickMeals", "Topic: thrift finds → #ThriftFinds #ThriftHaul #SustainableFashion"],
    faqs: [
      { q: "Does this tool use AI?", a: "No. Hashtags are matched from keyword templates in your browser." },
      { q: "How many hashtags should I use on TikTok?", a: "3–5 relevant hashtags is enough — TikTok's composer caps a caption at 5 hashtags. More tags do not mean more reach." },
      { q: "Do hashtags guarantee going viral?", a: "No. They help TikTok understand the video, but watch time and shares matter far more." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "Where can I find TikTok hashtag ideas?", a: "Use this generator as a TikTok tag generator: enter your video topic and it suggests hashtags for TikTok, mixing broad discovery tags with niche ones. Copy at most 5 of the 10 suggested tags into your caption — TikTok's composer caps a caption at 5 hashtags." }
    ],
    related: ["tiktok-hook-generator", "tiktok-caption-generator", "instagram-hashtag-generator", "youtube-hashtag-generator"]
  },
  {
    slug: "image-compressor", name: "Image Compressor", category: "image-tools",
    title: "Free Image Compressor Online (No Upload)",
    description: "Compress JPG, PNG and WebP images in your browser to a target size — 20 KB, 50 KB, 100 KB, 200 KB, 500 KB or a custom KB — or adjust quality manually. No upload, no sign-up.",
    keywords: "compress image to 50 kb, compress image to 20 kb, compress photo to 20kb, image compressor, compress jpg, compress png, reduce image size, photo compressor, compress image online, compress image online free, compress image free, free image compressor, online image compressor, image compressor online free, free online image compressor",
    howTo: ["Upload an image (JPG, PNG or WebP, up to 20 MB).", "Choose a target size (20, 50, 100, 200 or 500 KB, or enter a custom KB), or choose a quality level.", "Click Compress Image.", "Download the compressed file and compare sizes."],
    formats: "Input: JPG, PNG, WebP. Output: same format where possible; PNG transparency is preserved when output is PNG/WebP. JPG has no transparency.",
    examples: ["A photo compressed to 50 KB for a form or application upload that limits file size.", "A 4 MB phone photo compressed to under 800 KB at 80% quality.", "A PNG screenshot with transparency kept as PNG so the transparent areas survive."],
    faqs: [
      { q: "How do I compress an image to 50 KB or 20 KB?", a: "Upload your JPG, PNG or WebP image, tap the 50 KB or 20 KB button (or enter a custom KB target), then click Compress Image and download. Very small targets can reduce visible quality, especially for large photos. Compression runs entirely in your browser, so your image is never uploaded." },
      { q: "Is my image uploaded to a server?", a: "No. Compression runs entirely in your browser with a local library. Your image never leaves your device." },
      { q: "Does compression preserve transparency?", a: "Yes, when the output format supports it (PNG or WebP). JPG cannot store transparency, so transparent areas become a solid background." },
      { q: "How much smaller will my image get?", a: "It depends on the image. Photos often shrink 50–80% at 70–80% quality with little visible loss; simple graphics shrink less." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "What quality should I choose?", a: "70–80% is a good balance for photos — much smaller files with little visible loss. Use higher quality for graphics with text or sharp lines." },
      { q: "Can I use this tool to reduce image size?", a: "Yes. Upload a JPG, PNG or WebP image, choose a quality level, then download the smaller file \u2014 compression runs in your browser, so nothing is uploaded." },
      { q: "Can I compress PNG images here?", a: "Yes. Upload a PNG image, choose a quality level and download the compressed file. PNG transparency is preserved when the output is PNG or WebP." },
      { q: "Is this a photo compressor for phone pictures?", a: "Yes. Upload a phone photo, choose a quality level and download the smaller file. Compression runs entirely in your browser, so the photo never leaves your device." },
      { q: "Can I compress image online without uploading it?", a: "Yes. The tool runs entirely in your browser, so there is no upload and no sign-up." },
      { q: "Can I compress image online free?", a: "Yes — this tool is free with no sign-up. Upload a JPG, PNG or WebP image (up to 20 MB), choose a quality level and download the smaller file. Compression runs entirely in your browser, so your image is never uploaded." },
      { q: "Can I compress image free?", a: "Yes — this tool is free with no sign-up. Upload a JPG, PNG or WebP image (up to 20 MB), choose a quality level and download the smaller file. Compression runs entirely in your browser, so your image is never uploaded." },
      { q: "Is this a free image compressor?", a: "Yes — this tool is a free image compressor with no sign-up. Upload a JPG, PNG or WebP image (up to 20 MB), choose a quality level and download the smaller file. Compression runs entirely in your browser, so your image is never uploaded. Photos often shrink 50–80% at 70–80% quality." },
      { q: "Is this a free online image compressor?", a: "Yes \u2014 this free online image compressor needs no sign-up. Upload a JPG, PNG or WebP image (up to 20 MB), choose a quality level and download the smaller file. Compression runs entirely in your browser, so your image is never uploaded." },
    ],
    related: ["image-resizer", "jpg-to-png-converter", "youtube-thumbnail-resizer", "instagram-post-size-calculator", "webp-converter"]
  },
  {
    slug: "image-resizer", name: "Image Resizer", category: "image-tools",
    title: "Free Image Resizer Online (No Upload)",
    description: "Resize images to exact dimensions with maintain-aspect-ratio, fit or crop options — processed locally, no upload. Enter width or height and download the result.",
    keywords: "image resizer, resize image online, resize photo, photo resizer, resize photo online, resize image for instagram without cropping online free",
    howTo: ["Upload an image (JPG, PNG or WebP).", "Enter a target width and/or height.", "Choose maintain aspect ratio, fit or crop.", "Download the resized image."],
    formats: "Input: JPG, PNG, WebP. Output: JPG or PNG. High-quality resize via the Pica library, loaded on demand.",
    examples: ["A 4000 × 3000 photo resized to 1200 × 900 for a blog.", "A square profile picture cropped to 500 × 500."],
    faqs: [
      { q: "What image formats does the resizer accept?", a: "Upload a JPG, PNG or WebP image and download the resized file as JPG or PNG. Resizing happens locally in your browser, so your image is never uploaded." },
      { q: "Is my image uploaded to a server?", a: "No. Resizing happens locally in your browser." },
      { q: "What does maintain aspect ratio do?", a: "It locks the width-to-height proportion, so entering a width automatically sets the matching height and the image is never stretched." },
      { q: "Fit vs crop — what is the difference?", a: "Fit keeps the whole image inside the target size with padding; crop fills the target size and trims the edges." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "Can I resize an image without cropping it?", a: "Yes. Choose Fit — it keeps the whole image inside the target size with padding. Crop fills the target size and trims the edges instead." },
      { q: "Can I resize image online without uploading it?", a: "Yes. Resizing happens locally in your browser \u2014 upload an image, enter a target width and/or height, and download the resized image." },
      { q: "Can I resize photo files with this tool?", a: "Yes. Upload a JPG, PNG or WebP photo, enter a target width and/or height, choose maintain aspect ratio, fit or crop, and download the resized image." },
      { q: "Is this a photo resizer?", a: "Yes. Upload an image, enter a target width and/or height, and download the resized file. Resizing happens locally in your browser, with no sign-up." },
      { q: "Can I resize photo online for free?", a: "Yes. The tool is free with no sign-up, and resizing happens locally in your browser." },
      { q: "How do I resize an image for Instagram without cropping it, free online?", a: "Use Fit mode — it keeps the whole image and adds white padding to reach the Instagram size, so nothing is cropped, and it is free with no sign-up. Upload your image, untick Maintain aspect ratio, enter 1080 × 1080 for a square post, 1080 × 1350 for portrait (4:5) or 1080 × 566 for landscape, choose Fit, then download. Resizing runs in your browser, so your image is never uploaded." },
    ],
    // Contextual in-body links to related tools (patch 097).
    contextLinks: [
      { slug: "image-compressor", anchor: "compress the image online", before: "Resizing changes the pixel dimensions, not the file weight. If the resized image is still too heavy to upload, ", after: " to shrink the file size while keeping the new dimensions." },
      { slug: "youtube-thumbnail-resizer", anchor: "YouTube thumbnail resizer", before: "For a YouTube thumbnail you do not need to type the dimensions yourself — the ", after: " fits any image to exactly 1280 × 720." },
      { slug: "instagram-post-size-calculator", anchor: "Instagram post size calculator", before: "Not sure which Instagram size to enter above? The ", after: " lists the square, portrait, landscape and Story/Reel sizes before you resize." },
    ],
    related: ["image-compressor", "jpg-to-png-converter", "youtube-thumbnail-resizer", "instagram-post-size-calculator"]
  },
  {
    slug: "jpg-to-png-converter", name: "JPG to PNG Converter", category: "image-tools",
    title: "Free JPG to PNG Converter (No Upload)",
    description: "Convert JPG images to PNG in your browser. No upload, no sign-up — your file never leaves your device. JPG and JPEG are the same format, so both work here.",
    keywords: "jpg to png converter, convert jpg to png, jpeg to png converter, convert jpeg to png, jpeg to png converter free",
    howTo: ["Upload a JPG image.", "Click Convert to PNG.", "Download the PNG file."],
    formats: "Input: JPG/JPEG. Output: PNG. Note: converting JPG to PNG does not restore quality lost in JPG compression, and PNG files are usually larger.",
    examples: ["A JPG photo converted to PNG for use in a design tool that needs PNG.", "A JPG logo converted to PNG before adding transparency in an editor."],
    faqs: [
      { q: "Does converting JPG to PNG add transparency?", a: "No. A JPG has no transparent areas, so the PNG keeps the same solid background. Conversion changes the format only — it cannot restore detail or create transparency that was not in the original." },
      { q: "Is my image uploaded to a server?", a: "No. Conversion uses the Canvas API locally in your browser." },
      { q: "Will PNG look better than the JPG?", a: "No — conversion cannot add back detail lost when the JPG was compressed. PNG is lossless from this point on, but the starting quality stays the same." },
      { q: "Why is the PNG larger?", a: "PNG is a lossless format, so it stores more data than a compressed JPG. That is normal." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "Is JPG the same as JPEG?", a: "Yes — JPG and JPEG are the same format with a different file extension. Both work in this converter." },
      { q: "How do I convert JPG to PNG?", a: "Upload a JPG image, click Convert to PNG, and download the PNG file." },
      { q: "Is this a JPEG to PNG converter?", a: "Yes. JPG and JPEG are the same format with a different file extension, so JPEG files work in this converter too." },
      { q: "Can I convert JPEG to PNG here?", a: "Yes. Upload a JPEG image, click Convert to PNG, and download the PNG file. The PNG is lossless from this point on, but it cannot add back detail lost when the JPG was compressed." },
      { q: "Is this JPEG to PNG converter free?", a: "Yes — this JPEG to PNG converter is free with no sign-up. Upload a JPG or JPEG image, click Convert to PNG, and download the PNG file. Conversion runs locally in your browser, so your image is never uploaded." }
    ],
    // Contextual in-body links to related tools (patch 097).
    contextLinks: [
      { slug: "image-compressor", anchor: "reduce the image file size", before: "PNG files are often larger than the JPG they came from. If the converted file is too big to upload, ", after: " with the compressor instead of converting back and forth." },
    ],
    related: ["image-compressor", "image-resizer", "youtube-thumbnail-resizer", "word-counter", "webp-converter"]
  },
  {
    slug: "word-counter", name: "Word Counter", category: "text-tools",
    title: "Free Online Word Counter",
    description: "Count words, characters, sentences, paragraphs and reading time in any text — free, instant, and private. Counts update live as you type, and nothing is stored.",
    keywords: "word counter, character counter, count words online, sentence counter, paragraph counter, reading time calculator, word counter online",
    howTo: ["Paste or type your text in the box.", "Counts update live as you type.", "Use Copy or Reset to start again."],
    formats: "Plain text input. No file upload. Text is never sent to a server.",
    examples: ["A 500-word essay → about 2–3 minutes reading time.", "A tweet draft checked against character limits before posting."],
    faqs: [
      { q: "What is a word counter?", a: "A tool that counts the words, characters, sentences and paragraphs in a piece of text, and estimates how long it takes to read." },
      { q: "Can I use this word counter online?", a: "Yes. Paste or type your text in the box and the counts update live as you type — words, characters, sentences, paragraphs and reading time. It is free, instant and private, and your text is never sent to a server." },
      { q: "Does the word count include punctuation?", a: "Punctuation attached to a word does not create an extra word. Numbers count as words; standalone symbols usually do not." },
      { q: "What is the difference between words and characters?", a: "Words are separated by spaces; characters include every letter, space and punctuation mark. Character counts include spaces unless stated otherwise — this tool shows both." },
      { q: "Is my text uploaded to a server?", a: "No. Counting runs locally in your browser and your text is never stored or sent anywhere." },
      { q: "Is the tool free?", a: "Yes, completely free with no sign-up." },
      { q: "What does the word counter show?", a: "Words, characters with spaces, characters without spaces, sentences, paragraphs and estimated reading time — all updating live as you type." },
      { q: "Can I use this as a character counter?", a: "Yes. It shows characters with spaces and characters without spaces, alongside words, sentences, paragraphs and estimated reading time." },
      { q: "Can I count words online without signing up?", a: "Yes. Paste or type your text and the counts update live as you type. The tool is free with no sign-up, and your text never leaves your browser." },
      { q: "Does this work as a sentence counter?", a: "Yes. Sentences are counted live as you type, along with words, characters, paragraphs and estimated reading time." },
      { q: "Does this work as a paragraph counter?", a: "Yes. Paragraphs are counted live as you type, along with words, characters, sentences and estimated reading time." },
      { q: "Is this a reading time calculator?", a: "Yes. It estimates reading time from your word count at about 200 words per minute \u2014 a 500-word essay works out at about 2\u20133 minutes." },
    ],
    related: ["text-case-converter", "youtube-description-generator", "instagram-bio-generator", "instagram-caption-generator"]
  },
  {
    slug: "text-case-converter", name: "Text Case Converter", category: "text-tools",
    title: "Free Text Case Converter Online",
    description: "Convert text to UPPERCASE, lowercase, Title Case, Sentence case and more — free, instant, private. Paste your text, click a case button and copy the result.",
    keywords: "text case converter, uppercase lowercase converter, title case converter, sentence case converter, uppercase to lowercase converter",
    howTo: ["Paste or type your text.", "Click a case button (UPPERCASE, lowercase, Title Case, Sentence case, aLtErNaTiNg).", "Copy the converted text."],
    formats: "Plain text input and output. No file upload.",
    examples: ["“hello world” → Title Case → “Hello World”.", "A SHOUTY HEADING → lowercase → “a shouty heading”."],
    faqs: [
      { q: "What cases are supported?", a: "UPPERCASE, lowercase, Title Case, Sentence case, Capitalized Words and aLtErNaTiNg case." },
      { q: "Is my text uploaded to a server?", a: "No. Conversion runs locally in your browser." },
      { q: "Does Title Case handle small words like “and” or “the”?", a: "This converter capitalises each word. For formal titles, check style-guide rules for small words before publishing." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "What is sentence case?", a: "Sentence case capitalises only the first letter of each sentence — the rest stays lowercase. Use it for emails and essays typed in all caps." },
      { q: "Is this an uppercase lowercase converter?", a: "Yes. Paste your text and click UPPERCASE or lowercase to convert it, or choose Title Case, Sentence case, Capitalized Words or aLtErNaTiNg case." },
      { q: "Can I use this as a title case converter?", a: "Yes. Click Title Case to capitalise each word of your text. For formal titles, check style-guide rules for small words before publishing." },
      { q: "Can I use this as a sentence case converter?", a: "Yes. Click Sentence case to capitalise only the first letter of each sentence \u2014 the rest stays lowercase." },
      { q: "Can I use this as an uppercase to lowercase converter?", a: "Yes. Paste text in capitals and click lowercase \u2014 for example, \u201cA SHOUTY HEADING\u201d becomes \u201ca shouty heading\u201d." },
    ],
    // Contextual in-body links to related tools (patch 097).
    contextLinks: [
      { slug: "word-counter", anchor: "online word counter", before: "After converting the case, paste the result into the ", after: " to check the word and character count before you publish." },
    ],
    related: ["word-counter", "youtube-title-generator", "instagram-bio-generator", "youtube-description-generator", "json-formatter"]
  },
  {
    slug: "percentage-calculator", name: "Percentage Calculator", category: "calculator-tools",
    title: "Free Percentage Calculator Online",
    description: "Work out percentages three ways: what X% of a number is, one number as a percentage of another, and percentage increase or decrease. Free, instant, with the formula shown.",
    keywords: "percentage calculator, percent calculator, percent increase calculator, percentage decrease calculator, how to calculate percentage",
    howTo: ["Pick a calculation: X% of Y, X as a % of Y, or % increase/decrease.", "Enter the two numbers.", "Click Calculate Percentage.", "Copy the result with the formula shown."],
    formats: "Numbers only. No files involved. Formulas: (percentage ÷ 100) × value; (part ÷ whole) × 100; ((new − old) ÷ old) × 100.",
    examples: ["20% of 250 → 50.", "80 to 100 → a 25% increase."],
    faqs: [
      { q: "How do I calculate a percentage of a number?", a: "Multiply the number by the percentage divided by 100. For example, 20% of 250 is (20 ÷ 100) × 250 = 50. This percentage calculator does the same sum for you." },
      { q: "How do I work out X as a percentage of Y?", a: "Divide X by Y and multiply by 100. For example, 50 as a percentage of 200 is (50 ÷ 200) × 100 = 25%." },
      { q: "How do I calculate percentage increase?", a: "Subtract the old value from the new value, divide by the old value and multiply by 100. For example, 80 to 100 is ((100 − 80) ÷ 80) × 100 = a 25% increase." },
      { q: "What is the difference between percentage increase and percentage points?", a: "A percentage increase is relative to the starting value — 80 to 100 is a 25% increase. Percentage points are the plain difference between two percentages — 20% to 25% is a rise of 5 percentage points." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["age-calculator", "bmi-calculator", "loan-emi-calculator", "unit-converter"]
  },
  {
    slug: "age-calculator", name: "Age Calculator", category: "calculator-tools",
    title: "Free Age Calculator Online",
    description: "Work out your exact age in years, months and days from your date of birth, plus total days lived. Leap years handled correctly; future dates rejected.",
    keywords: "age calculator, how old am i, calculate age from date of birth, age in years months days",
    howTo: ["Pick your date of birth.", "Click Calculate Age.", "Read your exact age in years, months and days, plus total days lived."],
    formats: "A date of birth. No files involved. Age is counted on the calendar, so leap years and month lengths are handled correctly.",
    examples: ["Born 1 January 2000 → 26 years, 10 months, 9 days on 10 November 2026.", "Born 29 February 2000 → 26 years, 8 months, 12 days on 10 November 2026."],
    faqs: [
      { q: "How is my exact age calculated?", a: "By counting full calendar years, then months, then days from your date of birth to today — borrowing days from the previous month and months from the previous year where needed, the way a calendar does." },
      { q: "Does it handle leap years and 29 February birthdays?", a: "Yes. The count uses real calendar month lengths, so a 29 February birthday is counted correctly — born 29 February 2000, you are 26 years, 8 months and 12 days old on 10 November 2026." },
      { q: "Can I enter a future date of birth?", a: "No — a future date is rejected with a message, because an age cannot be negative." },
      { q: "What does total days lived mean?", a: "The number of whole days from your date of birth to today. For example, born 1 January 2000, that is 9,810 days on 10 November 2026." },
      { q: "Does this tool use AI?", a: "No. It is a plain date calculation in your browser, not AI." },
      { q: "Is my date of birth uploaded or stored?", a: "No. The calculation runs locally in your browser and your date of birth is never sent to a server or stored." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["percentage-calculator", "bmi-calculator", "unit-converter", "word-counter"]
  },
  {
    slug: "bmi-calculator", name: "BMI Calculator", category: "calculator-tools",
    title: "Free BMI Calculator Online",
    description: "Calculate your Body Mass Index from weight and height in metric or imperial units, with the formula and WHO categories shown. An estimate only — not medical advice.",
    keywords: "bmi calculator, body mass index calculator, calculate bmi, bmi chart, healthy bmi range",
    howTo: ["Pick metric (kg, cm) or imperial (lb, ft/in).", "Enter your weight and height.", "Click Calculate BMI.", "Read your BMI and its WHO category."],
    formats: "Numbers only. Metric formula: weight (kg) ÷ height (m)². Imperial formula: 703 × weight (lb) ÷ height (in)².",
    examples: ["70 kg at 175 cm → BMI 22.86, Healthy weight.", "154 lb at 5 ft 9 in → BMI 22.74, Healthy weight."],
    faqs: [
      { q: "How is BMI calculated?", a: "Metric: weight in kilograms divided by height in metres squared. For example, 70 kg at 175 cm is 70 ÷ 1.75² = 22.86. Imperial: 703 × weight in pounds divided by height in inches squared." },
      { q: "What are the WHO BMI categories?", a: "Under 18.5 Underweight, 18.5–24.9 Healthy weight, 25–29.9 Overweight, and 30 and above Obese. They are population screening bands, not a diagnosis for one person." },
      { q: "Is BMI accurate for everyone?", a: "No. BMI does not measure body fat, muscle or health on its own. Muscular people, older adults, children and pregnant people should not rely on it alone — it is a screening guide." },
      { q: "What is a healthy BMI?", a: "The WHO healthy range is 18.5–24.9. A value inside that range is a good sign, but it is not a guarantee of health on its own." },
      { q: "Is this medical advice?", a: "No. This calculator gives an estimate only and is not medical advice. Talk to a doctor for health decisions." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["age-calculator", "percentage-calculator", "loan-emi-calculator", "unit-converter"]
  },
  {
    slug: "loan-emi-calculator", name: "Loan EMI Calculator", category: "calculator-tools",
    title: "Free Loan EMI Calculator Online",
    description: "Work out your monthly loan EMI from the loan amount, annual interest rate and tenure, with total interest and total payment. An estimate only — not financial advice.",
    keywords: "loan emi calculator, emi calculator, monthly emi calculator, loan interest calculator, how to calculate emi",
    howTo: ["Enter the loan amount.", "Enter the annual interest rate.", "Enter the tenure in years.", "Click Calculate EMI and read the monthly EMI, total interest and total payment."],
    formats: "Numbers only. Formula: EMI = P × r × (1+r)^n ÷ ((1+r)^n − 1), where r is the monthly rate (annual rate ÷ 12) and n is the tenure in months.",
    examples: ["100,000 at 10% annual interest for 5 years → monthly EMI about 2,124.70, total interest about 27,482.27.", "At 0% interest the EMI is simply the loan amount divided by the number of months."],
    faqs: [
      { q: "How is EMI calculated?", a: "EMI = P × r × (1+r)^n ÷ ((1+r)^n − 1), where P is the loan amount, r is the monthly interest rate (annual rate ÷ 12) and n is the tenure in months. For example, 100,000 at 10% for 5 years gives a monthly EMI of about 2,124.70." },
      { q: "What is the difference between EMI, total interest and total payment?", a: "The EMI is what you pay each month. Total payment is the EMI multiplied by the number of months. Total interest is total payment minus the loan amount — for 100,000 at 10% over 5 years, that is about 27,482.27." },
      { q: "Does a longer tenure mean a lower EMI?", a: "Yes, a longer tenure lowers the monthly EMI, but you pay more total interest because interest runs for longer. Compare both numbers, not just the EMI." },
      { q: "What happens with a 0% interest rate?", a: "The EMI is the loan amount divided by the number of months, with no interest — for example 100,000 over 5 years is about 1,666.67 a month." },
      { q: "Is this an exact loan payment?", a: "No, it is an estimate. Real loan payments depend on the lender's exact rate, fees and schedule, which this calculator does not include." },
      { q: "Is this financial advice?", a: "No. This calculator gives an estimate only and is not financial advice. Check the lender's own figures before borrowing." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["percentage-calculator", "bmi-calculator", "age-calculator", "youtube-earnings-calculator"]
  },
  {
    slug: "unit-converter", name: "Unit Converter", category: "calculator-tools",
    title: "Free Unit Converter Online",
    description: "Convert length, weight and temperature between metric and imperial units with fixed conversion factors. No currency — exchange rates change daily. Free, instant, private.",
    keywords: "unit converter, length converter, km to miles, kg to pounds, celsius to fahrenheit, convert units online",
    howTo: ["Pick length, weight or temperature.", "Enter a value and pick the from and to units.", "Click Convert.", "Copy the result."],
    formats: "Numbers only. Fixed factors: 1 km = 1000 m, 1 mile = 1609.344 m, 1 kg = 2.20462 lb, 1 oz = 28.3495 g. Temperature: °F = °C × 9/5 + 32; K = °C + 273.15.",
    examples: ["5 km = 3.1069 miles.", "100 °C = 212 °F."],
    faqs: [
      { q: "What units can I convert?", a: "Length (mm, cm, m, km, inches, feet, yards, miles), weight (g, kg, lb, oz) and temperature (Celsius, Fahrenheit, Kelvin). Currency is not included because exchange rates change daily." },
      { q: "How many kilometres are in a mile?", a: "One mile is 1.609344 kilometres, so 5 km is 3.1069 miles and 1 mile is 1.6093 km." },
      { q: "How do I convert Celsius to Fahrenheit?", a: "Multiply by 9/5 and add 32. For example, 100 °C × 9/5 + 32 = 212 °F. To go back, subtract 32 and multiply by 5/9." },
      { q: "How many pounds are in a kilogram?", a: "One kilogram is 2.20462 pounds, so 2.5 kg is 5.5116 lb." },
      { q: "Why is there no currency converter?", a: "Exchange rates change every day, so a currency converter would need live rates. This tool only converts units with fixed factors, so its answers never go stale." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation with fixed factors in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The conversion runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["percentage-calculator", "age-calculator", "bmi-calculator", "video-aspect-ratio-calculator"]
  },
  {
    slug: "compound-interest-calculator", name: "Compound Interest Calculator", category: "calculator-tools",
    title: "Free Compound Interest Calculator",
    description: "Work out how savings or an investment grows with compound interest — final amount and total interest earned, with the formula shown. An estimate only.",
    keywords: "compound interest calculator, compound interest formula, investment growth calculator, savings interest calculator, calculate compound interest",
    howTo: ["Enter the principal amount.", "Enter the annual interest or return rate.", "Pick the compounding frequency and the years.", "Click Calculate Compound Interest."],
    formats: "Numbers only. Formula: A = P × (1 + r/n)^(n×t), where P is the principal, r the annual rate, n the compounding frequency and t the years.",
    examples: ["100,000 at 10% a year, compounded monthly for 5 years → about 164,530.89, of which about 64,530.89 is interest.", "100,000 at 10% compounded yearly for 5 years → about 161,051.00."],
    faqs: [
      { q: "How is compound interest calculated?", a: "A = P × (1 + r/n)^(n×t). For example, 100,000 at 10% a year compounded monthly for 5 years is 100,000 × (1 + 0.10/12)^60 = about 164,530.89." },
      { q: "What is the difference between compound and simple interest?", a: "Simple interest only earns on the principal. Compound interest earns on the principal plus the interest already earned, so the amount grows faster over time." },
      { q: "Does compounding more often earn more?", a: "Yes, slightly. Monthly compounding earns a little more than yearly compounding at the same rate — 100,000 at 10% for 5 years is about 164,530.89 monthly versus about 161,051.00 yearly." },
      { q: "Is the result guaranteed?", a: "No. It is an estimate that assumes a fixed rate for the whole period. Real investments vary, and no investment guarantees a fixed return." },
      { q: "Is this financial advice?", a: "No. This calculator gives an estimate only and is not financial advice." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["sip-calculator", "loan-emi-calculator", "percentage-calculator", "mortgage-calculator"]
  },
  {
    slug: "calorie-calculator", name: "Calorie Calculator", category: "calculator-tools",
    title: "Free Calorie Calculator Online",
    description: "Estimate your daily calorie needs — BMR from the Mifflin-St Jeor formula and maintenance calories (TDEE) for your activity level. An estimate only, not medical advice.",
    keywords: "calorie calculator, bmr calculator, tdee calculator, daily calorie needs, how many calories per day",
    howTo: ["Pick male or female.", "Enter your age, weight and height.", "Pick your activity level.", "Click Calculate Calories."],
    formats: "Numbers only. Mifflin-St Jeor: men 10 × weight + 6.25 × height − 5 × age + 5; women the same with − 161 instead of + 5. TDEE = BMR × activity factor.",
    examples: ["A 30-year-old man, 80 kg, 180 cm, moderately active → BMR about 1,780 kcal/day, maintenance about 2,759 kcal/day.", "A 25-year-old woman, 60 kg, 165 cm, lightly active → BMR about 1,345 kcal/day, maintenance about 1,850 kcal/day."],
    faqs: [
      { q: "What is BMR?", a: "Basal metabolic rate — the calories your body burns at complete rest to keep you alive. It is the starting point; your activity level is added on top to get maintenance calories." },
      { q: "What is TDEE?", a: "Total daily energy expenditure — your BMR multiplied by an activity factor. It estimates the calories you need each day to maintain your current weight." },
      { q: "How is BMR calculated here?", a: "With the Mifflin-St Jeor formula. For men: 10 × weight in kg + 6.25 × height in cm − 5 × age + 5. For women the same formula ends with − 161 instead of + 5." },
      { q: "How many calories do I need to lose weight?", a: "As a rough guide, eating about 300–500 kcal a day below your maintenance (TDEE) level is a common starting point — but this is general information, not a plan. Ask a doctor or dietitian before changing your diet." },
      { q: "Is this medical advice?", a: "No. This calculator gives an estimate only and is not medical advice. Real calorie needs vary with body composition, health and routine." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["bmi-calculator", "daily-water-intake-calculator", "age-calculator", "percentage-calculator"]
  },
  {
    slug: "cgpa-calculator", name: "CGPA Calculator", category: "calculator-tools",
    title: "Free CGPA Calculator Online",
    description: "Calculate your CGPA on the 4.0 scale — add courses with credit hours and grades and get your cumulative GPA, as used at Pakistani and international universities.",
    keywords: "cgpa calculator, gpa calculator, calculate cgpa, university gpa calculator, 4.0 cgpa calculator",
    howTo: ["Enter each course's credit hours and grade.", "Click Add course for more courses.", "Click Calculate CGPA.", "Copy the result."],
    formats: "Credit hours and grades. Formula: CGPA = total grade points ÷ total credit hours, where each course contributes credit hours × grade points on the 4.0 scale (A = 4.0, A− = 3.7, B+ = 3.3, B = 3.0).",
    examples: ["3 credit hours at A (4.0), 3 at B+ (3.3) and 4 at A− (3.7) → CGPA 3.67.", "Two 3-credit courses, one A and one B → (12 + 9) ÷ 6 = CGPA 3.50."],
    faqs: [
      { q: "How is CGPA calculated?", a: "Multiply each course's credit hours by its grade points, add them up, and divide by the total credit hours. For example, 3 credits at A (4.0), 3 at B+ (3.3) and 4 at A− (3.7) gives (12 + 9.9 + 14.8) ÷ 10 = 3.67." },
      { q: "Which grading scale does this use?", a: "The 4.0 scale common at Pakistani universities such as NUST, FAST and COMSATS, and at international universities: A = 4.0, A− = 3.7, B+ = 3.3, B = 3.0, B− = 2.7, C+ = 2.3, C = 2.0, C− = 1.7, D = 1.0, F = 0." },
      { q: "What if my university uses different grade points?", a: "Then the result will differ. Check your university's grading policy — some use 4.0 with different points for A− or B+, and some use a different scale entirely." },
      { q: "What is the difference between GPA and CGPA?", a: "GPA is for one semester; CGPA is cumulative across all semesters. This calculator gives a CGPA for all the courses you enter." },
      { q: "Can I add more courses?", a: "Yes — click Add course as many times as you need, and remove any course with its Remove button." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["percentage-calculator", "age-calculator", "unit-converter", "word-counter"]
  },
  {
    slug: "zakat-calculator", name: "Zakat Calculator", category: "calculator-tools",
    title: "Free Zakat Calculator Online",
    description: "Calculate zakat at 2.5% on cash, savings, gold, silver, investments and business stock minus debts, checked against the silver nisab. Religious estimate only.",
    keywords: "zakat calculator, calculate zakat, zakat nisab, zakat on gold, zakat 2.5 percent",
    howTo: ["Enter your cash, savings, gold and silver values.", "Add investments and business stock.", "Subtract the debts you owe.", "Enter today's silver rate per gram and click Calculate Zakat."],
    formats: "Amounts in rupees. Formula: zakat = 2.5% × (cash + savings + gold + silver + investments + business stock − debts), payable when net wealth reaches the nisab — the value of 52.5 tola (612.36 g) of silver.",
    examples: ["Cash 500,000 + savings 100,000 + gold 200,000 − debts 50,000 = net wealth 750,000. At Rs 450 per gram of silver the nisab is Rs 275,562, so zakat is Rs 18,750.", "Net wealth below the nisab → no zakat is due on that calculation."],
    faqs: [
      { q: "How is zakat calculated?", a: "Zakat is 2.5% of net zakatable wealth held for a full lunar year — cash, bank savings, gold, silver, investments and business stock, minus debts. For example, net wealth of 750,000 gives zakat of 18,750." },
      { q: "What is the nisab?", a: "The minimum wealth above which zakat is due: the value of 52.5 tola (612.36 grams) of silver, or 7.5 tola of gold. This calculator checks the silver nisab using the silver rate you enter." },
      { q: "Why do I have to enter the silver rate myself?", a: "Silver prices change daily and this tool has no live price feed, so you enter today's rate per gram. The nisab is then 612.36 × that rate." },
      { q: "Is zakat due on my house or car?", a: "No — zakat is not due on personal items you use, such as your home or car. It is due on wealth held for a year: cash, savings, gold, silver, trade goods, investments and business stock." },
      { q: "Is this a fatwa?", a: "No. This is a calculation aid only, not a religious ruling. If you are unsure — for example about business stock or debts — ask a scholar." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["gold-value-calculator", "pakistan-salary-tax-calculator", "percentage-calculator", "compound-interest-calculator"]
  },
  {
    slug: "gold-value-calculator", name: "Gold Value Calculator", category: "calculator-tools",
    title: "Free Gold Value Calculator Online",
    description: "Work out what your gold is worth — enter weight in tola, grams, masha or ratti, pick the karat, and enter today's per-tola rate. No live price is built in.",
    keywords: "gold value calculator, gold price tola, gold rate calculator, tola to gram, gold karat calculator",
    howTo: ["Enter the gold weight and pick tola, gram, masha or ratti.", "Pick the karat (24, 22, 21 or 18).", "Enter today's 24K rate per tola from your sarafa market.", "Click Calculate Gold Value."],
    formats: "Weight and a rate you enter. Formula: value = weight in tola × per-tola 24K rate × (karat ÷ 24). 1 tola = 11.664 grams = 12 masha = 96 ratti.",
    examples: ["2 tola of 22K gold at Rs 400,000 per tola (24K) → 2 × 400,000 × (22 ÷ 24) = Rs 733,333.33.", "1 tola of 24K gold at Rs 400,000 per tola → Rs 400,000."],
    faqs: [
      { q: "How is gold value calculated?", a: "Weight in tola × the per-tola 24K rate × (karat ÷ 24). For example, 2 tola of 22K gold at Rs 400,000 a tola is 2 × 400,000 × 22/24 = Rs 733,333.33." },
      { q: "How many grams are in a tola?", a: "One tola is 11.664 grams. One tola is also 12 masha, and one masha is 8 ratti, so one tola is 96 ratti." },
      { q: "Why do I have to enter the gold rate myself?", a: "Gold prices change daily and this tool has no live price feed. Enter today's 24K per-tola rate from your local sarafa market for an up-to-date value." },
      { q: "Does the result include making charges?", a: "No. Making charges are added by jewellers when you buy, and are not part of the metal value this calculator works out." },
      { q: "What is the difference between 22K and 24K?", a: "24K is pure gold. 22K is 22 parts gold out of 24 (about 91.7% pure), so it is worth 22/24 of the 24K price for the same weight." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["zakat-calculator", "unit-converter", "percentage-calculator", "pakistan-salary-tax-calculator"]
  },
  {
    slug: "pakistan-salary-tax-calculator", name: "Pakistan Salary Tax Calculator", category: "calculator-tools",
    title: "Free Pakistan Salary Tax Calculator",
    description: "Work out FBR income tax on a Pakistani salary for tax year 2026–27 — monthly tax, take-home pay and a slab-by-slab breakdown. Estimate only.",
    keywords: "pakistan salary tax calculator, fbr income tax calculator, salary tax pakistan 2026-27, take home salary pakistan, income tax slabs pakistan",
    howTo: ["Enter your annual salary in rupees.", "Click Calculate Salary Tax.", "Read the annual and monthly tax, take-home pay and slab breakdown."],
    formats: "One salary figure. FBR salaried slabs for tax year 2026–27 (Finance Act 2026): 0% to Rs 600,000; 1% to Rs 1.2M; 11% to Rs 2.2M; 20% to Rs 3.2M; 25% to Rs 4.1M; 29% to Rs 5.6M; 32% to Rs 7M; 35% above; no surcharge in 2026–27.",
    examples: ["Rs 1,800,000 a year → Rs 72,000 tax a year (Rs 6,000 a month), take-home Rs 144,000 a month.", "Rs 900,000 a year → Rs 3,000 tax a year (Rs 250 a month)."],
    faqs: [
      { q: "How is salary tax calculated in Pakistan?", a: "With progressive slabs: each part of your salary is taxed at its slab's rate. For example, Rs 1,800,000 a year is Rs 600,000 tax-free, Rs 600,000 at 1% (Rs 6,000) and Rs 600,000 at 11% (Rs 66,000) — Rs 72,000 a year in total." },
      { q: "What are the FBR salary tax slabs for 2026–27?", a: "0% up to Rs 600,000; 1% to Rs 1.2M; 11% to Rs 2.2M; 20% to Rs 3.2M; 25% to Rs 4.1M; 29% to Rs 5.6M; 32% to Rs 7M; and 35% above Rs 7M, with no surcharge in 2026–27, under the Finance Act 2026." },
      { q: "Is this my exact tax?", a: "No, it is an estimate. Allowances, rebates and filer status can change your final FBR liability. Verify on fbr.gov.pk or ask a tax practitioner." },
      { q: "Does this include EOBI or provident fund?", a: "No. This calculator only works out income tax on salary. EOBI, provident fund and other deductions are not included." },
      { q: "What is take-home pay?", a: "Your salary minus income tax — what actually lands in your account. For Rs 1,800,000 a year, monthly take-home is Rs 150,000 minus Rs 6,000 tax = Rs 144,000." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["zakat-calculator", "salary-to-hourly-calculator", "percentage-calculator", "compound-interest-calculator"]
  },
  {
    slug: "pakistan-electricity-bill-calculator", name: "Pakistan Electricity Bill Calculator", category: "calculator-tools",
    title: "Free Pakistan Electricity Bill Calculator",
    description: "Estimate your Pakistani electricity bill from units used — NEPRA residential slabs for protected and non-protected users, with every rate editable. Estimate only.",
    keywords: "pakistan electricity bill calculator, lesco bill calculator, nepra slab rates, bijli bill calculator, k-electric bill calculator",
    howTo: ["Enter the units used this month.", "Pick protected or non-protected.", "Check the slab rates against your latest bill and edit any that changed.", "Enter fuel adjustment, fixed charges and GST from your bill, then click Calculate."],
    formats: "Units plus editable rates. Default slab rates are the July 2025 NEPRA notified residential base rates: protected 10.54 (1–100) and 13.01 (101–200); non-protected 22.44, 28.91, 33.10, 37.99, 40.20, 41.62, 42.76 and 47.69 per unit. Slabs are added one by one.",
    examples: ["300 units, non-protected, at the July 2025 rates → 100 × 22.44 + 100 × 28.91 + 100 × 33.10 = Rs 8,445 energy charges, before fuel adjustment and taxes.", "150 units, protected → 100 × 10.54 + 50 × 13.01 = Rs 1,704.50 energy charges."],
    faqs: [
      { q: "How is my electricity bill estimated?", a: "Units in each slab are multiplied by that slab's rate and added up. For example, 300 non-protected units at the July 2025 rates is 100 × 22.44 + 100 × 28.91 + 100 × 33.10 = Rs 8,445 energy charges, before fuel adjustment, fixed charges and taxes." },
      { q: "What is the difference between protected and non-protected?", a: "Protected users used 200 units or fewer in each of the last six months and pay the two cheap slabs (10.54 and 13.01 per unit in July 2025). Everyone else is non-protected and pays the higher slabs." },
      { q: "Are the rates up to date?", a: "The defaults are the July 2025 NEPRA notified rates. Tariffs, fuel adjustment and taxes change — often monthly — so every rate field is editable: copy the rates from your latest bill for an accurate estimate." },
      { q: "Why is my real bill higher than this estimate?", a: "The estimate only adds what you enter. Real bills also include fuel price adjustment, quarterly adjustments, fixed charges, GST, electricity duty and other surcharges — enter those from your bill." },
      { q: "Which DISCOs does this cover?", a: "The NEPRA residential slabs apply across DISCOs including LESCO, IESCO, FESCO, MEPCO, PESCO and K-Electric, but exact charges vary — always match the rates to your own bill." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["pakistan-salary-tax-calculator", "percentage-calculator", "unit-converter", "fuel-cost-calculator"]
  },
  {
    slug: "mortgage-calculator", name: "Mortgage Calculator", category: "calculator-tools",
    title: "Free Mortgage Calculator Online",
    description: "Work out your monthly mortgage payment from home price, down payment, interest rate and tenure — with total interest and total payment. Estimate only.",
    keywords: "mortgage calculator, home loan calculator, monthly mortgage payment, house loan calculator, mortgage payment calculator",
    howTo: ["Enter the home price.", "Enter your down payment.", "Enter the annual interest rate and the tenure in years.", "Click Calculate Mortgage."],
    formats: "Numbers only. Formula: payment = P × r × (1+r)^n ÷ ((1+r)^n − 1), where P is the loan amount (price − down payment), r the monthly rate and n the tenure in months.",
    examples: ["A 10,000,000 home with a 2,000,000 down payment, 12% interest over 20 years → monthly payment about 88,086.89, total interest about 13,140,853.76.", "A bigger down payment shrinks the loan and the monthly payment."],
    faqs: [
      { q: "How is a mortgage payment calculated?", a: "From the loan amount (home price minus down payment) with the standard EMI formula. For example, an 8,000,000 loan at 12% over 20 years (240 months) gives a monthly payment of about 88,086.89." },
      { q: "What is the difference between this and the Loan EMI Calculator?", a: "The maths is the same, but this one is built for buying a home: you enter the home price and down payment, and it works out the loan from those. The Loan EMI Calculator starts from the loan amount itself." },
      { q: "Does a bigger down payment help?", a: "Yes — a bigger down payment means a smaller loan, a smaller monthly payment and less total interest over the life of the loan." },
      { q: "Does this include taxes or insurance?", a: "No. Real mortgage bills may also include property tax, insurance and fees, which this calculator does not include." },
      { q: "Is this an exact mortgage payment?", a: "No, it is an estimate. The lender's exact rate, fees and schedule decide the real payment." },
      { q: "Is this financial advice?", a: "No. This calculator gives an estimate only and is not financial advice." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["loan-emi-calculator", "compound-interest-calculator", "percentage-calculator", "sip-calculator"]
  },
  {
    slug: "salary-to-hourly-calculator", name: "Salary to Hourly Calculator", category: "calculator-tools",
    title: "Free Salary to Hourly Calculator",
    description: "Convert an annual salary to an hourly rate, or an hourly rate to an annual salary — with monthly and weekly pay. Free, instant, private.",
    keywords: "salary to hourly calculator, hourly to salary calculator, hourly rate calculator, annual salary to hourly, salary per hour",
    howTo: ["Pick the direction: salary to hourly, or hourly to salary.", "Enter the salary or hourly rate.", "Enter hours per week and weeks per year.", "Click Calculate."],
    formats: "Numbers only. Formulas: hourly rate = annual salary ÷ (hours per week × weeks per year); annual salary = hourly rate × hours per week × weeks per year.",
    examples: ["1,200,000 a year at 40 hours a week for 52 weeks → 576.92 an hour.", "500 an hour at 40 hours a week for 52 weeks → 1,040,000 a year."],
    faqs: [
      { q: "How do I convert salary to an hourly rate?", a: "Divide the annual salary by hours per week times weeks per year. For example, 1,200,000 a year at 40 hours a week for 52 weeks is 1,200,000 ÷ 2,080 = 576.92 an hour." },
      { q: "How do I convert an hourly rate to a salary?", a: "Multiply the hourly rate by hours per week and weeks per year. For example, 500 an hour at 40 hours a week for 52 weeks is 500 × 2,080 = 1,040,000 a year." },
      { q: "Is this my take-home pay?", a: "No. The result is gross pay before tax and deductions, and it assumes the same hours every week." },
      { q: "What if I work fewer weeks a year?", a: "Change the weeks per year — for example 48 weeks for a month of unpaid leave — and the hourly rate rises, because the same salary is spread over fewer hours." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["pakistan-salary-tax-calculator", "percentage-calculator", "compound-interest-calculator", "unit-converter"]
  },
  {
    slug: "discount-calculator", name: "Discount Calculator", category: "calculator-tools",
    title: "Free Discount Calculator Online",
    description: "Work out a sale price from a discount %, or the discount % from before and after prices — with the amount saved. Free, instant, private.",
    keywords: "discount calculator, sale price calculator, percent off calculator, calculate discount, price after discount",
    howTo: ["Pick what to work out: price after a discount %, or discount % from two prices.", "Enter the original price.", "Enter the discount % or the sale price.", "Click Calculate Discount."],
    formats: "Numbers only. Formulas: discount = price × (discount % ÷ 100); final price = price − discount; discount % = ((original − sale) ÷ original) × 100.",
    examples: ["5,000 with 20% off → you save 1,000 and pay 4,000.", "5,000 down to 4,000 is a 20% discount."],
    faqs: [
      { q: "How do I calculate a discount?", a: "Multiply the price by the discount percentage divided by 100. For example, 20% off 5,000 is 5,000 × 0.20 = 1,000 saved, so you pay 4,000." },
      { q: "How do I work out the discount % from two prices?", a: "Subtract the sale price from the original price, divide by the original price and multiply by 100. For example, 5,000 down to 4,000 is ((5,000 − 4,000) ÷ 5,000) × 100 = 20%." },
      { q: "What is the price after two discounts?", a: "Apply them one after the other, not added together. For example, 20% off then 10% off 5,000 is 5,000 × 0.80 × 0.90 = 4,000 — a 28% total discount, not 30%." },
      { q: "Does this include tax?", a: "No. This calculator works on the price alone — taxes or extra fees are not included." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["percentage-calculator", "salary-to-hourly-calculator", "unit-converter", "compound-interest-calculator"]
  },
  {
    slug: "sip-calculator", name: "SIP Calculator", category: "calculator-tools",
    title: "Free SIP Calculator Online",
    description: "Estimate how a monthly SIP (systematic investment plan) grows — future value, total invested and estimated gains at your expected return. Estimate only.",
    keywords: "sip calculator, monthly investment calculator, sip returns calculator, systematic investment plan calculator, sip future value",
    howTo: ["Enter your monthly investment.", "Enter the expected annual return.", "Enter the years.", "Click Calculate SIP Growth."],
    formats: "Numbers only. Formula: FV = P × (((1+i)^n − 1) ÷ i) × (1+i), where P is the monthly investment, i the monthly return (annual rate ÷ 12) and n the months.",
    examples: ["10,000 a month at an expected 12% a year for 10 years → about 2,323,390.76, of which 1,200,000 was invested.", "5,000 a month at 10% a year for 5 years → about 390,411.91, of which 300,000 was invested."],
    faqs: [
      { q: "How is SIP growth calculated?", a: "Each monthly investment is assumed to compound at the monthly return. For example, 10,000 a month at 12% a year for 10 years (120 months) grows to about 2,323,390.76." },
      { q: "What is a SIP?", a: "A systematic investment plan — a fixed amount invested every month, usually into a mutual fund. Regular investing spreads purchases over time instead of one lump sum." },
      { q: "Are the returns guaranteed?", a: "No. The result assumes a fixed expected return, but real investments go up and down. The return you enter is only an assumption — try a lower rate too." },
      { q: "Does this include taxes or fees?", a: "No. Taxes and fund fees are not included, so the real amount you keep can be lower." },
      { q: "What is the difference between invested and gains?", a: "Invested is what you put in (monthly amount × months). Gains are the growth on top — future value minus invested. For 10,000 a month over 10 years, invested is 1,200,000 and estimated gains are about 1,123,390.76." },
      { q: "Is this financial advice?", a: "No. This calculator gives an estimate only and is not financial advice." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["compound-interest-calculator", "loan-emi-calculator", "percentage-calculator", "mortgage-calculator"]
  },
  {
    slug: "pregnancy-due-date-calculator", name: "Pregnancy Due Date Calculator", category: "calculator-tools",
    title: "Free Pregnancy Due Date Calculator",
    description: "Estimate your due date from the first day of your last menstrual period — plus how many weeks pregnant you are today. Estimate only, not medical advice.",
    keywords: "pregnancy calculator, due date calculator, pregnancy due date, edd calculator, how many weeks pregnant",
    howTo: ["Pick the first day of your last menstrual period.", "Click Calculate Due Date.", "Read the estimated due date and your current week."],
    formats: "One date. Formula: due date = first day of the last menstrual period + 280 days (40 weeks).",
    examples: ["Last menstrual period starting 1 January 2026 → estimated due date 8 October 2026.", "A period starting 1 March 2026 → estimated due date 6 December 2026."],
    faqs: [
      { q: "How is the due date calculated?", a: "By adding 280 days (40 weeks) to the first day of your last menstrual period. For example, 1 January 2026 + 280 days = 8 October 2026." },
      { q: "How many weeks pregnant am I?", a: "Count full weeks from the first day of your last menstrual period to today. This calculator shows that alongside the due date." },
      { q: "Is the due date exact?", a: "No. It is an estimate — most babies arrive within about two weeks either side of the due date. Only a doctor or an ultrasound can confirm it." },
      { q: "What if my cycles are irregular?", a: "Then this estimate is less reliable, because the calculation assumes a typical 28-day cycle. An ultrasound gives a better date." },
      { q: "Is this medical advice?", a: "No. This calculator gives an estimate only and is not medical advice. See a doctor for pregnancy care." },
      { q: "Does this tool use AI?", a: "No. It is a plain date calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and your dates are never sent to a server or stored." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["age-calculator", "calorie-calculator", "daily-water-intake-calculator", "time-zone-converter"]
  },
  {
    slug: "time-zone-converter", name: "Time Zone Converter", category: "calculator-tools",
    title: "Free Time Zone Converter Online",
    description: "Convert a date and time between time zones — Karachi, UTC, London, New York and more — with daylight saving handled. Free, instant, private.",
    keywords: "time zone converter, convert time zone, karachi to utc, pakistan time converter, world time converter",
    howTo: ["Pick a date and time.", "Pick the from time zone.", "Pick the to time zone.", "Click Convert Time Zone."],
    formats: "A date, a time and two IANA time zones. Conversion uses your browser's built-in time-zone data, so daylight saving is handled for the date you enter.",
    examples: ["15 January 2026, 12:00 in Karachi → 07:00 UTC, and 02:00 the same day in New York.", "15 January 2026, 09:30 in New York → 14:30 UTC, and 19:30 in Karachi."],
    faqs: [
      { q: "How does the conversion work?", a: "Your browser holds the IANA time-zone database, so the tool converts the moment exactly, including daylight saving for the date you enter. No offset is typed in by hand." },
      { q: "What time is it in Karachi when it is noon in London?", a: "It depends on the date, because London uses daylight saving. Enter the date here — for example, 15 January 2026 at 12:00 in London is 17:00 in Karachi." },
      { q: "Why does the same time convert differently in summer and winter?", a: "Because some zones move their clocks for daylight saving. New York is 5 hours behind UTC in winter (EST) and 4 hours behind in summer (EDT), so the same Karachi time lands an hour apart." },
      { q: "Which time zones are included?", a: "UTC, Karachi, Dubai, Kolkata, Dhaka, Singapore, Tokyo, Sydney, London, Berlin, New York, Chicago, Los Angeles and Toronto." },
      { q: "Does this tool use AI?", a: "No. It is a plain date calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The conversion runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["age-calculator", "pregnancy-due-date-calculator", "unit-converter", "word-counter"]
  },
  {
    slug: "daily-water-intake-calculator", name: "Daily Water Intake Calculator", category: "calculator-tools",
    title: "Free Daily Water Intake Calculator",
    description: "Estimate how much water to drink each day from your weight and activity level — in litres and glasses. Estimate only, not medical advice.",
    keywords: "water intake calculator, how much water per day, daily water calculator, water drinking calculator, hydration calculator",
    howTo: ["Enter your weight in kg or pounds.", "Pick your activity level.", "Click Calculate Water Intake.", "Read the litres per day and the number of glasses."],
    formats: "Weight and activity. Formula: litres per day = weight in kg × ml per kg (30 for low, 35 for moderate, 40 for high activity), divided by 1000. One glass is 250 ml.",
    examples: ["70 kg at moderate activity → 70 × 35 ml = 2.45 litres a day, about 10 glasses.", "80 kg at high activity → 80 × 40 ml = 3.20 litres a day."],
    faqs: [
      { q: "How much water should I drink a day?", a: "A common guide is about 30–40 ml per kilogram of body weight. For example, 70 kg at moderate activity is 70 × 35 ml = 2.45 litres a day, about 10 glasses of 250 ml." },
      { q: "Does food count towards water intake?", a: "Yes — food, especially fruit, vegetables and soups, adds water. This calculator estimates drinking water only, so your total fluid intake is higher." },
      { q: "Do I need more water in hot weather or when exercising?", a: "Yes. Pick high activity for hot weather or heavy exercise — the guide rises to about 40 ml per kilogram." },
      { q: "Can I drink too much water?", a: "Yes, although it is uncommon. Do not force large amounts beyond thirst, and ask a doctor if you have a condition that limits fluids, such as kidney or heart disease." },
      { q: "Is this medical advice?", a: "No. This calculator gives an estimate only and is not medical advice." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["calorie-calculator", "bmi-calculator", "age-calculator", "fuel-cost-calculator"]
  },
  {
    slug: "fuel-cost-calculator", name: "Fuel Cost Calculator", category: "calculator-tools",
    title: "Free Fuel Cost Calculator Online",
    description: "Work out fuel cost for a trip — enter distance, your vehicle's mileage and today's fuel price per litre. No live price is built in.",
    keywords: "fuel cost calculator, petrol cost calculator, trip fuel calculator, fuel price calculator, car fuel cost per km",
    howTo: ["Enter the trip distance in kilometres.", "Enter your vehicle's mileage in km per litre.", "Enter today's fuel price per litre.", "Click Calculate Fuel Cost."],
    formats: "Distance, mileage and a price you enter. Formulas: fuel = distance ÷ mileage; cost = fuel × price per litre; cost per km = cost ÷ distance.",
    examples: ["300 km at 15 km per litre → 20 litres. At Rs 250 a litre that costs Rs 5,000, or Rs 16.67 per kilometre.", "150 km at 10 km per litre → 15 litres."],
    faqs: [
      { q: "How is fuel cost calculated?", a: "Fuel needed is distance divided by mileage, and cost is fuel times the price per litre. For example, 300 km at 15 km per litre needs 20 litres; at Rs 250 a litre that is Rs 5,000." },
      { q: "Why do I have to enter the fuel price myself?", a: "Fuel prices change often and this tool has no live price feed. Enter today's price per litre from your nearest petrol pump." },
      { q: "How do I find my vehicle's mileage?", a: "Fill the tank, note the odometer, drive, then refill and divide the kilometres driven by the litres used. City driving usually gives lower mileage than highway driving." },
      { q: "What is the cost per kilometre?", a: "Total fuel cost divided by distance — a handy way to compare vehicles. For the example above it is Rs 5,000 ÷ 300 km = Rs 16.67 per kilometre." },
      { q: "Does this include tolls?", a: "No. Only fuel is counted — tolls, parking and other trip costs are not included." },
      { q: "Does this tool use AI?", a: "No. It is a plain calculation in your browser, not AI." },
      { q: "Is my data uploaded or stored?", a: "No. The calculation runs locally in your browser and nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["unit-converter", "percentage-calculator", "daily-water-intake-calculator", "pakistan-electricity-bill-calculator"]
  },
  {
    slug: "merge-pdf", name: "Merge PDF", category: "pdf-tools",
    title: "Free Merge PDF Online (No Upload)",
    description: "Merge PDF files into one document in your browser — free, no sign-up, no upload. Add up to 20 PDFs, reorder them, then download the combined file in seconds.",
    keywords: "merge pdf, combine pdf, merge pdf files, merge pdf online free, join pdf files",
    howTo: ["Add up to 20 PDF files (20 MB each).", "Use the up and down arrows to set the order.", "Click Merge PDFs.", "Download the single combined PDF."],
    formats: "Input: PDF files (up to 20, 20 MB each). Output: one PDF with the pages in the order you set. Encrypted PDFs cannot be merged.",
    examples: ["Three chapters of a report merged into one document for submission.", "Scanned pages merged into a single PDF to email."],
    faqs: [
      { q: "Is my PDF uploaded to a server?", a: "No. Merging runs entirely in your browser with pdf-lib. Your files never leave your device." },
      { q: "How many PDFs can I merge at once?", a: "Up to 20 PDFs, 20 MB each. Use the up and down arrows to set the page order before merging." },
      { q: "Can I merge password-protected PDFs?", a: "No. Encrypted PDFs cannot be opened in the browser — pdf-lib cannot decrypt them. Unlock the PDF first, then merge it." },
      { q: "Does merging change the quality of my PDFs?", a: "No. Pages are copied unchanged into the new file — text, images and formatting stay as they were." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["split-pdf", "compress-pdf", "rotate-pdf", "images-to-pdf"]
  },
  {
    slug: "split-pdf", name: "Split PDF", category: "pdf-tools",
    title: "Free Split PDF Online (No Upload)",
    description: "Split a PDF into single pages or extract a page range — free, in your browser, no upload. Download each part as its own PDF file, ready to share or print.",
    keywords: "split pdf, extract pdf pages, split pdf online free, separate pdf pages, pdf splitter",
    howTo: ["Upload a PDF (up to 20 MB).", "Choose a page range, or split into single pages.", "Click Split PDF.", "Download the part — or download all parts at once."],
    formats: "Input: one PDF (up to 20 MB). Output: one PDF per part. Encrypted PDFs cannot be split.",
    examples: ["Extracting pages 4–6 of a contract to send to a colleague.", "Splitting a 12-page scan into 12 single-page PDFs."],
    faqs: [
      { q: "Is my PDF uploaded to a server?", a: "No. Splitting runs entirely in your browser. Your file never leaves your device." },
      { q: "Can I extract non-adjacent pages, like pages 1, 5 and 9?", a: "Partly — enter 1, 5, 9 and the tool extracts the range from the first to the last page you list, so pages 2–4 and 6–8 come along too. For exact non-adjacent pages, split into single pages and keep the ones you need." },
      { q: "Can I split a password-protected PDF?", a: "No. Encrypted PDFs cannot be opened in the browser." },
      { q: "What is the maximum file size?", a: "20 MB per PDF." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["merge-pdf", "pdf-to-text", "pdf-to-images", "rotate-pdf"]
  },
  {
    slug: "compress-pdf", name: "Compress PDF", category: "pdf-tools",
    title: "Free Compress PDF Online (No Upload)",
    description: "Reduce PDF file size in your browser — free, no upload, no sign-up. Re-saves your PDF with compressed streams; savings are usually small, often 0–20%.",
    keywords: "compress pdf, reduce pdf size, pdf compressor, compress pdf online free, shrink pdf",
    howTo: ["Upload a PDF (up to 20 MB).", "Click Compress PDF.", "Read the before-and-after sizes.", "Download the compressed file."],
    formats: "Input: one PDF (up to 20 MB). Output: one PDF. No quality is lost — and savings are usually small (often 0–20%). Encrypted PDFs cannot be compressed.",
    examples: ["A 12 MB report re-saved at 10 MB for an email attachment.", "A PDF that was already compressed — returned unchanged, with the page saying so."],
    faqs: [
      { q: "How much smaller will my PDF get?", a: "Usually only a little. This tool re-saves the PDF with compressed object streams — typical savings are 0–20%, because most PDFs are already compressed. If no saving is possible, the file is returned unchanged and the page says so." },
      { q: "Does compression reduce quality?", a: "No. Nothing is re-encoded — the pages, text and images are identical. That is also why the savings are modest: real shrinking needs image re-encoding, which this tool does not do." },
      { q: "Is my PDF uploaded to a server?", a: "No. Compression runs entirely in your browser." },
      { q: "Can I compress a password-protected PDF?", a: "No. Encrypted PDFs cannot be opened in the browser." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["merge-pdf", "pdf-to-images", "image-compressor", "split-pdf"]
  },
  {
    slug: "rotate-pdf", name: "Rotate PDF", category: "pdf-tools",
    title: "Free Rotate PDF Online (No Upload)",
    description: "Rotate PDF pages by 90, 180 or 270 degrees in your browser — free, no upload. Fix sideways scans or upside-down pages, then download the corrected PDF.",
    keywords: "rotate pdf, rotate pdf pages, rotate pdf online free, fix sideways pdf",
    howTo: ["Upload a PDF (up to 20 MB).", "Pick a rotation: 90°, 180° or 270°.", "Choose all pages or a page range.", "Click Rotate PDF and download the result."],
    formats: "Input: one PDF (up to 20 MB). Output: one PDF with the pages rotated. Encrypted PDFs cannot be rotated.",
    examples: ["A phone scan saved sideways, rotated 90° so it reads correctly.", "One upside-down page in a 10-page document, rotated 180° on its own."],
    faqs: [
      { q: "Is my PDF uploaded to a server?", a: "No. Rotation runs entirely in your browser." },
      { q: "Can I rotate only some pages?", a: "Yes. Choose “A page range” and enter the first and last page — only those pages are rotated." },
      { q: "Does rotation change the file's content?", a: "No. It only changes each page's rotation setting — the text and images are untouched." },
      { q: "Can I rotate a password-protected PDF?", a: "No. Encrypted PDFs cannot be opened in the browser." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["merge-pdf", "split-pdf", "watermark-pdf", "add-page-numbers"]
  },
  {
    slug: "images-to-pdf", name: "Images to PDF", category: "pdf-tools",
    title: "Free Images to PDF Converter Online",
    description: "Convert JPG and PNG images into a PDF in your browser — free, no upload, no sign-up. One image per A4 page, in the order you choose, ready to share or print.",
    keywords: "images to pdf, jpg to pdf, png to pdf, convert image to pdf, pictures to pdf",
    howTo: ["Add JPG or PNG images (up to 20, 20 MB each).", "Use the arrows to set the page order.", "Click Convert Images to PDF.", "Download the PDF — one image per A4 page."],
    formats: "Input: JPG or PNG images (up to 20, 20 MB each). Output: one PDF, one image per A4 page, scaled to fit with a margin.",
    examples: ["Phone photos of handwritten notes turned into one PDF to share.", "Scanned receipts combined into a single PDF for expenses."],
    faqs: [
      { q: "What size is each PDF page?", a: "Each image is placed on its own A4 page, scaled to fit with a margin, so portrait and landscape images both fit without cropping." },
      { q: "Is my image uploaded to a server?", a: "No. Conversion runs entirely in your browser." },
      { q: "What image formats work?", a: "JPG and PNG. Each image becomes one A4 page, scaled to fit with a margin." },
      { q: "Can I change the page order?", a: "Yes. Use the up and down arrows to reorder the images before converting." },
      { q: "How many images can I convert at once?", a: "Up to 20 images, 20 MB each." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    // Contextual in-body links to related tools (patch 097).
    contextLinks: [
      { slug: "image-compressor", anchor: "compress each image first", before: "Large photos make a large PDF. If the finished PDF is too heavy to email, ", after: ", then build the PDF again from the smaller files." },
    ],
    related: ["pdf-to-images", "merge-pdf", "image-compressor", "image-resizer"]
  },
  {
    slug: "pdf-to-images", name: "PDF to Images", category: "pdf-tools",
    title: "Free PDF to Images Converter Online",
    description: "Convert PDF pages to PNG or JPG images in your browser — free, no upload. Pick the pages and the resolution, then download each page as an image file.",
    keywords: "pdf to images, pdf to png, pdf to jpg, convert pdf to image, pdf pages to images",
    howTo: ["Upload a PDF (up to 20 MB).", "Pick PNG or JPG, and a resolution.", "Enter pages, or leave blank for all pages.", "Click Convert PDF to Images and download each image."],
    formats: "Input: one PDF (up to 20 MB). Output: PNG or JPG images, one per page, at 72 dpi (standard) or 144 dpi (high). Encrypted PDFs cannot be converted.",
    examples: ["A PDF page exported as a PNG to drop into a slide deck.", "A full brochure converted to JPG images for a photo gallery."],
    faqs: [
      { q: "Is my PDF uploaded to a server?", a: "No. Pages are rendered locally with PDF.js. Your file never leaves your device." },
      { q: "PNG or JPG — which should I choose?", a: "PNG for text, screenshots and line art — it stays sharp. JPG for photos — the files are smaller." },
      { q: "What resolution do the images come out at?", a: "Standard is 72 dpi; High is 144 dpi (2x), which looks better when printed or zoomed." },
      { q: "Can I convert only some pages?", a: "Yes. Enter the pages you want (e.g. 1-3, 5) or leave the field blank for all pages." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["images-to-pdf", "pdf-to-text", "ocr-pdf", "image-resizer"]
  },
  {
    slug: "pdf-to-text", name: "PDF to Text", category: "pdf-tools",
    title: "Free PDF to Text Converter Online",
    description: "Extract the text from a PDF in your browser — free, no upload, no sign-up. Copy it or download a .txt file. Works on text-based PDFs, not scanned images.",
    keywords: "pdf to text, extract text from pdf, pdf text extractor, convert pdf to txt",
    howTo: ["Upload a PDF (up to 20 MB).", "Click Extract Text.", "Read the extracted text in the box.", "Copy it, or download it as a .txt file."],
    formats: "Input: one PDF (up to 20 MB). Output: plain text. Works on text-based PDFs only — scanned PDFs have no text layer; use the OCR tool for those.",
    examples: ["Copying a paragraph out of a research paper without retyping it.", "Extracting the text of a report to search it in an editor."],
    faqs: [
      { q: "Is my PDF uploaded to a server?", a: "No. Text is read locally with PDF.js. Your file never leaves your device." },
      { q: "Why did I get no text from my PDF?", a: "Scanned PDFs are images, not text — they have no text layer to extract. Use the OCR PDF & Images tool instead; it reads text from scanned pages." },
      { q: "Does it keep the formatting?", a: "No. The output is plain text — fonts, columns and tables are not preserved. For editable paragraphs in Word, use the PDF to Word tool." },
      { q: "Can I extract text from a password-protected PDF?", a: "No. Encrypted PDFs cannot be opened in the browser." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["pdf-to-word", "ocr-pdf", "pdf-to-images", "word-counter"]
  },
  {
    slug: "watermark-pdf", name: "Watermark PDF", category: "pdf-tools",
    title: "Free Watermark PDF Online (No Upload)",
    description: "Add a text watermark to every page of a PDF in your browser — free, no upload. Set your own wording, size and opacity, then download the stamped PDF file.",
    keywords: "watermark pdf, add watermark to pdf, pdf watermark online free, stamp pdf",
    howTo: ["Upload a PDF (up to 20 MB).", "Enter the watermark text (e.g. DRAFT).", "Set the opacity and text size.", "Click Add Watermark and download the stamped PDF."],
    formats: "Input: one PDF (up to 20 MB). Output: one PDF with the text stamped diagonally on every page. Text watermark only — no image watermarks. Encrypted PDFs cannot be watermarked.",
    examples: ["Stamping DRAFT across a proposal before sharing it.", "Adding a name as a watermark to a sample document."],
    faqs: [
      { q: "Is my PDF uploaded to a server?", a: "No. Watermarking runs entirely in your browser." },
      { q: "Can the watermark be removed afterwards?", a: "The watermark is drawn into each page as text, so it is part of the PDF — it cannot be toggled off. Keep an unwatermarked copy if you need one." },
      { q: "Can I use an image as a watermark?", a: "Not in this tool — it stamps text only. For a logo or signature image, use the Sign PDF tool, which places an image on a page." },
      { q: "Can I watermark a password-protected PDF?", a: "No. Encrypted PDFs cannot be opened in the browser." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["sign-pdf", "add-page-numbers", "merge-pdf", "rotate-pdf"]
  },
  {
    slug: "add-page-numbers", name: "Add Page Numbers to PDF", category: "pdf-tools",
    title: "Free Add Page Numbers to PDF Online",
    description: "Add page numbers to a PDF in your browser — free, no upload, no sign-up. Choose the position, format and start number, then download the numbered PDF.",
    keywords: "add page numbers to pdf, number pdf pages, pdf page numbers online free",
    howTo: ["Upload a PDF (up to 20 MB).", "Pick a position, a format and a start number.", "Click Add Page Numbers.", "Download the numbered PDF."],
    formats: "Input: one PDF (up to 20 MB). Output: one PDF with a number on every page. Formats: 1, 2, 3… / Page 1… / 1 of 12…. Encrypted PDFs cannot be numbered.",
    examples: ["Numbering a 40-page thesis from the title page.", "Numbering one chapter starting at page 87 to match the full book."],
    faqs: [
      { q: "Is my PDF uploaded to a server?", a: "No. Numbering runs entirely in your browser." },
      { q: "Can I start numbering at a number other than 1?", a: "Yes. Set “Start at” to any number — useful when your PDF is one chapter of a longer document." },
      { q: "What number formats are available?", a: "Plain numbers (1, 2, 3), “Page 1” style, or “1 of 12” style with the total page count." },
      { q: "Can I number a password-protected PDF?", a: "No. Encrypted PDFs cannot be opened in the browser." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["watermark-pdf", "merge-pdf", "split-pdf", "pdf-to-word"]
  },
  {
    slug: "sign-pdf", name: "Sign PDF", category: "pdf-tools",
    title: "Free Sign PDF Online (No Upload)",
    description: "Sign a PDF in your browser — free, no upload, no sign-up. Draw your signature or upload a signature image, place it on the page, then download the signed PDF.",
    keywords: "sign pdf, sign pdf online free, add signature to pdf, esign pdf free",
    howTo: ["Upload a PDF (up to 20 MB).", "Create your signature: draw it, type your name in a handwriting style, upload a signature image, or pick a saved one. Pick an ink colour — black, blue, dark blue, red, or your own.", "Pick the page, then drag the signature on the page preview to the right spot and resize it with the corner handle or size slider.", "Click Sign PDF and download the signed file."],
    formats: "Input: one PDF (up to 20 MB) plus a drawn signature (with your choice of ink colour) or a JPG/PNG signature image. Output: one PDF with the signature image placed where you dragged it on one page. This is a visible signature image, not a certified digital signature.",
    examples: ["Signing a permission slip by drawing a signature with the mouse.", "Stamping a scanned signature onto the last page of a contract."],
    faqs: [
      { q: "Is my PDF uploaded to a server?", a: "No. Signing runs entirely in your browser. Your document and signature never leave your device." },
      { q: "Is this a legally certified digital signature?", a: "No. This tool places a visible signature image on the page. It does not add cryptographic signing or a certificate — for contracts that need a certified signature, use a dedicated e-signature service." },
      { q: "Can I use my own signature image?", a: "Yes. Upload a JPG or PNG — a PNG with a transparent background looks best, because the white box around the signature disappears." },
      { q: "Can I change the ink colour of my drawn signature?", a: "Yes. Pick black, blue, dark blue or red, or choose any colour with the custom picker. Changing the colour re-colours the whole signature you have drawn." },
      { q: "How do I put the signature in the right place?", a: "After you upload the PDF, a preview of the page appears. Drag the signature on the preview to the exact spot, and resize it with the corner handle or the size slider. It is stamped in the same place in the downloaded PDF." },
      { q: "Can I save my signature for next time?", a: "Yes. Press \"Save this signature\" and it is kept in your own browser — your 10 latest signatures, newest first, and you can delete any of them. Saved signatures never leave your device; they are not sent to any server." },
      { q: "Can I type my name instead of drawing?", a: "Yes. Type your name and choose from four handwriting-style looks, in your chosen ink colour. The styles use fonts already on your device, so nothing extra is downloaded." },
      { q: "Can I sign a password-protected PDF?", a: "No. Encrypted PDFs cannot be opened in the browser." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["watermark-pdf", "pdf-to-word", "merge-pdf", "add-page-numbers"]
  },
  {
    slug: "pdf-to-word", name: "PDF to Word", category: "pdf-tools",
    title: "Free PDF to Word Converter (Text-Based)",
    description: "Convert a PDF to an editable Word (.docx) document in your browser — free, no upload. Text-based: it extracts the text, it does not rebuild the layout.",
    keywords: "pdf to word, convert pdf to docx, pdf to word converter free, pdf to editable word",
    howTo: ["Upload a PDF (up to 20 MB).", "Click Convert PDF to Word.", "Wait while the text is extracted page by page.", "Download the .docx file and open it in Word."],
    formats: "Input: one PDF (up to 20 MB). Output: one .docx file with the extracted text as editable paragraphs. Text-based only — layout, fonts, tables and images are NOT rebuilt. Scanned PDFs return no text.",
    examples: ["Turning a PDF report into a Word file to edit one paragraph.", "Converting a PDF essay to Word to reformat it for submission."],
    faqs: [
      { q: "Is my PDF uploaded to a server?", a: "No. Conversion runs entirely in your browser." },
      { q: "Does the Word file keep the PDF's layout?", a: "No. This is a text-based conversion: it extracts the text into editable paragraphs. Fonts, columns, tables and images are not rebuilt — a layout-perfect conversion needs a server-side engine." },
      { q: "What if my PDF is a scan?", a: "Scanned PDFs have no text to extract, so the conversion returns nothing. Use the OCR PDF & Images tool to read the text first, then paste it into Word." },
      { q: "Can I convert a password-protected PDF?", a: "No. Encrypted PDFs cannot be opened in the browser." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["pdf-to-text", "ocr-pdf", "word-counter", "text-case-converter"]
  },
  {
    slug: "ocr-pdf", name: "OCR PDF & Images", category: "pdf-tools",
    title: "Free OCR PDF & Images Online",
    description: "Extract text from a scanned PDF or an image in your browser — free, no upload. OCR runs locally with Tesseract; best on clear, straight scans in English.",
    keywords: "ocr pdf, image to text, ocr online, extract text from image, pdf ocr online, scan to text",
    howTo: ["Upload a scanned PDF, JPG or PNG (up to 20 MB).", "Click Read Text (OCR).", "Wait while Tesseract reads the pages — the engine downloads on first use.", "Copy the text, or download it as a .txt file."],
    formats: "Input: a scanned PDF (first 10 pages are read), JPG or PNG (up to 20 MB). Output: plain text. English only. The OCR engine downloads from a public CDN on first use; your file is never uploaded.",
    examples: ["Reading the text off a scanned letter to paste into an email.", "Extracting the text from a photo of a printed page."],
    faqs: [
      { q: "Is my file uploaded to a server?", a: "No. OCR runs locally in your browser with Tesseract.js — your file never leaves your device. The OCR engine itself (code and English language data) downloads from a public CDN the first time you use it." },
      { q: "Which languages does it read?", a: "English only. Other languages need extra language data, which this tool does not load." },
      { q: "Why is the text full of mistakes?", a: "OCR works best on clear, straight, printed text. Blurry, skewed or handwritten pages misread often — 0 and O, 1 and l are common confusions. Always proofread important text." },
      { q: "How many pages of a PDF are read?", a: "The first 10 pages. Longer PDFs are cut off there to keep the tool fast in the browser." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["pdf-to-text", "pdf-to-word", "pdf-to-images", "word-counter"]
  },
  {
    slug: "html-to-pdf", name: "HTML to PDF", category: "pdf-tools",
    title: "Free HTML to PDF Converter Online",
    description: "Convert HTML code into a PDF in your browser — free, no upload, no sign-up. Paste HTML, preview the rendered page, then download it as a PDF document.",
    keywords: "html to pdf, convert html to pdf, html to pdf online free, webpage to pdf",
    howTo: ["Paste your HTML code (or edit the sample invoice).", "Check the preview — it shows what will be captured.", "Pick a page size and orientation.", "Click Convert HTML to PDF and download the file."],
    formats: "Input: HTML code you paste in. Output: one PDF (A4 or Letter, portrait or landscape). Scripts do not run; complex CSS may render differently than in a browser. Cannot fetch a URL.",
    examples: ["Turning an HTML invoice template into a PDF to send a client.", "Saving a styled HTML report as a PDF for printing."],
    faqs: [
      { q: "Is my HTML uploaded to a server?", a: "No. The page is rendered and captured locally in your browser." },
      { q: "Do scripts in my HTML run?", a: "No. JavaScript does not run in the renderer, and external images may fail to load. Keep the HTML self-contained — inline styles work best." },
      { q: "Why does the PDF look different from my browser?", a: "The renderer (html2canvas) supports common CSS but not everything — complex flexbox/grid layouts, web fonts and some positioning can differ. The preview on the page shows exactly what will be captured." },
      { q: "Can I convert a live website URL?", a: "No. This tool converts HTML code you paste in. It cannot fetch a URL." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["images-to-pdf", "pdf-to-images", "merge-pdf", "word-counter"]
  },
  {
    slug: "site-check", name: "Website Audit Tool (SiteCheck)", category: "seo-tools",
    title: "Free Website Audit Tool Online — Check Your Page SEO",
    description: "Audit a page's on-page SEO in your browser: paste the HTML, get a score out of 70 across 10 checks, with a plain fix for each issue. Free, no sign-up.",
    keywords: "website audit tool, free website audit, seo audit tool, free seo audit, website seo checker, site audit tool, on-page seo checker",
    howTo: ["Open the page you want to check and choose View Source in your browser.", "Select all, copy, and paste the HTML into the box on this page.", "Click Audit this HTML.", "Read the score and the table: each check shows what is wrong and how to fix it.", "Fix the failed checks first, then re-audit the updated HTML."],
    formats: "Paste HTML input (up to about 2 MB). Output: a score out of 70 for the 10 checks that can run in a browser, plus a results table with a fix for each issue. The 3 live checks (HTTPS, page status, load time — 30 points) are not measured in the browser and are listed separately, never guessed.",
    examples: ["A small business homepage pasted in → 65/70, with only the word-count check to fix.", "A page with no title, no meta description and no H1 → 0/70, with a fix listed for every failed check."],
    faqs: [
      { q: "What does this tool check?", a: "Ten checks that can run on pasted HTML: title, meta description, H1, image alt text, links, mobile viewport, page language, canonical link, Open Graph tags and word count. Three more — HTTPS, page status and load time — need a live fetch and are listed as not measured." },
      { q: "Why is the score out of 70, not 100?", a: "The full audit is 100 points. A browser page cannot fetch other websites, so the 30 points for HTTPS, page status and load time cannot be measured here. They are shown separately instead of being guessed. The full 100-point audit runs in the free live demo linked on this page." },
      { q: "Why can I not just paste a URL?", a: "Browsers block a web page from downloading other websites (CORS), and most sites do not allow it. That is why this tool audits HTML you paste in. A server-side fetch is the only honest way to audit a URL, and that is what the live demo does." },
      { q: "Does this tool check backlinks, rankings or traffic?", a: "No. It never claims to. Backlinks, keyword volume, Google rankings and traffic estimates need data sources this tool does not have, so it does not invent them." },
      { q: "Is my HTML uploaded to a server?", a: "No. The audit runs entirely in your browser. Your pasted HTML never leaves your device." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "How do I get the full 100-point live audit?", a: "Use the live demo link in the 'Full live audit by URL' section below, or run the free Python prototype on your own computer with python3 app.py. Both fetch the page server-side, so they can measure HTTPS, status and load time." },
      { q: "What is a good score?", a: "There is no pass mark that guarantees search rankings. Treat 60/70 or above as a solid page, fix every failed check first, and remember that useful content matters more than any single score." }
    ],
    related: ["word-counter", "youtube-title-generator", "youtube-description-generator", "instagram-engagement-calculator", "meta-tag-generator"]
  },
  {
    slug: "access-check", name: "Website Accessibility Checker (AccessCheck)", category: "seo-tools",
    title: "Free Website Accessibility Checker Online — Check WCAG Basics",
    description: "Check a page's accessibility in your browser: paste the HTML, get a score out of 100 across 14 checks, with a plain fix for each issue. Free, no sign-up.",
    keywords: "website accessibility checker, free accessibility checker, wcag checker, accessibility audit tool, alt text checker, colour contrast checker, website accessibility audit",
    howTo: ["Open the page you want to check and choose View Source in your browser.", "Select all, copy, and paste the HTML into the box on this page.", "Click Audit this HTML.", "Read the score and the table: each check shows what is wrong and how to fix it.", "Fix the failed checks first, then re-audit the updated HTML."],
    formats: "Paste HTML input (up to about 2 MB). Output: a score out of 100 for 14 accessibility checks, plus a results table with a fix for each issue. All 14 checks run on pasted HTML, so the browser score is the full 100 points. HTTPS, page status and load time are not part of this tool and are never shown.",
    examples: ["A well-built page pasted in → 100/100, with every check passing.", "A page with no lang attribute, no title, missing alt text and disabled zoom → 0/100, with a fix listed for every failed check."],
    faqs: [
      { q: "What does this tool check?", a: "Fourteen checks that can run on pasted HTML: page language, page title, image alt text, form labels, button names, link text, heading order, colour contrast, zoom, landmarks, duplicate IDs, tab order, media captions and a skip link." },
      { q: "Why is the score out of 100, when SiteCheck is out of 70?", a: "SiteCheck needs a live fetch for 3 of its checks, which a browser page cannot do. AccessCheck's 14 checks all read the pasted HTML, so the browser score is the full 100 points. No check is guessed." },
      { q: "Does a 100/100 score mean my site is WCAG compliant?", a: "No. This is an automated audit aid, not legal advice and not proof of WCAG compliance. Automated checks cover only part of WCAG. Keyboard use, screen-reader announcements and whether alt text is accurate still need a person to check." },
      { q: "Why is colour contrast sometimes not measured?", a: "Contrast is measured only from colour pairs in inline styles and <style> blocks. If your text colour comes from an external stylesheet, the tool says so and gives half points instead of inventing a result. Check external CSS colours with a browser contrast tool." },
      { q: "Is my HTML uploaded to a server?", a: "No. The audit runs entirely in your browser. Your pasted HTML never leaves your device." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "How do I audit a URL directly?", a: "Use the free Python prototype (audit.py + app.py) on your own computer with python3 app.py, or the live demo link on the tool page once it exists. Both fetch the page server-side." },
      { q: "What is a good score?", a: "There is no pass mark that proves a site is accessible. Treat 90/100 or above as a solid page, fix every failed check first, and test the page with a keyboard and a screen reader." }
    ],
    related: ["site-check", "word-counter", "youtube-title-generator"]
  },
  {
    slug: "resume-ats-checker", name: "Resume ATS Checker", category: "text-tools",
    title: "Free Resume ATS Checker Online — Check Your CV",
    description: "Check your CV against a job description in your browser: paste both texts, get a score out of 100 across 8 checks, with a plain fix for each. Free, no sign-up.",
    keywords: "resume ats checker, free ats checker, cv checker, ats resume checker, resume score checker, cv keyword checker",
    howTo: ["Copy the text from your CV document and paste it into the first box.", "Paste the full job description into the second box.", "Click Check my CV.", "Read the score and the table: each check shows what is wrong and how to fix it.", "Fix the failed checks first, then re-check with the same job description."],
    formats: "Paste text input: CV text and a job description. Output: a score out of 100 for 8 checks, plus a results table with a fix for each issue. Text only — the tool cannot parse a PDF or Word file, and it cannot see tables, graphics or layout in the file.",
    examples: ["A complete CV with contact details, sections, numbers and the job's keywords → 100/100.", "A short CV with no contact details, no sections and no numbers → 5/100, with a fix listed for every failed check."],
    faqs: [
      { q: "What does this tool check?", a: "Eight checks: contact details, sections (Experience, Education, Skills), keyword match against the job description, action verbs, measurable results, length, dates and formatting." },
      { q: "Is this the score an employer's ATS gives?", a: "No. This score is this tool's own check. It is not the score an employer's applicant tracking system gives, and it does not predict hiring. No text check can know how a real ATS parses a file." },
      { q: "Why do I need to paste a job description?", a: "The keyword check compares your CV with the top 20 keywords from the job description. Without it, that check (25 points) cannot be measured, and the tool says so instead of guessing." },
      { q: "Should I add keywords I do not have?", a: "No. Add missing keywords only where you really have that skill or experience. A keyword match is not a qualification, and a recruiter will check." },
      { q: "Can it read my PDF CV?", a: "No. This version reads pasted text only. Copy the text from your CV document and paste it here." },
      { q: "Is my CV uploaded to a server?", a: "No. The check runs entirely in your browser. Your CV text never leaves your device." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "What is a good score?", a: "There is no score that guarantees an interview. Treat 80/100 or above as a solid CV for that job, fix every failed check first, and tailor the CV to each job you apply for." }
    ],
    related: ["word-counter", "text-case-converter", "site-check"]
  },
  {
    slug: "csv-data-cleaner", name: "CSV Data Cleaner and Analyzer", category: "text-tools",
    title: "Free CSV Data Cleaner Online — Remove Duplicates and Empty Rows",
    description: "Clean a messy CSV in your browser: remove empty and duplicate rows and empty columns, trim spaces, and see column stats. Free, no sign-up, nothing uploaded.",
    keywords: "csv cleaner, free csv cleaner, clean csv online, remove duplicate rows csv, csv analyzer, csv data cleaner",
    howTo: ["Paste your CSV text, or click Open a CSV file and choose the file.", "Click Clean this CSV.", "Read the report: how many empty rows, duplicate rows and empty columns were removed, and how many cells were trimmed.", "Check the column table and the cleaned CSV, then copy or download it."],
    formats: "Input: pasted CSV text or a CSV file opened in the browser. Output: a cleaned CSV to copy or download, a plain-English report, and column stats (blank, unique, and min/max/average for number columns). No row limit is set by the tool, but a very large file may be slow in the browser.",
    examples: ["A messy export with duplicate rows, a blank row and an empty column → 8 rows in, 4 rows out, with every change counted.", "An already clean CSV → 4 rows in, 4 rows out, with 0 rows removed."],
    faqs: [
      { q: "What does this tool change in my CSV?", a: "Only four things: it trims spaces from cells, removes rows that are entirely empty, removes exact duplicate rows, and removes columns that are entirely empty. Every change is counted and reported." },
      { q: "Does it fill in blank cells?", a: "No. It never invents values for blank cells, and it never changes date formats or numbers. Blank cells that remain are reported, so you can fill them in yourself." },
      { q: "Is my data uploaded to a server?", a: "No. The file is read in your browser and never leaves your device. Nothing is stored." },
      { q: "What do the column stats mean?", a: "For each column: how many values are blank, how many are unique, and — for columns of numbers — the minimum, maximum and average. Use them to spot a column that is mostly blank or mostly the same value." },
      { q: "Does it handle quoted fields with commas?", a: "Yes. Fields in double quotes, including commas and escaped quotes inside them, are parsed as one field." },
      { q: "Is it free?", a: "Yes, free with no sign-up, and no row limit is set by the tool." },
      { q: "Should I trust the cleaned file without checking?", a: "No. Check the cleaned file before you use it for anything important — especially if it contains other people's personal data." }
    ],
    related: ["word-counter", "text-case-converter", "site-check", "json-formatter"]
  },
  {
    slug: "youtube-title-description-analyzer", name: "YouTube Title and Description Analyzer", category: "youtube-tools",
    title: "Free YouTube Title and Description Analyzer Online",
    description: "Analyse a YouTube title and description in your browser: add your keyword and tags, get a score out of 100 across 8 checks, with a plain fix for each issue.",
    keywords: "youtube title analyzer, youtube description analyzer, youtube title checker, video title analyzer, youtube seo checker, youtube title score",
    howTo: ["Paste your video title.", "Type your main keyword — the phrase a viewer would search for.", "Paste your video description and your tags (comma-separated).", "Click Analyse title and description.", "Read the score and the table: each check shows what is wrong and how to fix it."],
    formats: "Paste text input: title, description, main keyword and tags. Output: a score out of 100 for 8 checks, plus a results table with a fix for each issue. Text only — the tool does not connect to your channel and does not read your video.",
    examples: ["A 53-character title with the keyword near the start, a 500+ character description with timestamps, a link and a call to action, and 8 tags → 100/100.", "A short all-caps title with spam words and a 14-character description → 17/100, with a fix listed for every failed check."],
    faqs: [
      { q: "What does this tool check?", a: "Eight checks: title length, title clarity, keyword in the title, keyword in the description, description length, description structure (timestamps, links, call to action), tags and word repetition." },
      { q: "Will a high score get me more views?", a: "No score can guarantee views. A good title improves the chance of being clicked, it cannot guarantee it. The video itself has to deliver on the promise." },
      { q: "Does it connect to my YouTube channel?", a: "No. It reads only the text you paste. It does not access your account, your videos or YouTube's data." },
      { q: "Why do I need to type a keyword?", a: "The keyword checks compare your title and description with the phrase a viewer would search for. Without it, those checks cannot be measured, and the tool says so instead of guessing." },
      { q: "How long should a title be?", a: "YouTube allows 100 characters, but about 40-70 characters shows well in search. Longer titles are cut off." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "What is a good score?", a: "Treat 80/100 or above as a solid title and description. Fix every failed check first — especially a missing keyword and a description under 200 characters." }
    ],
    related: ["youtube-title-generator", "youtube-description-generator", "youtube-hashtag-generator", "youtube-tag-generator"]
  },
  {
    slug: "privacy-policy-terms-generator", name: "Privacy Policy and Terms Generator", category: "text-tools",
    title: "Free Privacy Policy and Terms Generator Online",
    description: "Generate a privacy policy, terms, cookie policy and disclaimer for your site in your browser from your own details. Free templates, not legal advice.",
    keywords: "privacy policy generator, free privacy policy generator, terms of use generator, cookie policy generator, website legal pages generator, disclaimer generator",
    howTo: ["Enter your site name and a contact email address.", "Fill in the optional details: site URL, owner, country, effective date, third-party services.", "Tick the data your site collects and choose which cookies it uses.", "Click Generate the 4 documents.", "Read each document, fix anything that does not fit your site, then copy or download it."],
    formats: "Form input: site name, contact email, and optional details. Output: four plain-text documents (Privacy Policy, Terms of Use, Cookie Policy, Disclaimer) to copy or download, together or one at a time.",
    examples: ["A small bakery site with a contact form and analytics cookies → 4 documents, each filled in with the site name, email and cookie choice.", "A site that collects nothing → a privacy policy that says so plainly, instead of inventing data collection."],
    faqs: [
      { q: "Are these documents legal advice?", a: "No. They are general templates, not legal advice. They do not claim compliance with GDPR, CCPA or any other law, and they do not update when laws change. Have a lawyer review them before you rely on them." },
      { q: "What does the generator put in the documents?", a: "Only the facts you enter: your site name, contact email, what data you collect, which cookies you use, and any third-party services you name. Nothing else is invented." },
      { q: "What if my site collects payments or children's data?", a: "Do not rely on a template. A site that collects payments, health data or children's data needs a lawyer." },
      { q: "Does it cover GDPR or CCPA?", a: "No. It does not claim compliance with any law. If your site serves visitors in the EU or California, get proper legal advice." },
      { q: "Is my business information uploaded?", a: "No. The documents are generated in your browser. Your details never leave your device." },
      { q: "Is it free?", a: "Yes, free with no sign-up." },
      { q: "Do I need all four documents?", a: "Most small sites need at least a privacy policy and terms of use before running ads or collecting emails. The cookie policy matters if your site sets cookies, and the disclaimer matters if your site gives advice or information people might rely on." }
    ],
    related: ["word-counter", "text-case-converter", "site-check", "password-generator"]
  },
  {
    slug: "qr-code-generator", name: "QR Code Generator", category: "image-tools",
    title: "Free QR Code Generator Online",
    description: "Create a QR code from any text or link right in your browser, choose the size and error correction level, and download it as a PNG image. Free, no sign-up.",
    keywords: "qr code generator, free qr code generator, qr code maker, create qr code online, qr code for link, qr code png download",
    howTo: ["Type or paste the text or link the QR code should contain.", "Choose the image size and error correction level.", "Click Generate QR Code and check the preview.", "Download the QR code as a PNG image."],
    formats: "Text or link input, up to 2,000 characters. Output: a PNG QR code at 256, 512 or 1,024 pixels. Very long text may not fit in one QR code — shorter links scan more reliably.",
    examples: ["A shop's Instagram profile link → a 512-pixel QR code PNG for a counter card.", "A Wi-Fi network name and password as plain text → a QR code guests can scan to read the details."],
    faqs: [
      { q: "Does the QR code expire?", a: "No. The code contains your text or link directly, so it keeps working as long as the link itself works. There is no redirect service in between that could switch it off." },
      { q: "What should I put in a QR code?", a: "A full web address starting with https:// is the right choice for links. You can also encode plain text, an email address, or a phone number written as tel:+92... so phones offer to call it." },
      { q: "What does the error correction level do?", a: "It adds backup data so the code still scans if part of it is dirty or damaged. Higher levels survive more damage but make the pattern denser, so very long text may no longer fit." },
      { q: "Which size should I download?", a: "256 pixels is fine on screen. Choose 512 or 1,024 pixels for print, so the edges stay sharp on paper, posters and packaging." },
      { q: "Why will my long text not generate?", a: "A QR code has a fixed capacity. Long text needs a denser pattern, and past the limit it cannot be encoded at all. Shorten the text, or lower the error correction level, and try again." },
      { q: "Is my text uploaded to a server?", a: "No. The QR code is drawn in your browser. Your text or link never leaves your device." },
      { q: "Is it free?", a: "Yes, free with no sign-up and no watermark on the downloaded PNG." }
    ],
    related: ["image-compressor", "image-resizer", "jpg-to-png-converter", "webp-converter"]
  },
  {
    slug: "webp-converter", name: "WebP Converter", category: "image-tools",
    title: "Free WebP Converter Online",
    description: "Convert JPG, PNG or GIF images to WebP in your browser with a quality slider, compare the file size before and after, and download it. Free, no upload.",
    keywords: "webp converter, convert to webp, jpg to webp, png to webp, image to webp converter, webp converter online free",
    howTo: ["Choose a JPG, PNG, GIF, BMP or WebP image up to 20 MB.", "Move the quality slider — 80 is a sensible start for photos.", "Click Convert to WebP and compare the new file size.", "Download the WebP image."],
    formats: "Input: JPG, PNG, GIF, BMP or WebP up to 20 MB. Output: one WebP image at the same dimensions. Animation is not preserved — an animated GIF converts its first frame only. Transparency from a PNG is kept.",
    examples: ["A 900 KB JPG product photo at quality 80 → a WebP file that is usually much smaller at similar visual quality.", "A PNG logo with a transparent background → a WebP that keeps the transparency."],
    faqs: [
      { q: "Why convert images to WebP?", a: "WebP files are usually smaller than JPG or PNG files of similar quality, so pages load faster. Modern browsers support WebP, which makes it a practical default for website images." },
      { q: "Does converting to WebP lose quality?", a: "At quality settings below 100, WebP uses lossy compression like JPG, so some detail is discarded to save space. Quality 100 keeps the most detail but is not guaranteed to be fully lossless in the browser." },
      { q: "What happens to an animated GIF?", a: "Only the first frame is converted. The browser canvas this tool uses cannot keep GIF animation, so use a dedicated GIF tool if the animation matters." },
      { q: "Is transparency kept?", a: "Yes. If your PNG has a transparent background, the WebP output keeps it. JPG files have no transparency to keep." },
      { q: "Which quality setting should I use?", a: "Start at 80 for photos and check the preview at full size. Lower it for smaller files, raise it if you see blur or blocky patches around edges and text." },
      { q: "Is my image uploaded to a server?", a: "No. Conversion uses the Canvas API in your browser. Your image never leaves your device." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    // Contextual in-body links to related tools (patch 097).
    contextLinks: [
      { slug: "image-compressor", anchor: "compress the image", before: "WebP is usually smaller, but a large photo can still be heavy. To shrink it further, ", after: " to a target size in KB." },
    ],
    related: ["image-compressor", "jpg-to-png-converter", "image-resizer", "qr-code-generator"]
  },
  {
    slug: "meta-tag-generator", name: "Meta Tag Generator", category: "seo-tools",
    title: "Free Meta Tag Generator Online",
    description: "Build title, description, Open Graph and Twitter meta tags for your page from a simple form, then copy or download the ready HTML. Free, right in your browser.",
    keywords: "meta tag generator, meta tags generator, open graph generator, og tag generator, twitter card generator, seo meta tags",
    howTo: ["Enter your page title and meta description.", "Add the page URL, share image URL and site name.", "Choose the page type, robots setting and Twitter card type.", "Click Generate Meta Tags, then copy or download the HTML."],
    formats: "Form input: title, description, URLs and display options. Output: ready-to-paste HTML — title, description, canonical, robots, Open Graph and Twitter tags. Empty fields are left out instead of guessed.",
    examples: ["A bakery homepage title and description → a full tag set with og:title, og:description and a summary_large_image Twitter card.", "A draft page set to noindex, follow → a robots tag that keeps it out of search results while links still count."],
    faqs: [
      { q: "Where do I paste the generated tags?", a: "Inside the <head> section of your page's HTML, before the closing </head> tag. Replace any existing title or description tags so the page does not carry duplicates." },
      { q: "What are Open Graph tags for?", a: "They tell Facebook, WhatsApp, LinkedIn and similar apps what title, description and image to show when someone shares your link. Without them, the app guesses from the page content." },
      { q: "How long should the title and description be?", a: "Keep the title short enough to show in full — around 60 characters is a common guide. A description of about 150–160 characters usually fits the space search results allow. The tool warns you when you go past these guides." },
      { q: "What does the robots setting do?", a: "It tells search engines whether to index the page and follow its links. Use index, follow for normal pages, and noindex for drafts, thank-you pages or anything you do not want in search results." },
      { q: "Do meta tags guarantee better rankings?", a: "No. Clear titles and descriptions help search engines and people understand the page, and can earn more clicks, but no tag can guarantee a position." },
      { q: "Is my page information uploaded?", a: "No. The tags are built in your browser from what you type. Nothing is sent to a server." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    // Contextual in-body links to related tools (patch 097).
    contextLinks: [
      { slug: "word-counter", anchor: "word and character counter", before: "Drafting the title and description text first? The ", after: " counts it live, so you can keep each tag within the length search engines show." },
    ],
    related: ["site-check", "access-check", "word-counter", "privacy-policy-terms-generator"]
  },
  {
    slug: "json-formatter", name: "JSON Formatter and Validator", category: "text-tools",
    title: "Free JSON Formatter Online",
    description: "Format, validate and minify JSON in your browser with clear error line and column numbers, key counts and nesting depth shown. Free, private, no sign-up.",
    keywords: "json formatter, json validator, format json online, json beautifier, json minify, validate json",
    howTo: ["Paste your JSON into the box, or load the sample.", "Choose an indent of 2 spaces, 4 spaces or a tab.", "Click Format to pretty-print, Minify to compress, or Validate to check it.", "Copy or download the result."],
    formats: "Text input: any JSON value — object, array, string, number, boolean or null. Output: formatted or minified JSON, or a validation result with the error line and column, total key count and nesting depth.",
    examples: ["A one-line API response pasted in → readable JSON with 2-space indent and sorted structure you can scan.", "JSON with a missing comma → an error message naming the exact line and column to fix."],
    faqs: [
      { q: "What does the validator check?", a: "That the text is legal JSON: matched brackets, quoted keys, commas in the right places and valid values. When it is not, the tool reports the line and column where parsing failed." },
      { q: "What is the difference between format and minify?", a: "Format adds line breaks and indentation so people can read the structure. Minify removes all unnecessary whitespace so the file is as small as possible for sending or storing." },
      { q: "Does formatting change my data?", a: "No. Formatting only changes whitespace between tokens. Keys, values and their order stay exactly as they were." },
      { q: "Why does my JSON fail validation?", a: "Common causes are trailing commas, single quotes instead of double quotes, unquoted keys, and comments — none of which JSON allows. The error line and column point at the first problem found." },
      { q: "What do key count and depth mean?", a: "Key count is the total number of object keys at every level. Depth is how deeply objects and arrays nest inside each other. Both help you judge the size and shape of a payload quickly." },
      { q: "Is my JSON uploaded to a server?", a: "No. Parsing and formatting run in your browser. Your JSON — including any keys or tokens inside it — never leaves your device." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["text-case-converter", "word-counter", "csv-data-cleaner", "password-generator"]
  },
  {
    slug: "password-generator", name: "Password Generator", category: "text-tools",
    title: "Free Password Generator Online",
    description: "Generate a strong random password in your browser with your choice of length and character types. Nothing is sent or stored anywhere. Free, no sign-up needed.",
    keywords: "password generator, strong password generator, random password generator, secure password generator, create password online",
    howTo: ["Choose a length — 16 characters or more is a good default.", "Tick the character types to include: lowercase, uppercase, numbers and symbols.", "Optionally exclude look-alike characters such as 0, O, 1 and l.", "Click Generate Password, then copy it into your password manager."],
    formats: "Options input: length from 8 to 64 characters and four character types. Output: one random password with an entropy estimate in bits. Generated with crypto.getRandomValues in your browser; never sent or stored.",
    examples: ["Length 16 with all four types → a password like a mix of letters, digits and symbols, with an entropy estimate above 90 bits.", "Length 24 with symbols off → a long letters-and-numbers password for a system that rejects symbols."],
    faqs: [
      { q: "How is the password generated?", a: "With crypto.getRandomValues, the browser's cryptographic random source — the same kind of randomness used for security keys. It is not Math.random, and the result is not predictable from earlier passwords." },
      { q: "What does the entropy estimate mean?", a: "It estimates how many bits of randomness the password contains, based on its length and the size of the character pool. More bits means more guesses an attacker would need. It is an estimate for comparing settings, not a promise about any one password." },
      { q: "How long should my password be?", a: "Use at least 16 characters where the site allows it, and a different password for every account. Length matters more than clever substitutions like replacing a with @." },
      { q: "What are ambiguous characters?", a: "Characters that look alike in many fonts, such as 0 and O or 1, l and I. Excluding them helps when you must read or type the password by hand, at a small cost in pool size." },
      { q: "Is the password stored anywhere?", a: "No. It exists only on this page until you copy it. Nothing is sent to a server, saved in browser storage, or logged. Save it in a password manager, then close the tab." },
      { q: "Should I reuse this password on other sites?", a: "No. Generate a fresh one for each account, so a leak on one site cannot unlock the others. Turn on two-factor authentication where it is offered." },
      { q: "Is it free?", a: "Yes, free with no sign-up." }
    ],
    related: ["json-formatter", "text-case-converter", "word-counter", "privacy-policy-terms-generator"]
  },
  {
    slug: "video-link-toolkit", name: "Video Link Toolkit", category: "social-video-tools",
    title: "Free Video Link Toolkit Online",
    description: "Paste a link from YouTube, TikTok, Facebook, Instagram, Pinterest, X, Snapchat, Reddit, LinkedIn, Vimeo, Dailymotion, Twitch, Threads, Likee or Rumble to get its ID and clean share link. Free.",
    keywords: "video link toolkit, youtube thumbnail download, youtube embed code generator, clean share link, remove tracking parameters, youtube timestamp link, playlist link extractor, video id finder",
    howTo: ["Paste a video link from any of the 15 Social Video Tools platforms — or up to 1000 links, one per line.", "Click Analyze Link to see the platform, ID and clean share link with tracking parameters removed.", "For YouTube, download the thumbnail image, copy the embed code, or build a link that starts at a set second.", "Copy the clean links, or download the whole batch as CSV or TXT."],
    formats: "Link input: YouTube (watch, Shorts, live, youtu.be, playlist), TikTok, Facebook, Pinterest, Instagram, X and Vimeo links, up to 1000 at once; or a direct .mp4, .webm, .mov or .mp3 file link for a file you own. Output: platform, ID, clean share link, YouTube thumbnail images, embed code, playlist and timestamp links, CSV/TXT export. This tool does not download videos from any platform.",
    examples: ["A youtu.be link with a si tracking code → the video ID, a clean youtube.com/watch link, thumbnail downloads and responsive embed code.", "A batch of TikTok, Instagram Reel and Facebook links → one clean link each, exported as a CSV for your content calendar."],
    faqs: [
      { q: "Does this tool download videos from YouTube or TikTok?", a: "No. It never downloads or rips videos from any platform and it does not remove watermarks. It reads the structure of a link you paste — platform, ID, clean share link, YouTube thumbnail, embed code, playlist and timestamp links. To save a video, use the platform's official options, and only for content you own or have permission for." },
      { q: "How do I download my own YouTube video?", a: "Open YouTube Studio, go to Content, open the video's menu and choose Download. YouTube gives you the file you uploaded. The tool page lists the official own-content steps for TikTok, Facebook, Instagram and Pinterest as well; menu names may vary slightly by app version." },
      { q: "Why is the max-resolution thumbnail missing?", a: "Older or low-resolution uploads have no 1280 × 720 thumbnail on YouTube's image server, so maxresdefault can return a placeholder or nothing. The high-quality (480 × 360) and medium (320 × 180) sizes exist for nearly every video." },
      { q: "What does the clean share link remove?", a: "Tracking parameters such as si, utm_source, fbclid and igsh, plus anything the video does not need. The clean link points at the same video and is safe to share in documents, descriptions and messages." },
      { q: "Can it read a whole playlist?", a: "It extracts the playlist ID and gives you the clean playlist link from any watch or playlist address. It does not list or download the videos inside a playlist — open the playlist on YouTube for that, and use batch mode here to clean up to 1000 links at once, select rows, and export or copy the clean links, or download YouTube thumbnails one by one as separate image files — no zip file is created." },
      { q: "What is the direct file download for?", a: "If you paste a direct link to your own .mp4, .webm, .mov or .mp3 file — for example a file on your own website or storage — the tool shows the file name and a download button. Only download files you own or have permission to use." },
      { q: "Is my link uploaded to a server? Does it use AI?", a: "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded. The only network request is the YouTube thumbnail preview, which your browser loads from YouTube's image server." }
    ],
    contextLinks: [
      { slug: "youtube-thumbnail-resizer", anchor: "YouTube thumbnail resizer", before: "Downloaded a thumbnail that needs resizing for a new upload? Fit it to 1280 × 720 with the ", after: "." },
    ],
    related: ["youtube-link-toolkit", "tiktok-link-toolkit", "facebook-link-toolkit", "instagram-link-toolkit", "pinterest-link-toolkit", "x-link-toolkit", "vimeo-link-toolkit", "twitch-link-toolkit"]
  },
  {
    slug: "youtube-link-toolkit", name: "YouTube Link Toolkit", category: "social-video-tools",
    title: "Free YouTube Link Toolkit Online",
    description: "Paste a YouTube watch, Shorts, live or playlist link to get the video ID, clean share link, thumbnail images, embed code and timestamp links. Free.",
    keywords: "youtube link toolkit, youtube thumbnail download, youtube video id finder, youtube embed code generator, youtube timestamp link, youtube playlist link, clean youtube link",
    howTo: ["Paste a YouTube watch, Shorts, live, youtu.be or playlist link — or up to 1000 links, one per line.", "Click Analyze Link to see the video or playlist ID and the clean share link with tracking parameters removed.", "Download the thumbnail image, copy the responsive embed code, or build a link that starts at a set second.", "In batch mode, select rows and export CSV/TXT, copy clean links, or download thumbnails one by one as separate image files."],
    formats: "Link input: YouTube watch, Shorts, live, embed, youtu.be and playlist links, up to 1000 at once in batch mode. Output: video/playlist ID, clean share link, thumbnail images in three sizes, youtube-nocookie embed code, playlist and timestamp links, CSV/TXT export. This tool does not download YouTube videos and creates no zip files.",
    examples: ["A youtu.be link with a si tracking code → the 11-character video ID, a clean youtube.com/watch link and thumbnail downloads.", "A watch link with a list parameter → the video ID plus the clean playlist link, ready to share without the tracking codes."],
    faqs: [
      { q: "Does this tool download YouTube videos?", a: "No. It never downloads or rips YouTube videos. It reads the structure of a link you paste — video ID, clean share link, thumbnail image, embed code, playlist and timestamp links. To save your own upload, use YouTube Studio → Content → the video's menu → Download." },
      { q: "How do I find a YouTube video ID from a link?", a: "Paste the link here. The ID is the 11-character code after v= in a watch link, or after the slash in youtu.be, Shorts and live links. The tool shows it next to the clean share link." },
      { q: "Why is the max-resolution thumbnail missing?", a: "Older or low-resolution uploads have no 1280 × 720 thumbnail on YouTube's image server, so maxresdefault can return a placeholder or nothing. The high-quality (480 × 360) and medium (320 × 180) sizes exist for nearly every video." },
      { q: "How do I make a YouTube link that starts at a set time?", a: "Paste the link, type the start second in the Start at box, and copy the timestamp link. It adds a t parameter, for example t=90s for 1 minute 30 seconds." },
      { q: "Can it clean a whole playlist of links?", a: "Paste up to 1000 links, one per line. Duplicates are removed, you can select rows with the checkboxes, and then export CSV or TXT, copy the clean links, or download the thumbnails one by one as separate image files. No zip file is created, and your browser may ask permission for multiple downloads. A single playlist link gives you the clean playlist address; the tool does not list the videos inside it." },
      { q: "What embed code does it generate?", a: "A privacy-enhanced youtube-nocookie iframe, responsive by default so it keeps 16:9 and fills its container. Untick the responsive box for a fixed 560 × 315 player." },
      { q: "Does it work for Shorts, live streams and Watch links?", a: "Yes. Shorts, live, embed, youtu.be and normal Watch links all carry the same 11-character video ID, so the tool reads each form, labels Shorts and live streams, and returns the clean Watch link, thumbnails and embed code." },
      { q: "Is my link uploaded to a server? Does it use AI?", a: "No to both. Parsing runs in your browser with plain link rules, not AI. The only network request is the thumbnail preview, which your browser loads from YouTube's image server." }
    ],
    contextLinks: [
      { slug: "video-link-toolkit", anchor: "Video Link Toolkit hub", before: "Working with TikTok, Facebook, Instagram or Pinterest links as well? The ", after: " reads every platform in one batch." },
    ],
    related: ["video-link-toolkit", "tiktok-link-toolkit", "facebook-link-toolkit", "instagram-link-toolkit", "pinterest-link-toolkit"]
  },
  {
    slug: "tiktok-link-toolkit", name: "TikTok Link Toolkit", category: "social-video-tools",
    title: "Free TikTok Link Toolkit Online",
    description: "Paste a TikTok video link to get the video ID, creator username and a clean share link with tracking parameters removed. Free, in your browser.",
    keywords: "tiktok link toolkit, tiktok video id finder, clean tiktok link, remove tracking parameters tiktok, tiktok embed code, tiktok share link",
    howTo: ["Copy the full TikTok link from the address bar or the Share menu — the @user/video form works best.", "Paste it here and click Analyze Link.", "Read the video ID and creator username, then copy the clean share link with tracking parameters removed.", "For an embed, use Share → Embed on TikTok for the official code."],
    formats: "Link input: full TikTok @user/video or @user/photo links; vm/vt short links are recognised but their ID cannot be read without following them, which this tool does not do. Output: video ID, creator username, clean share link, embed guidance. This tool does not download TikTok videos or remove watermarks.",
    examples: ["A @creator/video link with _r and _t tracking codes → the numeric video ID, the @creator username and a clean tiktok.com link.", "A vm.tiktok.com short link → an honest note that the ID is hidden until TikTok resolves it, plus the clean short link."],
    faqs: [
      { q: "Does this tool download TikTok videos or remove the watermark?", a: "No. It never downloads TikTok videos and it does not remove watermarks. It reads the structure of a link you paste — video ID, creator username and clean share link. To save your own video, open it in the TikTok app and use Share → Save video." },
      { q: "Why can it not read my vm.tiktok.com link?", a: "vm and vt links are short redirects: the video ID only appears after TikTok resolves them. This tool does not follow redirects, so open the link first, then paste the full @user/video address it lands on." },
      { q: "Where is the TikTok video ID in a link?", a: "In a full link it is the long number after /video/ — for example tiktok.com/@creator/video/7300000000000000000. The tool shows it next to the creator username." },
      { q: "What does the clean share link remove?", a: "Tracking parameters such as _r, _t, share_id and utm codes. The clean link opens the same video and is safe to put in documents, descriptions and messages." },
      { q: "How do I embed a TikTok video on my website?", a: "Use TikTok's official route: open the video, tap Share, then Embed, and copy the code TikTok gives you. This tool does not invent embed code, because TikTok's official snippet carries the attribution TikTok requires." },
      { q: "Can I clean many TikTok links at once?", a: "Yes — the Video Link Toolkit hub accepts up to 1000 mixed-platform links, removes duplicates, and exports the clean links as CSV or TXT. This page is the single-link TikTok view." },
      { q: "Is my link uploaded to a server? Does it use AI?", a: "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded." }
    ],
    contextLinks: [
      { slug: "video-link-toolkit", anchor: "Video Link Toolkit hub", before: "Cleaning links from several platforms together? The ", after: " handles up to 1000 mixed links in one batch." },
    ],
    related: ["video-link-toolkit", "youtube-link-toolkit", "facebook-link-toolkit", "instagram-link-toolkit", "pinterest-link-toolkit"]
  },
  {
    slug: "facebook-link-toolkit", name: "Facebook Link Toolkit", category: "social-video-tools",
    title: "Free Facebook Link Toolkit Online",
    description: "Paste a Facebook watch, reel or share link to get the video ID and a clean share link with tracking parameters removed. Free, in your browser.",
    keywords: "facebook link toolkit, facebook video id finder, clean facebook link, facebook reel link, remove fbclid, facebook embed guidance",
    howTo: ["Copy a Facebook watch, reel or share link from the address bar or the Share menu.", "Paste it here and click Analyze Link.", "Read the video or Reel ID and copy the clean share link with fbclid and other tracking removed.", "For an embed, use Share → Embed on Facebook for the official code."],
    formats: "Link input: Facebook watch (?v=), /reel/, /videos/ and /share/v or /share/r links; fb.watch short links are recognised but their ID cannot be read without following them, which this tool does not do. Output: video/Reel ID, page name where the link carries one, clean share link, embed guidance. This tool does not download Facebook videos.",
    examples: ["A watch link with an fbclid tracking code → the numeric video ID and a clean facebook.com/watch link.", "A /share/r link from the mobile app → the share code and a clean share link, with the Reel marked as a Reel."],
    faqs: [
      { q: "Does this tool download Facebook videos?", a: "No. It never downloads Facebook videos or Reels. It reads the structure of a link you paste — ID and clean share link. For your own content, use the video's menu → Download video where offered, or Settings → Download Your Information." },
      { q: "Why can it not read my fb.watch link?", a: "fb.watch links are short redirects: the real video ID only appears after Facebook resolves them. This tool does not follow redirects, so open the link first, then paste the watch or reel address it lands on." },
      { q: "Where is the Facebook video ID in a link?", a: "In a watch link it is the number after v=; in a reel or videos link it is the number at the end of the path. The tool shows it next to the clean share link, plus the page name when the link carries one." },
      { q: "What does the clean share link remove?", a: "Tracking parameters such as fbclid and utm codes. The clean link opens the same video or Reel and is safe to share in documents, descriptions and messages." },
      { q: "How do I embed a Facebook video on my website?", a: "Use Facebook's official route: open the video, choose Share → Embed, and copy the code Facebook gives you. This tool does not invent embed code, because the official snippet handles permissions and attribution correctly." },
      { q: "Does it work for Facebook Watch and Reels links?", a: "Yes. Watch links (?v=), /reel/ links, /videos/ links and /share/v or /share/r links are all read and labelled Video or Reel. fb.watch short links hide the ID until Facebook resolves them, so open those first and paste the full address." },
      { q: "Can I clean many Facebook links at once?", a: "Yes — the Video Link Toolkit hub accepts up to 1000 mixed-platform links, removes duplicates, and exports the clean links as CSV or TXT. This page is the single-link Facebook view." },
      { q: "Is my link uploaded to a server? Does it use AI?", a: "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded." }
    ],
    contextLinks: [
      { slug: "video-link-toolkit", anchor: "Video Link Toolkit hub", before: "Cleaning links from several platforms together? The ", after: " handles up to 1000 mixed links in one batch." },
    ],
    related: ["video-link-toolkit", "youtube-link-toolkit", "tiktok-link-toolkit", "instagram-link-toolkit", "pinterest-link-toolkit"]
  },
  {
    slug: "instagram-link-toolkit", name: "Instagram Link Toolkit", category: "social-video-tools",
    title: "Free Instagram Link Toolkit Online",
    description: "Paste an Instagram Reel or post link to get its shortcode, username where present, and a clean share link with tracking removed. Free, in your browser.",
    keywords: "instagram link toolkit, instagram reel link, instagram shortcode finder, clean instagram link, remove igsh, instagram embed guidance",
    howTo: ["Copy an Instagram Reel or post link from the address bar or the Share menu.", "Paste it here and click Analyze Link.", "Read the shortcode and username where the link carries one, then copy the clean share link with igsh tracking removed.", "For an embed, use the post's ••• menu → Embed on Instagram for the official code."],
    formats: "Link input: Instagram /reel/, /reels/, /p/ and /tv/ links, with or without the username in the path. Output: shortcode, username where present, clean share link, embed guidance. This tool does not download Instagram Reels, posts or stories.",
    examples: ["A Reel link with an igsh tracking code → the shortcode and a clean instagram.com/reel link.", "A username/reel link copied from a profile → the shortcode plus the @username read from the path."],
    faqs: [
      { q: "Does this tool download Instagram Reels or posts?", a: "No. It never downloads Instagram content. It reads the structure of a link you paste — shortcode, username where present, and clean share link. For your own content, use Accounts Centre → Your information and permissions → Download your information." },
      { q: "What is an Instagram shortcode?", a: "It is the letter-and-number code in a Reel or post link, for example the Cabc123XYZ_ in instagram.com/reel/Cabc123XYZ_/. It identifies the post; it is not the numeric media ID Instagram uses internally." },
      { q: "Why is no username shown for my link?", a: "Most shared Reel and post links contain only the shortcode, not the account name. When the link carries the username in its path, the tool shows it; otherwise open the link on Instagram to see the account." },
      { q: "What does the clean share link remove?", a: "Tracking parameters such as igsh and utm codes. The clean link opens the same Reel or post and is safe to share in documents, descriptions and messages." },
      { q: "How do I embed an Instagram post on my website?", a: "Use Instagram's official route: open the post, tap the ••• menu, choose Embed, and copy the code Instagram gives you. Private accounts cannot be embedded. This tool does not invent embed code." },
      { q: "Does it work for Reels, posts and Stories links?", a: "Reel, /reels/, /p/ post and /tv/ links are read and return the shortcode. Story links do not carry a lasting post code this tool can read, because Stories disappear; for your own Stories, export your information from Accounts Centre." },
      { q: "Can I clean many Instagram links at once?", a: "Yes — the Video Link Toolkit hub accepts up to 1000 mixed-platform links, removes duplicates, and exports the clean links as CSV or TXT. This page is the single-link Instagram view." },
      { q: "Is my link uploaded to a server? Does it use AI?", a: "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded." }
    ],
    contextLinks: [
      { slug: "video-link-toolkit", anchor: "Video Link Toolkit hub", before: "Cleaning links from several platforms together? The ", after: " handles up to 1000 mixed links in one batch." },
    ],
    related: ["video-link-toolkit", "youtube-link-toolkit", "tiktok-link-toolkit", "facebook-link-toolkit", "pinterest-link-toolkit"]
  },
  {
    slug: "pinterest-link-toolkit", name: "Pinterest Link Toolkit", category: "social-video-tools",
    title: "Free Pinterest Link Toolkit Online",
    description: "Paste a Pinterest Pin link to get the Pin ID and a clean share link with tracking parameters removed, plus embed and save-button guidance. Free.",
    keywords: "pinterest link toolkit, pinterest pin id finder, clean pinterest link, pin.it link, pinterest embed, pinterest save button",
    howTo: ["Copy a Pinterest Pin link from the address bar or the share menu.", "Paste it here and click Analyze Link.", "Read the Pin ID and copy the clean share link with tracking parameters removed.", "For an embed or Save button on your site, use Pinterest's official share and developer options."],
    formats: "Link input: Pinterest /pin/ links on any country domain; pin.it short links are recognised but their Pin ID cannot be read without following them, which this tool does not do. Output: Pin ID, clean share link, embed and Save-button guidance. This tool does not download Pins or Pin videos.",
    examples: ["A /pin/ link with utm tracking codes → the numeric Pin ID and a clean pinterest.com/pin link.", "A pin.it short link → an honest note that the Pin ID is hidden until Pinterest resolves it, plus the clean short link."],
    faqs: [
      { q: "Does this tool download Pinterest Pins or videos?", a: "No. It never downloads Pins, images or Pin videos. It reads the structure of a link you paste — Pin ID and clean share link. For your own Pins, use the options Pinterest offers on the Pin, or the original file from where you created it." },
      { q: "Why can it not read my pin.it link?", a: "pin.it links are short redirects: the Pin ID only appears after Pinterest resolves them. This tool does not follow redirects, so open the link first, then paste the full /pin/ address it lands on." },
      { q: "Where is the Pin ID in a link?", a: "It is the long number after /pin/ — for example pinterest.com/pin/123456789012345678/. The tool shows it next to the clean share link." },
      { q: "What does the clean share link remove?", a: "Tracking parameters such as utm codes and share identifiers, and it normalises country domains to pinterest.com. The clean link opens the same Pin and is safe to share anywhere." },
      { q: "How do I add a Pinterest Save button or embed to my website?", a: "Use Pinterest's official developer tools for the Save button and Pin embeds, so the attribution and link back to the Pin stay correct. This tool does not invent embed code." },
      { q: "Can I clean many Pinterest links at once?", a: "Yes — the Video Link Toolkit hub accepts up to 1000 mixed-platform links, removes duplicates, and exports the clean links as CSV or TXT. This page is the single-link Pinterest view." },
      { q: "Is my link uploaded to a server? Does it use AI?", a: "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded." }
    ],
    contextLinks: [
      { slug: "video-link-toolkit", anchor: "Video Link Toolkit hub", before: "Cleaning links from several platforms together? The ", after: " handles up to 1000 mixed links in one batch." },
    ],
    related: ["video-link-toolkit", "youtube-link-toolkit", "tiktok-link-toolkit", "facebook-link-toolkit", "instagram-link-toolkit"]
  }
,

  {
    "slug": "x-link-toolkit",
    "name": "X Link Toolkit",
    "category": "social-video-tools",
    "title": "Free X Link Toolkit Online",
    "description": "Paste an X (Twitter) post link to get the post ID, @username and a clean x.com share link with tracking parameters removed. Free, in your browser.",
    "keywords": "x link toolkit, twitter post id finder, clean x link, remove tracking parameters x, x embed guidance, twitter share link",
    "howTo": [
      "Copy an X post link from the address bar or the share menu.",
      "Paste it here and click Analyze Link.",
      "Read the post ID and @username, then copy the clean x.com link with s and t tracking removed.",
      "For an embed, use the post share menu on X for the official code."
    ],
    "formats": "Link input: x.com and twitter.com /user/status/ links. Output: post ID, @username, clean share link, embed guidance. A post link does not say whether the post contains video, so this tool does not claim it does. This tool does not download X videos.",
    "examples": [
      "A twitter.com status link with an s tracking code → the numeric post ID, @username and a clean x.com link.",
      "A status link copied from the mobile app → the same clean link, ready for a document or content calendar."
    ],
    "faqs": [
      {
        "q": "Does this tool download X videos?",
        "a": "No. It never downloads X posts or videos. It reads the structure of a link you paste — post ID, @username and clean share link. For your own content, keep your original file or download an archive of your data from X settings."
      },
      {
        "q": "Where is the post ID in an X link?",
        "a": "It is the long number after /status/ — for example x.com/user/status/1700000000000000000. The tool shows it next to the @username."
      },
      {
        "q": "Why does my twitter.com link become x.com?",
        "a": "X moved its addresses to x.com, so the clean link uses the current domain. It opens the same post."
      },
      {
        "q": "What does the clean share link remove?",
        "a": "Tracking parameters such as s and t codes added by share menus. The clean link opens the same post and is safe to share anywhere."
      },
      {
        "q": "How do I embed an X post on my website?",
        "a": "Use X's official route: open the post, use its share menu and choose Embed post where offered, then copy the code X gives you. This tool does not invent embed code."
      },
      {
        "q": "Can I clean many X links at once?",
        "a": "Yes — the Video Link Toolkit hub accepts up to 1000 mixed-platform links, removes duplicates, and exports the clean links as CSV or TXT. This page is the single-link X view."
      },
      {
        "q": "Is my link uploaded to a server? Does it use AI?",
        "a": "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded."
      }
    ],
    "contextLinks": [
      {
        "slug": "video-link-toolkit",
        "anchor": "Video Link Toolkit hub",
        "before": "Cleaning links from several platforms together? The ",
        "after": " handles up to 1000 mixed links in one batch."
      }
    ],
    "related": [
      "video-link-toolkit",
      "threads-link-toolkit",
      "linkedin-link-toolkit",
      "reddit-link-toolkit",
      "snapchat-link-toolkit"
    ]
  },
  {
    "slug": "snapchat-link-toolkit",
    "name": "Snapchat Link Toolkit",
    "category": "social-video-tools",
    "title": "Free Snapchat Link Toolkit Online",
    "description": "Paste a Snapchat Spotlight or profile link to get the post or profile ID, @username and a clean share link. Free, in your browser, nothing uploaded.",
    "keywords": "snapchat link toolkit, spotlight link, snapchat username finder, clean snapchat link, snapchat share link",
    "howTo": [
      "Copy a Snapchat Spotlight or profile link from the share menu.",
      "Paste it here and click Analyze Link.",
      "Read the Spotlight or profile ID and @username, then copy the clean share link.",
      "For your own Snaps, use Memories or Download My Data on Snapchat."
    ],
    "formats": "Link input: snapchat.com/@user/spotlight/ and profile/add links; t.snapchat.com short links are recognised but their post cannot be read without following them, which this tool does not do. Output: Spotlight/profile ID, @username, clean share link. This tool does not download Snaps or Spotlight videos.",
    "examples": [
      "A Spotlight link with tracking codes → the Spotlight ID, @username and a clean snapchat.com link.",
      "A t.snapchat.com short link → an honest note that the post is hidden until Snapchat resolves it."
    ],
    "faqs": [
      {
        "q": "Does this tool download Snapchat videos?",
        "a": "No. It never downloads Snaps, Stories or Spotlight videos. It reads the structure of a link you paste. For your own content, use Memories save/export or Download My Data on Snapchat."
      },
      {
        "q": "Why can it not read my t.snapchat.com link?",
        "a": "t.snapchat.com links are short redirects: the post only appears after Snapchat resolves them. This tool does not follow redirects, so open the link first, then paste the full address it lands on."
      },
      {
        "q": "What is a Spotlight link?",
        "a": "Spotlight is Snapchat's public short-video feed. A Spotlight link carries the creator @username and a post ID, which this tool reads and shows."
      },
      {
        "q": "Why is my link shown as a profile?",
        "a": "Profile and add links point at an account, not a single post, so there is no post ID to read. The tool shows the @username and a clean profile link instead."
      },
      {
        "q": "What does the clean share link remove?",
        "a": "Tracking parameters added by share menus. The clean link opens the same Spotlight post or profile."
      },
      {
        "q": "Can I clean many Snapchat links at once?",
        "a": "Yes — the Video Link Toolkit hub accepts up to 1000 mixed-platform links, removes duplicates, and exports the clean links as CSV or TXT."
      },
      {
        "q": "Is my link uploaded to a server? Does it use AI?",
        "a": "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded."
      }
    ],
    "contextLinks": [
      {
        "slug": "video-link-toolkit",
        "anchor": "Video Link Toolkit hub",
        "before": "Cleaning links from several platforms together? The ",
        "after": " handles up to 1000 mixed links in one batch."
      }
    ],
    "related": [
      "video-link-toolkit",
      "tiktok-link-toolkit",
      "instagram-link-toolkit",
      "likee-link-toolkit",
      "threads-link-toolkit"
    ]
  },
  {
    "slug": "reddit-link-toolkit",
    "name": "Reddit Link Toolkit",
    "category": "social-video-tools",
    "title": "Free Reddit Link Toolkit Online",
    "description": "Paste a Reddit post link to get the post ID, subreddit and a clean share link with tracking parameters removed. Free, in your browser.",
    "keywords": "reddit link toolkit, reddit post id finder, clean reddit link, redd.it link, reddit share link, v.redd.it",
    "howTo": [
      "Copy a Reddit post link from the address bar or the share menu.",
      "Paste it here and click Analyze Link.",
      "Read the post ID and subreddit, then copy the clean share link with tracking removed.",
      "For your own account data, use Reddit's official data-request page."
    ],
    "formats": "Link input: reddit.com/r/<subreddit>/comments/ links, redd.it short links and v.redd.it video-host links. Output: post ID, subreddit where the link carries one, clean share link, embed guidance. This tool does not download Reddit videos.",
    "examples": [
      "A post link with utm tracking codes → the post ID, r/subreddit and a clean reddit.com link.",
      "A v.redd.it link → the video-host ID, with a note that it carries no subreddit or title."
    ],
    "faqs": [
      {
        "q": "Does this tool download Reddit videos?",
        "a": "No. It never downloads Reddit posts or videos. It reads the structure of a link you paste — post ID, subreddit and clean share link. Keep originals of your own uploads, or request your Reddit data officially."
      },
      {
        "q": "Where is the post ID in a Reddit link?",
        "a": "In a full link it is the code after /comments/ — for example reddit.com/r/videos/comments/abc123/. The tool shows it next to the subreddit."
      },
      {
        "q": "What is a v.redd.it link?",
        "a": "v.redd.it is Reddit's video-host address. It identifies the hosted video but carries no subreddit or post title, so paste the reddit.com post link for those."
      },
      {
        "q": "What does the clean share link remove?",
        "a": "Tracking parameters such as utm codes and share identifiers, plus the post title slug the link does not need. The clean link opens the same post."
      },
      {
        "q": "How do I embed a Reddit post on my website?",
        "a": "Use the post share menu on Reddit for the official embed options, so attribution and voting links stay correct. This tool does not invent embed code."
      },
      {
        "q": "Can I clean many Reddit links at once?",
        "a": "Yes — the Video Link Toolkit hub accepts up to 1000 mixed-platform links, removes duplicates, and exports the clean links as CSV or TXT."
      },
      {
        "q": "Is my link uploaded to a server? Does it use AI?",
        "a": "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded."
      }
    ],
    "contextLinks": [
      {
        "slug": "video-link-toolkit",
        "anchor": "Video Link Toolkit hub",
        "before": "Cleaning links from several platforms together? The ",
        "after": " handles up to 1000 mixed links in one batch."
      }
    ],
    "related": [
      "video-link-toolkit",
      "x-link-toolkit",
      "facebook-link-toolkit",
      "rumble-link-toolkit",
      "dailymotion-link-toolkit"
    ]
  },
  {
    "slug": "linkedin-link-toolkit",
    "name": "LinkedIn Link Toolkit",
    "category": "social-video-tools",
    "title": "Free LinkedIn Link Toolkit Online",
    "description": "Paste a LinkedIn post link to get the activity ID and a clean share link with tracking parameters removed. Free, in your browser.",
    "keywords": "linkedin link toolkit, linkedin post id finder, clean linkedin link, linkedin activity link, linkedin embed guidance",
    "howTo": [
      "Copy a LinkedIn post link from the address bar or the post menu (Copy link to post).",
      "Paste it here and click Analyze Link.",
      "Read the activity ID and copy the clean feed/update share link.",
      "For an embed, use Embed this post in the post menu where LinkedIn offers it."
    ],
    "formats": "Link input: linkedin.com/posts/ and /feed/update/urn:li:activity: links; lnkd.in short links are recognised but their post cannot be read without following them, which this tool does not do. Output: activity ID, clean share link, embed guidance. This tool does not download LinkedIn videos.",
    "examples": [
      "A /posts/ link with tracking codes → the activity ID and a clean linkedin.com/feed/update link.",
      "A lnkd.in short link → an honest note that the post is hidden until LinkedIn resolves it."
    ],
    "faqs": [
      {
        "q": "Does this tool download LinkedIn videos?",
        "a": "No. It never downloads LinkedIn posts or videos. It reads the structure of a link you paste. For your own content, keep your original file or get a copy of your LinkedIn data from settings."
      },
      {
        "q": "Where is the activity ID in a LinkedIn link?",
        "a": "In a /posts/ link it is the long number after activity-; in a feed link it follows urn:li:activity:. The tool shows it next to the clean link."
      },
      {
        "q": "Why can it not read my lnkd.in link?",
        "a": "lnkd.in links are short redirects: the post only appears after LinkedIn resolves them. This tool does not follow redirects, so open the link first, then paste the full address."
      },
      {
        "q": "What does the clean share link remove?",
        "a": "Tracking parameters and the author/title slug a /posts/ link carries. The clean feed/update link opens the same post."
      },
      {
        "q": "How do I embed a LinkedIn post on my website?",
        "a": "Use LinkedIn's official route: open the post menu and choose Embed this post where offered, then copy the code LinkedIn gives you. This tool does not invent embed code."
      },
      {
        "q": "Can I clean many LinkedIn links at once?",
        "a": "Yes — the Video Link Toolkit hub accepts up to 1000 mixed-platform links, removes duplicates, and exports the clean links as CSV or TXT."
      },
      {
        "q": "Is my link uploaded to a server? Does it use AI?",
        "a": "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded."
      }
    ],
    "contextLinks": [
      {
        "slug": "video-link-toolkit",
        "anchor": "Video Link Toolkit hub",
        "before": "Cleaning links from several platforms together? The ",
        "after": " handles up to 1000 mixed links in one batch."
      }
    ],
    "related": [
      "video-link-toolkit",
      "x-link-toolkit",
      "facebook-link-toolkit",
      "youtube-link-toolkit",
      "vimeo-link-toolkit"
    ]
  },
  {
    "slug": "vimeo-link-toolkit",
    "name": "Vimeo Link Toolkit",
    "category": "social-video-tools",
    "title": "Free Vimeo Link Toolkit Online",
    "description": "Paste a Vimeo link to get the video ID, clean share link and player.vimeo.com embed code. Free, in your browser, nothing uploaded.",
    "keywords": "vimeo link toolkit, vimeo video id finder, vimeo embed code generator, clean vimeo link, player.vimeo.com embed",
    "howTo": [
      "Copy a Vimeo video link from the address bar or the share menu.",
      "Paste it here and click Analyze Link.",
      "Read the video ID, copy the clean share link, or copy the player.vimeo.com embed code.",
      "For your own video file, use Download in your Vimeo library."
    ],
    "formats": "Link input: vimeo.com/<id> links, unlisted vimeo.com/<id>/<hash> links and player.vimeo.com/video/<id> links. Output: video ID, clean share link (privacy hash kept for unlisted videos), embed code. This tool does not download Vimeo videos.",
    "examples": [
      "A vimeo.com link with tracking codes → the video ID, clean link and ready embed code.",
      "An unlisted link with a privacy hash → the hash kept in both the clean link and the embed, with a sharing warning."
    ],
    "faqs": [
      {
        "q": "Does this tool download Vimeo videos?",
        "a": "No. It never downloads Vimeo videos. It reads the structure of a link you paste — video ID, clean share link and embed code. For your own video, use Download in your Vimeo library; other creators' videos only where the owner enabled downloads."
      },
      {
        "q": "Where is the video ID in a Vimeo link?",
        "a": "It is the number after vimeo.com/ — for example vimeo.com/123456789. The tool shows it next to the clean link."
      },
      {
        "q": "What embed code does it generate?",
        "a": "An iframe pointing at player.vimeo.com/video/<id>, Vimeo's official player address, with lazy loading and fullscreen allowed. Unlisted videos keep their privacy hash as the h parameter."
      },
      {
        "q": "What is the privacy hash on my link?",
        "a": "Unlisted Vimeo videos carry a hash so only people with the full link can watch. The clean link and embed keep it — share them only with people who may watch."
      },
      {
        "q": "What does the clean share link remove?",
        "a": "Tracking parameters added by share menus. The video ID and any privacy hash stay, so the clean link opens the same video."
      },
      {
        "q": "Can I clean many Vimeo links at once?",
        "a": "Yes — the Video Link Toolkit hub accepts up to 1000 mixed-platform links, removes duplicates, and exports the clean links as CSV or TXT."
      },
      {
        "q": "Is my link uploaded to a server? Does it use AI?",
        "a": "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded."
      }
    ],
    "contextLinks": [
      {
        "slug": "video-link-toolkit",
        "anchor": "Video Link Toolkit hub",
        "before": "Cleaning links from several platforms together? The ",
        "after": " handles up to 1000 mixed links in one batch."
      }
    ],
    "related": [
      "video-link-toolkit",
      "youtube-link-toolkit",
      "dailymotion-link-toolkit",
      "rumble-link-toolkit",
      "twitch-link-toolkit"
    ]
  },
  {
    "slug": "dailymotion-link-toolkit",
    "name": "Dailymotion Link Toolkit",
    "category": "social-video-tools",
    "title": "Free Dailymotion Link Toolkit Online",
    "description": "Paste a Dailymotion video link to get the video ID and a clean share link with tracking parameters removed. Free, in your browser.",
    "keywords": "dailymotion link toolkit, dailymotion video id finder, clean dailymotion link, dai.ly link, dailymotion share link",
    "howTo": [
      "Copy a Dailymotion video link from the address bar or the share menu.",
      "Paste it here and click Analyze Link.",
      "Read the video ID and copy the clean dailymotion.com/video share link.",
      "For your own upload, use Dailymotion Studio Media Videos Download."
    ],
    "formats": "Link input: dailymotion.com/video/ and dai.ly links. Output: video ID, clean share link, embed guidance (official Share options on Dailymotion; no embed code is invented here). This tool does not download Dailymotion videos.",
    "examples": [
      "A /video/ link with playlist and tracking codes → the video ID and a clean share link.",
      "A dai.ly short link → the same video ID and the full clean dailymotion.com link."
    ],
    "faqs": [
      {
        "q": "Does this tool download Dailymotion videos?",
        "a": "No. It never downloads Dailymotion videos. It reads the structure of a link you paste — video ID and clean share link. For your own upload, use Dailymotion Studio, Media, Videos, then Download."
      },
      {
        "q": "Where is the video ID in a Dailymotion link?",
        "a": "It is the code after /video/ — for example dailymotion.com/video/x7abc12. The tool shows it next to the clean link."
      },
      {
        "q": "What is a dai.ly link?",
        "a": "dai.ly is Dailymotion's short domain. Unlike some short links it carries the video ID itself, so this tool can read it and expand it to the full clean link."
      },
      {
        "q": "What does the clean share link remove?",
        "a": "Tracking and playlist parameters the single video does not need. The clean link opens the same video."
      },
      {
        "q": "How do I embed a Dailymotion video on my website?",
        "a": "Use the Share options on Dailymotion for the official embed code. This tool does not invent embed code, so the player and attribution stay as Dailymotion provides them."
      },
      {
        "q": "Can I clean many Dailymotion links at once?",
        "a": "Yes — the Video Link Toolkit hub accepts up to 1000 mixed-platform links, removes duplicates, and exports the clean links as CSV or TXT."
      },
      {
        "q": "Is my link uploaded to a server? Does it use AI?",
        "a": "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded."
      }
    ],
    "contextLinks": [
      {
        "slug": "video-link-toolkit",
        "anchor": "Video Link Toolkit hub",
        "before": "Cleaning links from several platforms together? The ",
        "after": " handles up to 1000 mixed links in one batch."
      }
    ],
    "related": [
      "video-link-toolkit",
      "youtube-link-toolkit",
      "vimeo-link-toolkit",
      "rumble-link-toolkit",
      "twitch-link-toolkit"
    ]
  },
  {
    "slug": "twitch-link-toolkit",
    "name": "Twitch Link Toolkit",
    "category": "social-video-tools",
    "title": "Free Twitch Link Toolkit Online",
    "description": "Paste a Twitch VOD, clip or channel link to get its ID and a clean share link with tracking parameters removed. Free, in your browser.",
    "keywords": "twitch link toolkit, twitch vod id, twitch clip link, clean twitch link, twitch channel link",
    "howTo": [
      "Copy a Twitch VOD, clip or channel link from the address bar or share menu.",
      "Paste it here and click Analyze Link.",
      "Read the VOD, clip or channel ID and copy the clean share link.",
      "For your own VOD, use Creator Dashboard Content Video Producer Download where offered."
    ],
    "formats": "Link input: twitch.tv/videos/ VOD links, twitch.tv/<channel>/clip/ and clips.twitch.tv clip links, and channel links. Output: VOD/clip/channel ID, clean share link, embed guidance (Twitch embeds need your site domain as parent). This tool does not download Twitch streams, VODs or clips.",
    "examples": [
      "A VOD link with a t timestamp code → the VOD ID and a clean twitch.tv/videos link.",
      "A clips.twitch.tv link → the clip slug and a clean clip link."
    ],
    "faqs": [
      {
        "q": "Does this tool download Twitch VODs or clips?",
        "a": "No. It never downloads Twitch streams, VODs or clips. It reads the structure of a link you paste. For your own VOD, use Creator Dashboard, Content, Video Producer, then Download where Twitch offers it."
      },
      {
        "q": "Where is the VOD ID in a Twitch link?",
        "a": "It is the number after /videos/ — for example twitch.tv/videos/123456789. Clip links carry a word slug instead, which the tool shows as the clip ID."
      },
      {
        "q": "Why is my link shown as a channel?",
        "a": "A twitch.tv/<channel> link points at a channel, not a single VOD or clip, so there is no video ID to read. The tool shows the channel name and a clean channel link."
      },
      {
        "q": "What does the clean share link remove?",
        "a": "Tracking and timestamp parameters such as t codes added by share menus. The clean link opens the same VOD, clip or channel."
      },
      {
        "q": "How do I embed a Twitch video or clip?",
        "a": "Twitch embeds need your own site domain as the parent parameter, so use the share options on Twitch for official embed code with your domain filled in. This tool does not invent embed code."
      },
      {
        "q": "Can I clean many Twitch links at once?",
        "a": "Yes — the Video Link Toolkit hub accepts up to 1000 mixed-platform links, removes duplicates, and exports the clean links as CSV or TXT."
      },
      {
        "q": "Is my link uploaded to a server? Does it use AI?",
        "a": "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded."
      }
    ],
    "contextLinks": [
      {
        "slug": "video-link-toolkit",
        "anchor": "Video Link Toolkit hub",
        "before": "Cleaning links from several platforms together? The ",
        "after": " handles up to 1000 mixed links in one batch."
      }
    ],
    "related": [
      "video-link-toolkit",
      "youtube-link-toolkit",
      "rumble-link-toolkit",
      "dailymotion-link-toolkit",
      "vimeo-link-toolkit"
    ]
  },
  {
    "slug": "threads-link-toolkit",
    "name": "Threads Link Toolkit",
    "category": "social-video-tools",
    "title": "Free Threads Link Toolkit Online",
    "description": "Paste a Threads post link to get the post code, @username and a clean share link with tracking parameters removed. Free, in your browser.",
    "keywords": "threads link toolkit, threads post code, clean threads link, threads share link, threads.net post",
    "howTo": [
      "Copy a Threads post link from the address bar or the share menu.",
      "Paste it here and click Analyze Link.",
      "Read the post code and @username, then copy the clean share link.",
      "For your own media, export your Threads information from Accounts Centre."
    ],
    "formats": "Link input: threads.net and threads.com @user/post links and profile links. Output: post code, @username, clean share link, sharing guidance. This tool does not download Threads posts, photos or videos.",
    "examples": [
      "A post link with an igsh tracking code → the post code, @username and a clean threads.net link.",
      "A profile link → the @username, with a note that it is not a single post."
    ],
    "faqs": [
      {
        "q": "Does this tool download Threads videos or photos?",
        "a": "No. It never downloads Threads content. It reads the structure of a link you paste — post code, @username and clean share link. For your own media, export your Threads information from Accounts Centre or keep your originals."
      },
      {
        "q": "What is a Threads post code?",
        "a": "It is the letter-and-number code after /post/ in a Threads link. It identifies the post; the tool shows it next to the @username."
      },
      {
        "q": "Why is my link shown as a profile?",
        "a": "A threads.net/@user link points at an account, not a single post, so there is no post code to read. The tool shows the @username and a clean profile link."
      },
      {
        "q": "What does the clean share link remove?",
        "a": "Tracking parameters such as igsh codes added when sharing from Instagram or Threads. The clean link opens the same post."
      },
      {
        "q": "How do I share a Threads post on my website?",
        "a": "Use the post share menu on Threads for official sharing options. This tool does not invent embed code."
      },
      {
        "q": "Can I clean many Threads links at once?",
        "a": "Yes — the Video Link Toolkit hub accepts up to 1000 mixed-platform links, removes duplicates, and exports the clean links as CSV or TXT."
      },
      {
        "q": "Is my link uploaded to a server? Does it use AI?",
        "a": "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded."
      }
    ],
    "contextLinks": [
      {
        "slug": "video-link-toolkit",
        "anchor": "Video Link Toolkit hub",
        "before": "Cleaning links from several platforms together? The ",
        "after": " handles up to 1000 mixed links in one batch."
      }
    ],
    "related": [
      "video-link-toolkit",
      "instagram-link-toolkit",
      "x-link-toolkit",
      "facebook-link-toolkit",
      "snapchat-link-toolkit"
    ]
  },
  {
    "slug": "likee-link-toolkit",
    "name": "Likee Link Toolkit",
    "category": "social-video-tools",
    "title": "Free Likee Link Toolkit Online",
    "description": "Paste a Likee video link to get the video ID, @username where present, and a clean share link. Free, in your browser, nothing uploaded.",
    "keywords": "likee link toolkit, likee video id, clean likee link, likee share link, likee.video",
    "howTo": [
      "Copy a Likee video link from the share menu — the full @user/video form works best.",
      "Paste it here and click Analyze Link.",
      "Read the video ID and @username where present, then copy the clean share link.",
      "For your own video, check the save options Likee offers in the app."
    ],
    "formats": "Link input: likee.video/@user/video/ and /video/ links; l.likee.video short links are recognised but their video cannot be read without following them, which this tool does not do. Output: video ID, @username where present, clean share link. This tool does not download Likee videos or remove watermarks.",
    "examples": [
      "An @user/video link with tracking codes → the video ID, @username and a clean likee.video link.",
      "An l.likee.video short link → an honest note that the video is hidden until Likee resolves it."
    ],
    "faqs": [
      {
        "q": "Does this tool download Likee videos or remove the watermark?",
        "a": "No. It never downloads Likee videos and it does not remove watermarks. It reads the structure of a link you paste. For your own video, use save options Likee offers in the app where available, or your original file."
      },
      {
        "q": "Why can it not read my l.likee.video link?",
        "a": "l.likee.video links are short redirects: the video only appears after Likee resolves them. This tool does not follow redirects, so open the link first, then paste the full @user/video address."
      },
      {
        "q": "Where is the video ID in a Likee link?",
        "a": "In a full link it is the code after /video/ — for example likee.video/@creator/video/123456. The tool shows it next to the @username."
      },
      {
        "q": "What does the clean share link remove?",
        "a": "Tracking parameters added by share menus. The clean link opens the same video and is safe to share anywhere."
      },
      {
        "q": "How do I share a Likee video on my website?",
        "a": "Use the share options on Likee for official sharing. This tool does not invent embed code."
      },
      {
        "q": "Can I clean many Likee links at once?",
        "a": "Yes — the Video Link Toolkit hub accepts up to 1000 mixed-platform links, removes duplicates, and exports the clean links as CSV or TXT."
      },
      {
        "q": "Is my link uploaded to a server? Does it use AI?",
        "a": "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded."
      }
    ],
    "contextLinks": [
      {
        "slug": "video-link-toolkit",
        "anchor": "Video Link Toolkit hub",
        "before": "Cleaning links from several platforms together? The ",
        "after": " handles up to 1000 mixed links in one batch."
      }
    ],
    "related": [
      "video-link-toolkit",
      "tiktok-link-toolkit",
      "snapchat-link-toolkit",
      "instagram-link-toolkit",
      "facebook-link-toolkit"
    ]
  },
  {
    "slug": "rumble-link-toolkit",
    "name": "Rumble Link Toolkit",
    "category": "social-video-tools",
    "title": "Free Rumble Link Toolkit Online",
    "description": "Paste a Rumble video link to get the video code and a clean share link with tracking parameters removed. Free, in your browser.",
    "keywords": "rumble link toolkit, rumble video code, clean rumble link, rumble share link, rumble embed guidance",
    "howTo": [
      "Copy a Rumble video link from the address bar or the share menu.",
      "Paste it here and click Analyze Link.",
      "Read the video code and copy the clean rumble.com share link.",
      "For your own channel video, use download options Rumble offers where available."
    ],
    "formats": "Link input: rumble.com/v<code>-title.html and rumble.com/embed/v<code> links. Output: video code, clean share link with the title slug kept, embed guidance. This tool does not download Rumble videos.",
    "examples": [
      "A video link with an e9s tracking code → the v-code and a clean rumble.com link with its title slug kept.",
      "An embed link → the same v-code and the normal watch-page clean link."
    ],
    "faqs": [
      {
        "q": "Does this tool download Rumble videos?",
        "a": "No. It never downloads Rumble videos. It reads the structure of a link you paste — video code and clean share link. For your own channel video, use download options Rumble offers where available, or your original file."
      },
      {
        "q": "Where is the video code in a Rumble link?",
        "a": "It is the v-code at the start of the address — for example the vabc12 in rumble.com/vabc12-my-title.html. The tool shows it next to the clean link."
      },
      {
        "q": "Why does the clean link keep the title words?",
        "a": "Rumble watch addresses include a title slug after the v-code, so the clean link keeps it and only removes tracking parameters. It opens the same video."
      },
      {
        "q": "What does the clean share link remove?",
        "a": "Tracking parameters such as e9s codes added by share menus. The clean link is safe to share in documents and messages."
      },
      {
        "q": "How do I embed a Rumble video on my website?",
        "a": "Use the share or embed options on Rumble for the official embed code. This tool does not invent embed code."
      },
      {
        "q": "Can I clean many Rumble links at once?",
        "a": "Yes — the Video Link Toolkit hub accepts up to 1000 mixed-platform links, removes duplicates, and exports the clean links as CSV or TXT."
      },
      {
        "q": "Is my link uploaded to a server? Does it use AI?",
        "a": "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded."
      }
    ],
    "contextLinks": [
      {
        "slug": "video-link-toolkit",
        "anchor": "Video Link Toolkit hub",
        "before": "Cleaning links from several platforms together? The ",
        "after": " handles up to 1000 mixed links in one batch."
      }
    ],
    "related": [
      "video-link-toolkit",
      "youtube-link-toolkit",
      "dailymotion-link-toolkit",
      "vimeo-link-toolkit",
      "twitch-link-toolkit"
    ]
  }

];

export const getTool = (slug) => TOOLS.find((t) => t.slug === slug);
export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug);
export const toolsByCategory = (slug) => TOOLS.filter((t) => t.category === slug);
export const relatedTools = (tool) => (tool.related || []).map(getTool).filter(Boolean);

export const publicPages = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/tools", priority: 0.9, changeFrequency: "weekly" },
  ...CATEGORIES.map((c) => ({ path: c.path, priority: 0.8, changeFrequency: "weekly" })),
  ...TOOLS.map((t) => ({ path: `/tools/${t.slug}`, priority: 0.9, changeFrequency: "monthly" })),
  { path: "/workflows", priority: 0.7, changeFrequency: "weekly" },
  { path: "/workflows/youtube-creator", priority: 0.8, changeFrequency: "monthly" },
  { path: "/workspaces", priority: 0.6, changeFrequency: "monthly" },
  { path: "/collections", priority: 0.7, changeFrequency: "weekly" },
  { path: "/collections/youtube-starter-kit", priority: 0.7, changeFrequency: "monthly" },
  { path: "/collections/instagram-growth-kit", priority: 0.7, changeFrequency: "monthly" },
  { path: "/collections/blogger-seo-kit", priority: 0.7, changeFrequency: "monthly" },
  { path: "/collections/website-launch-kit", priority: 0.7, changeFrequency: "monthly" },
  { path: "/collections/developer-starter-kit", priority: 0.7, changeFrequency: "monthly" },
  { path: "/collections/image-optimization-kit", priority: 0.7, changeFrequency: "monthly" },
  { path: "/collections/student-productivity-kit", priority: 0.7, changeFrequency: "monthly" },
  { path: "/collections/small-business-kit", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/blog/compress-images-without-losing-quality", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog/youtube-title-writing-practices", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog/how-to-calculate-youtube-earnings", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog/instagram-bio-writing-examples", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog/how-to-calculate-instagram-engagement", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog/how-to-resize-images-for-social-media", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog/word-count-and-character-count-explained", priority: 0.6, changeFrequency: "monthly" },
  ...GUIDES.map((g) => ({ path: `/guides/${g.slug}`, priority: 0.6, changeFrequency: "monthly" })),
  { path: "/about", priority: 0.5, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.5, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "monthly" },
  { path: "/terms", priority: 0.3, changeFrequency: "monthly" },
  { path: "/disclaimer", priority: 0.3, changeFrequency: "monthly" },
  { path: "/cookie-policy", priority: 0.3, changeFrequency: "monthly" }
];
