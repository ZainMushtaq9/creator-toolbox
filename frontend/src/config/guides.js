// Comparison and guide pages. Each guide answers one "which one do I need"
// question, links the tools that do the job, and sticks to facts verified
// in tools.js / blog.js or basic format and maths facts.
export const GUIDES = [
  {
    slug: "jpg-vs-png-vs-webp",
    published: "2026-12-24",
    title: "JPG vs PNG vs WebP: Which Format to Use",
    h1: "JPG vs PNG vs WebP — which format for which job",
    description: "JPG, PNG or WebP? Compare lossy and lossless formats, transparency and typical file size, then pick the right format for photos, logos and web images.",
    directAnswer: "Use JPG for photos when small file size and wide support matter. Use PNG when you need transparency or crisp text and lines. Use WebP on the web when the platform accepts it, because it is often smaller than JPG or PNG at similar quality and it also supports transparency.",
    sections: [
      {
        h2: "The three formats side by side",
        paragraphs: [
          "The main difference is how each format stores the picture. JPG is lossy, which means it throws away some detail to make the file smaller, and it cannot store transparency. PNG is lossless, so no detail is thrown away, and it can store transparent areas. WebP can be lossy or lossless and supports transparency in both modes.",
          "That one difference decides most jobs. A photo has smooth colour changes that JPG and WebP handle well. A logo, screenshot or diagram has sharp edges and flat colours, which PNG keeps exact. Saving a photo as PNG usually makes a much larger file for no visible gain."
        ],
        table: {
          caption: "JPG, PNG and WebP compared",
          head: ["", "JPG", "PNG", "WebP"],
          rows: [
            ["Compression", "Lossy", "Lossless", "Lossy or lossless"],
            ["Transparency", "No", "Yes", "Yes"],
            ["Typical use", "Photos", "Logos, screenshots, text", "Web photos and graphics"],
            ["File size", "Small for photos", "Often large for photos", "Often smallest on the web"]
          ]
        }
      },
      {
        h2: "Pick by the job, not by habit",
        paragraphs: [
          "For a photo you will upload, email or post, start with JPG or WebP. For a logo that must sit on different backgrounds, you need a transparent file, so choose PNG or WebP. For a screenshot with small text, PNG keeps the letters sharp, while JPG can blur the edges of the text.",
          "Converting formats does not restore quality. Turning a JPG into a PNG cannot add back detail the JPG already threw away, and it cannot create transparency that was never there. The PNG is lossless from that point on, but the picture itself stays the same and the file is usually larger."
        ],
        list: [
          "Photo for a website that accepts WebP: WebP.",
          "Photo for maximum compatibility: JPG.",
          "Logo or icon with a transparent background: PNG or WebP.",
          "Screenshot or diagram with sharp text: PNG.",
          "Image you will edit again later: keep the original file as well."
        ]
      },
      {
        h2: "Where each tool fits",
        paragraphs: [
          "Use the WebP Converter when you have decided WebP is the right format for a web page or upload. Use the JPG to PNG Converter when a design tool or form asks for PNG, knowing the file will usually grow. If the format is already right but the file is too heavy, the Image Compressor reduces the file size, and the Image Resizer changes the pixel dimensions instead."
        ]
      },
      {
        h2: "A simple decision in three questions",
        paragraphs: [
          "First, do you need transparency? If yes, JPG is out. Second, is it a photo or a graphic with sharp edges? Photos suit JPG or WebP, graphics suit PNG or WebP. Third, does the place you are uploading to accept WebP? If it does, WebP is often the smallest choice. If it does not, fall back to JPG for photos and PNG for graphics."
        ]
      }
    ],
    faqs: [
      { q: "Is WebP always smaller than JPG?", a: "No. WebP is usually smaller than JPG at similar quality, but the result depends on the image and the quality setting. Compare the two files before you publish." },
      { q: "Can a JPG have a transparent background?", a: "No. JPG cannot store transparency, so transparent areas become a solid background colour. Use PNG or WebP when transparency matters." },
      { q: "Does converting JPG to PNG improve quality?", a: "No. Conversion cannot restore detail lost in JPG compression. It only changes the format, and the PNG file is usually larger." },
      { q: "Which format should a logo use?", a: "PNG or WebP, because both support transparency. Keep an original copy too, so you can export other sizes later." },
      { q: "Are JPG and JPEG different formats?", a: "No. JPG and JPEG are the same format with a different file extension, and both work in the JPG to PNG Converter here." }
    ],
    tools: ["webp-converter", "jpg-to-png-converter", "image-compressor", "image-resizer"],
    relatedGuides: ["compress-vs-resize-image", "thumbnail-size-guide"]
  },
  {
    slug: "compress-vs-resize-image",
    published: "2026-12-24",
    title: "Compress vs Resize an Image: Which to Use",
    h1: "Compress vs resize an image — which one you actually need",
    description: "Compressing shrinks file size in KB, resizing changes pixel dimensions. Learn which job you need, when to do both, and in what order for a clear result.",
    directAnswer: "Resize when the pixel dimensions are wrong for where the image will appear. Compress when the dimensions are right but the file size in KB or MB is too large. Many uploads need both: resize to the display size first, then compress the result.",
    sections: [
      {
        h2: "Two different numbers: pixels and kilobytes",
        paragraphs: [
          "Every image has two sizes people mix up. Dimensions are measured in pixels, such as 4000 x 3000. File size is measured in KB or MB, and it depends on the dimensions, the format and how much detail the file stores. A form that says \"maximum 100 KB\" is talking about file size. A platform that asks for 1280 x 720 is talking about dimensions.",
          "Resizing changes the pixel count. A 4000 x 3000 photo holds 12,000,000 pixels; resized to 1000 x 750 it holds 750,000 pixels, which is one sixteenth as many. Compressing keeps the same dimensions and stores the picture with less data, which for JPG and WebP means a quality setting that discards some detail."
        ],
        table: {
          caption: "Compressing compared with resizing",
          head: ["", "Compress", "Resize"],
          rows: [
            ["What changes", "File size in KB or MB", "Width and height in pixels"],
            ["Dimensions", "Stay the same", "Change to your target"],
            ["Main risk", "Visible quality loss if pushed too far", "Blur if enlarged, lost detail if shrunk"],
            ["Use it when", "An upload has a KB or MB limit", "A slot needs exact dimensions"]
          ]
        }
      },
      {
        h2: "Read the problem before you pick a tool",
        paragraphs: [
          "If an upload is rejected for being over a size limit, compression is the direct fix, and the Image Compressor here can aim at a target such as 20 KB, 50 KB or 100 KB. If an image looks stretched, cropped oddly or blurry in its slot, the dimensions or ratio are wrong, so resizing is the fix. Compressing a stretched image only gives you a smaller stretched image."
        ],
        list: [
          "\"File too large\" error: compress, or resize then compress.",
          "Image must be exactly 1280 x 720: resize.",
          "Photo is far wider than the page column: resize down, then compress.",
          "Dimensions are right but the page loads slowly: compress.",
          "Image looks squashed or stretched: resize with the aspect ratio kept."
        ]
      },
      {
        h2: "When you need both, resize first",
        paragraphs: [
          "A large photo shown small wastes bytes twice: once on pixels nobody sees, and again when compression works harder than it needs to. Shrink the dimensions to the size the image will actually be displayed at, then compress that smaller image. The order matters because compressing first and resizing second throws away quality, then throws away pixels as well.",
          "Keep the original file untouched and work on a copy. Resizing down discards pixels, and lossy compression discards detail. Neither can be undone from the smaller copy, so the original is your only way back to full quality."
        ]
      },
      {
        h2: "Format can be the third lever",
        paragraphs: [
          "Sometimes neither tool is the whole answer because the format is wrong. A photographic PNG can stay heavy even after compression, while the same picture as JPG or WebP is often much smaller. If resizing and compressing still leave a large file, check the format before you push the quality setting lower."
        ]
      }
    ],
    faqs: [
      { q: "Does resizing reduce file size too?", a: "Usually yes, because fewer pixels means less data to store. But the saving is not exact, so compress afterwards if you must hit a KB limit." },
      { q: "Can I enlarge a small image by resizing it up?", a: "You can set larger dimensions, but no new detail appears. A 500-pixel image shown at 1080 pixels will look soft or blurry." },
      { q: "What does maintain aspect ratio mean?", a: "It locks the width-to-height proportion. When you change the width, the height updates to match, so the image is never stretched." },
      { q: "Should I compress an image more than once?", a: "Avoid it. Each lossy save discards a little more detail, so always compress from the original copy, not from an already compressed file." },
      { q: "Fit or crop when resizing to a fixed slot?", a: "Fit keeps the whole image with padding. Crop fills the slot and trims the edges. Choose fit when nothing may be cut off." }
    ],
    tools: ["image-compressor", "image-resizer", "webp-converter"],
    relatedGuides: ["jpg-vs-png-vs-webp", "thumbnail-size-guide"]
  },
  {
    slug: "youtube-tags-vs-hashtags",
    published: "2026-12-24",
    title: "YouTube Tags vs Hashtags Explained",
    h1: "YouTube tags vs hashtags — what each field does",
    description: "YouTube tags and hashtags sit in different fields and do different jobs. Compare the 500-character tags field with hashtags, plus title and description tips.",
    directAnswer: "Tags go in the separate tags field in YouTube Studio and help YouTube understand the topic, including common misspellings. Hashtags are written with a # sign in your title or description and label the video by topic. Neither one replaces a clear title and thumbnail.",
    sections: [
      {
        h2: "Different fields, different limits",
        paragraphs: [
          "The tags field holds 500 characters in total, commas included, and you paste a comma-separated list into YouTube Studio. Hashtags have a count limit instead: if a video has more than 60 hashtags, YouTube ignores every one of them, and it shows up to three by the title. The title field is separate again and allows 100 characters.",
          "Because the limits are measured differently, the work is different. With tags you are budgeting characters, so long phrases cost more room. With hashtags you are choosing a small set of labels, so each one should earn its place."
        ],
        table: {
          caption: "YouTube tags, hashtags and title compared",
          head: ["Field", "Where it goes", "Limit", "Main job"],
          rows: [
            ["Tags", "Tags field in YouTube Studio", "500 characters total", "Topic keywords and misspellings"],
            ["Hashtags", "Title or description, with #", "Up to 3 shown by title; over 60 ignored", "Topic labels for discovery"],
            ["Title", "Title field", "100 characters", "Tell viewers what the video is"]
          ]
        }
      },
      {
        h2: "What tags actually do now",
        paragraphs: [
          "Tags play a small role. They mainly help when viewers misspell a topic, while the title, description and the video itself matter much more. A focused set of 10 to 20 relevant tags is enough, mixing the broad topic, specific phrases and long-tail variations. Stuffing the field with loosely related words does not help and wastes the character budget.",
          "Write tags the way a viewer might search, including a common misspelling only if people really make it. If your list runs over 500 characters, trim the least relevant tags first rather than shortening every phrase into nonsense."
        ]
      },
      {
        h2: "What hashtags do, and how many to use",
        paragraphs: [
          "Hashtags categorise a video by topic so viewers can find related content. Using 3 to 5 relevant hashtags is usually enough, even though YouTube only ignores them all past 60. Irrelevant hashtags do not help, and a long block of them makes a description harder to read.",
          "Put the most important hashtag first and keep the set close to the actual content. The same hashtags work for Shorts, so a short-video upload does not need a separate system."
        ]
      },
      {
        h2: "A sensible order of work",
        paragraphs: [
          "Start with the title, because it is what viewers read and click. Then write a description whose first lines state the topic and benefit, since only the first 1 to 2 lines show in search results. Add a few hashtags to the description, and fill the tags field last with focused keywords. That order puts your effort where it has the most effect."
        ]
      }
    ],
    faqs: [
      { q: "Do YouTube tags still matter?", a: "A little. They mainly help with misspelled searches. Titles, descriptions and the video itself matter much more, so do not spend long on tags." },
      { q: "How many hashtags should one video have?", a: "Three to five relevant hashtags is a good number. YouTube shows up to three by the title, and more than 60 on one video means it ignores all of them." },
      { q: "Can hashtags go in the title instead of the description?", a: "Yes, the hashtag generator here is built for pasting into the description or title area. Keep the title readable, because viewers see it first." },
      { q: "Why did my tag list get cut off?", a: "The tags field holds 500 characters in total, commas included. Shorten or remove the least relevant tags until the list fits." },
      { q: "Should tags repeat the exact title?", a: "One tag matching the main phrase is fine, but the field is more useful for variations and related phrases a viewer might type instead." }
    ],
    tools: ["youtube-tag-generator", "youtube-hashtag-generator", "youtube-title-generator", "youtube-description-generator"],
    relatedGuides: ["word-count-vs-character-count", "instagram-caption-vs-bio-vs-hashtags"]
  },
  {
    slug: "thumbnail-size-guide",
    published: "2026-12-24",
    title: "Thumbnail Size Guide in Pixels",
    h1: "Thumbnail size guide — YouTube, Instagram and TikTok dimensions in px",
    description: "YouTube thumbnails are 1280 x 720 px, Instagram posts start at 1080 px wide and vertical video is 1080 x 1920. Compare every size and ratio in one table.",
    directAnswer: "A YouTube thumbnail should be 1280 x 720 pixels, a 16:9 ratio. Instagram feed images are 1080 pixels wide, with square at 1080 x 1080 and portrait at 1080 x 1350. Vertical video for TikTok, Reels and Shorts is 1080 x 1920 pixels, a 9:16 ratio.",
    sections: [
      {
        h2: "The sizes in one table",
        paragraphs: [
          "Most creator images fall into three shapes: wide 16:9 for YouTube, square or portrait for the Instagram feed, and tall 9:16 for vertical video. If you design at these pixel sizes from the start, the platform does not need to crop or stretch your image to fit."
        ],
        table: {
          caption: "Recommended image sizes in pixels",
          head: ["Placement", "Size in px", "Ratio"],
          rows: [
            ["YouTube thumbnail", "1280 x 720", "16:9"],
            ["Instagram square post", "1080 x 1080", "1:1"],
            ["Instagram portrait post", "1080 x 1350", "4:5"],
            ["Instagram landscape post", "1080 x 566", "1.91:1"],
            ["Instagram Story or Reel", "1080 x 1920", "9:16"],
            ["TikTok or YouTube Shorts video", "1080 x 1920", "9:16"]
          ]
        }
      },
      {
        h2: "Ratio first, pixels second",
        paragraphs: [
          "The ratio is the shape, and the pixel size is how much detail fills that shape. A 1280 x 720 thumbnail and a 1920 x 1080 image have the same 16:9 shape, so one can be resized to the other without cropping. A square photo forced into a 16:9 thumbnail must either be cropped at the top and bottom or padded with bars.",
          "That is why the same photo rarely fits every platform unchanged. A wide YouTube thumbnail cropped to a square loses its sides, and a square post stretched to vertical looks wrong. Plan a separate crop for each shape instead of stretching one file to fit all of them."
        ]
      },
      {
        h2: "Keep faces and text away from the edges",
        paragraphs: [
          "Vertical placements cover parts of the frame with buttons, captions and profile details, especially near the top and bottom. Keep faces, product shots and any words in the middle area of a 1080 x 1920 design so nothing important hides behind the interface. The same habit helps thumbnails, which are often shown small: one clear subject and a few large words read better than fine detail.",
          "Export at the size you will publish. Starting from a larger original and resizing down keeps the image sharp, while enlarging a small image cannot invent detail that was never captured."
        ]
      },
      {
        h2: "Which tool for which size",
        paragraphs: [
          "The YouTube Thumbnail Resizer outputs exactly 1280 x 720, in cover mode that fills the frame or contain mode that keeps the whole image with padding. The Instagram Post Size Calculator lists the feed, Story and Reel sizes so you can check before you design. The Image Resizer handles any custom width and height, and the Video Aspect Ratio Calculator works out the missing side when you know one dimension and the ratio you need."
        ]
      }
    ],
    faqs: [
      { q: "What is the YouTube thumbnail size in px?", a: "1280 x 720 pixels, which is a 16:9 ratio. The thumbnail resizer here outputs exactly that size." },
      { q: "Is there a file size limit for YouTube thumbnails?", a: "Yes. YouTube accepts thumbnails up to 2 MB, at least 640 pixels wide, in JPG, PNG, GIF or WebP." },
      { q: "Which Instagram feed size uses the most screen space?", a: "Portrait at 1080 x 1350 (4:5). It is taller than square, so it takes more room as people scroll." },
      { q: "Can one image serve as thumbnail, post and vertical cover?", a: "Only with separate crops. The shapes differ, so crop a wide, a square or portrait, and a vertical version from the original." },
      { q: "How do I find the height for a 9:16 image 1080 px wide?", a: "Multiply the width by 16 and divide by 9: 1080 x 16 / 9 = 1920 px. The aspect ratio calculator does this for any ratio." }
    ],
    tools: ["youtube-thumbnail-resizer", "instagram-post-size-calculator", "image-resizer", "video-aspect-ratio-calculator"],
    relatedGuides: ["compress-vs-resize-image", "jpg-vs-png-vs-webp"]
  },
  {
    slug: "merge-pdf-vs-split-pdf",
    published: "2026-12-24",
    title: "Merge PDF vs Split PDF Explained",
    h1: "Merge PDF vs split PDF — common document jobs explained",
    description: "Merge PDF joins files into one document, split PDF pulls pages out. Compare common document jobs, page order, page ranges and when to compress the result.",
    directAnswer: "Merge when several PDFs should become one document in a set order, such as chapters of a report or scanned pages for one email. Split when you need only some pages from a PDF, such as pages 4 to 6 of a contract, or one file per page.",
    sections: [
      {
        h2: "Opposite jobs on the same pages",
        paragraphs: [
          "Merging copies pages from several files into a single PDF, in the order you set. Splitting does the reverse: it takes one PDF and produces a smaller PDF from a page range, or a separate PDF for every page. Neither job changes the pages themselves. Text, images and formatting stay as they were in the original files.",
          "The Merge PDF tool here takes up to 20 PDFs at 20 MB each, with up and down arrows to set the order before you merge. The Split PDF tool takes one PDF up to 20 MB and lets you choose a page range or split into single pages."
        ],
        table: {
          caption: "Merge PDF compared with split PDF",
          head: ["", "Merge PDF", "Split PDF"],
          rows: [
            ["Input", "Up to 20 PDF files", "One PDF file"],
            ["Output", "One combined PDF", "One PDF per part"],
            ["You control", "File order", "Page range or single pages"],
            ["Typical job", "Chapters into one report", "Extract pages to send"]
          ]
        }
      },
      {
        h2: "Common jobs and which tool they need",
        paragraphs: [
          "Sending one attachment instead of five is a merge job. So is combining scanned pages into a single document, or joining a cover page to the document it belongs to. Sending only the relevant pages of a long document is a split job, and so is breaking a scan into single pages so each page can be filed or shared on its own."
        ],
        list: [
          "Three report chapters, one submission file: merge.",
          "Pages 4 to 6 of a contract for a colleague: split by range.",
          "A 12-page scan as 12 single-page files: split into single pages.",
          "Receipts from separate scans in one PDF: merge.",
          "One chapter out of a full book PDF: split by range."
        ]
      },
      {
        h2: "Page order and page ranges need care",
        paragraphs: [
          "Check the order before merging, because the output follows the order you set and fixing it afterwards means merging again. With splitting, note one limit of the tool here: if you list non-adjacent pages such as 1, 5 and 9, it extracts the range from the first to the last page, so the pages in between come along too. For exact non-adjacent pages, split into single pages and keep the ones you need.",
          "Both tools run in your browser, so files are not uploaded. Encrypted or password-protected PDFs cannot be merged or split here, because the browser cannot open them. Unlock such a file first, then do the job."
        ]
      },
      {
        h2: "Where compressing fits in",
        paragraphs: [
          "Merging several files can produce a PDF that is too large to email. Compress PDF re-saves the document with compressed streams and loses no quality, but savings are usually small, often 0 to 20 percent, because most PDFs are already compressed. If the merged file is still too large, splitting it into parts is often the practical answer."
        ]
      }
    ],
    faqs: [
      { q: "Does merging reduce PDF quality?", a: "No. Pages are copied unchanged into the new file, so text, images and formatting stay exactly as they were." },
      { q: "How many PDFs can I merge at once here?", a: "Up to 20 PDFs, 20 MB each. Use the up and down arrows to set the page order before merging." },
      { q: "Can I extract pages 1, 5 and 9 only?", a: "Not in one range. The tool extracts from the first to the last page listed, so split into single pages and keep 1, 5 and 9." },
      { q: "Can I merge or split a password-protected PDF?", a: "No. Encrypted PDFs cannot be opened in the browser. Unlock the file first, then merge or split it." },
      { q: "Are my PDFs uploaded to a server?", a: "No. Merging, splitting and compressing here run entirely in your browser, so files never leave your device." }
    ],
    tools: ["merge-pdf", "split-pdf", "compress-pdf"],
    relatedGuides: ["pdf-to-word-vs-ocr-pdf", "compress-vs-resize-image"]
  },
  {
    slug: "pdf-to-word-vs-ocr-pdf",
    published: "2026-12-24",
    title: "PDF to Word vs OCR PDF Explained",
    h1: "PDF to Word vs OCR PDF — text layer vs scanned pages",
    description: "PDF to Word extracts an existing text layer into editable paragraphs. OCR reads scanned pages with no text layer. Compare both routes and their limits here.",
    directAnswer: "If you can select and copy text in the PDF, it has a text layer, so PDF to Word can extract that text into editable paragraphs. If the PDF is a scan or photo of pages, there is no text layer, and OCR is the route that reads the words from the page image.",
    sections: [
      {
        h2: "The text layer decides the tool",
        paragraphs: [
          "A text-based PDF stores real characters, so software can copy them out exactly. A scanned PDF stores pictures of pages. The words look like text to you, but to the computer each page is one image with no characters inside. That single fact explains why one tool returns clean paragraphs and the other returns nothing.",
          "A quick test settles it: try to select a sentence in the PDF with your mouse. If individual words highlight, there is a text layer. If the whole page selects as one block or nothing highlights, treat it as a scan and use OCR."
        ],
        table: {
          caption: "PDF to Word, OCR and PDF to Text compared",
          head: ["", "PDF to Word", "OCR PDF", "PDF to Text"],
          rows: [
            ["Works on", "Text-based PDFs", "Scanned PDFs and images", "Text-based PDFs"],
            ["Output", "Word .docx paragraphs", "Plain text", "Plain text"],
            ["Layout kept", "No, text only", "No", "No"],
            ["Languages", "Text as stored", "English only", "Text as stored"]
          ]
        }
      },
      {
        h2: "What PDF to Word here does and does not do",
        paragraphs: [
          "The PDF to Word tool on this site is text-based. It extracts the text page by page into a .docx file of editable paragraphs, which suits editing a paragraph, quoting a report or reformatting an essay. It does not rebuild the layout: fonts, columns, tables and images are not recreated. Expect to reformat the document yourself after conversion.",
          "On a scanned PDF this route returns no text, because there is nothing to extract. That empty result is a sign to switch tools, not a sign the file is broken."
        ]
      },
      {
        h2: "What OCR does, and its limits",
        paragraphs: [
          "OCR, short for optical character recognition, looks at the page image and recognises letter shapes, then outputs plain text you can copy or download. The OCR tool here reads English only, takes a scanned PDF, JPG or PNG up to 20 MB, and reads the first 10 pages of a PDF. Longer documents need to be split so the pages you need come first.",
          "Accuracy depends on the scan. Clear, straight, printed pages read well. Blurry, skewed or handwritten pages misread often, and characters such as 0 and O or 1 and l are common confusions. Proofread anything important against the original page before you rely on it."
        ]
      },
      {
        h2: "Choosing between Word output and plain text",
        paragraphs: [
          "Choose PDF to Word when the end goal is an editable document. Choose PDF to Text when you only need the words, for example to search a report or paste a paragraph into an email; the output is plain text with no formatting. For a scan, OCR gives plain text first, and you can paste that text into Word and format it there."
        ]
      }
    ],
    faqs: [
      { q: "Why did PDF to Word return an empty file?", a: "The PDF is probably a scan with no text layer, so there was no text to extract. Use the OCR tool to read the scanned pages instead." },
      { q: "Will the Word file look like the PDF?", a: "No. This conversion is text-based: editable paragraphs only. Fonts, columns, tables and images are not rebuilt." },
      { q: "Which languages does the OCR tool read?", a: "English only. Other languages need extra language data, which this tool does not load." },
      { q: "How many pages does OCR read from one PDF?", a: "The first 10 pages. For a longer scan, split the PDF so the pages you need are in the first part." },
      { q: "Is my document uploaded for conversion?", a: "No. Both tools run in your browser. The OCR engine itself downloads on first use, but your file stays on your device." }
    ],
    tools: ["pdf-to-word", "ocr-pdf", "pdf-to-text"],
    relatedGuides: ["merge-pdf-vs-split-pdf", "word-count-vs-character-count"]
  },
  {
    slug: "emi-vs-compound-interest",
    published: "2026-12-24",
    title: "EMI vs Compound Interest Explained",
    h1: "EMI vs compound interest — loan cost vs savings growth",
    description: "EMI spreads a loan into equal monthly payments, while compound interest grows savings over time. Compare formulas, worked examples and total cost versus growth.",
    directAnswer: "EMI is the fixed monthly payment that repays a loan with interest over a set number of months. Compound interest is growth on savings, where interest earns more interest over time. One measures the cost of borrowing, the other measures the growth of money you keep.",
    sections: [
      {
        h2: "Two formulas that run in opposite directions",
        paragraphs: [
          "The EMI formula is EMI = P x r x (1+r)^n / ((1+r)^n - 1), where P is the loan amount, r is the monthly rate (annual rate divided by 12) and n is the tenure in months. Each payment covers that month's interest first, and the rest reduces the loan balance, so the balance falls faster near the end.",
          "The compound interest formula is A = P x (1 + r/n)^(n x t), where P is the principal, r is the annual rate, n is how often interest compounds each year and t is the years. Interest is added to the balance, and later interest is calculated on the larger balance. That is the whole difference from simple interest, which only ever earns on the original principal."
        ],
        table: {
          caption: "EMI compared with compound interest",
          head: ["", "EMI (loan)", "Compound interest (savings)"],
          rows: [
            ["Money flow", "You pay every month", "Balance grows over time"],
            ["Key inputs", "Loan, rate, months", "Principal, rate, years, frequency"],
            ["Result to read", "Monthly EMI and total interest", "Final amount and interest earned"],
            ["Longer time means", "Lower EMI, more total interest", "More growth on growth"]
          ]
        }
      },
      {
        h2: "The same numbers, worked both ways",
        paragraphs: [
          "Borrow 100,000 at 10 percent annual interest for 5 years, which is 60 monthly payments. The EMI is about 2,124.70 a month. Total payment is about 127,482.27, so total interest is about 27,482.27 on top of the 100,000 borrowed.",
          "Now keep 100,000 saved at 10 percent a year for the same 5 years, compounded monthly. The final amount is about 164,530.89, of which about 64,530.89 is interest. Compounded yearly instead, it reaches about 161,051.00, so monthly compounding earns a little more at the same rate. Note the cash flow differs: the loan is repaid month by month, while the savings example leaves the full amount untouched for five years."
        ]
      },
      {
        h2: "Time helps one and costs the other",
        paragraphs: [
          "Stretching a loan over more years lowers the monthly EMI but raises the total interest, because interest runs for longer on a slowly falling balance. The same 100,000 at 10 percent over 10 years has an EMI of about 1,321.51, yet total interest rises to about 58,580.88. Always compare total interest, not only the monthly figure.",
          "For savings, more time works in your favour because each period of interest joins the balance. Regular monthly investing, such as a SIP, applies the same compounding idea to a series of deposits: 5,000 a month at an expected 10 percent a year for 5 years grows to about 390,411.91, from 300,000 invested. That return is an assumption you enter, not a promise."
        ]
      },
      {
        h2: "Related calculators and honest limits",
        paragraphs: [
          "A mortgage payment uses the same EMI maths, with the loan amount worked out as home price minus down payment. A bigger down payment means a smaller loan, a smaller payment and less total interest. None of these calculators includes lender fees, taxes or insurance, and a savings result assumes the rate stays fixed for the whole period. Treat every result as an estimate for comparing options, not as financial advice, and check the lender's or provider's own figures before you commit."
        ]
      }
    ],
    faqs: [
      { q: "What is the EMI on 100,000 at 10 percent for 5 years?", a: "About 2,124.70 a month over 60 months. Total payment is about 127,482.27, so total interest is about 27,482.27." },
      { q: "How much does 100,000 grow at 10 percent for 5 years?", a: "Compounded monthly, about 164,530.89. Compounded yearly, about 161,051.00. The rate is assumed fixed for the full period." },
      { q: "Does a longer loan tenure save money?", a: "It lowers the monthly EMI but increases total interest, because interest runs for longer. Compare both numbers before choosing." },
      { q: "What happens at a 0 percent interest rate?", a: "The EMI is simply the loan divided by the months. For 100,000 over 5 years, that is about 1,666.67 a month." },
      { q: "Is a SIP the same as compound interest?", a: "A SIP invests a fixed amount monthly, and each deposit compounds. Compound interest on one lump sum grows a single deposit instead." }
    ],
    tools: ["loan-emi-calculator", "compound-interest-calculator", "sip-calculator", "mortgage-calculator"],
    relatedGuides: ["merge-pdf-vs-split-pdf", "pdf-to-word-vs-ocr-pdf"]
  },
  {
    slug: "word-count-vs-character-count",
    published: "2026-12-24",
    title: "Word Count vs Character Count",
    h1: "Word count vs character count — limits that matter per platform",
    description: "Word count measures length, character count measures space in a field. Compare platform limits for titles, bios and captions, with spaces counted correctly.",
    directAnswer: "Word count suits essays, scripts and articles, where length is judged in words. Character count suits fixed fields such as titles, bios and captions, where every letter, space and punctuation mark takes room. When a platform sets a limit, it is almost always a character limit including spaces.",
    sections: [
      {
        h2: "What each count actually measures",
        paragraphs: [
          "Words are separated by spaces, so \"The quick brown fox jumps over the lazy dog.\" is 9 words. Characters count everything: that sentence is 44 characters including spaces and the full stop, and 36 characters without spaces. The gap between the two character counts is simply the spaces, which is why the version a limit uses matters.",
          "Platforms count characters with spaces. A 150-character bio limit means 150 characters in total, spaces and line breaks included in the budget you type into the field. Counting without spaces will tell you a draft fits when the platform says it does not."
        ],
        table: {
          caption: "Character limits and label limits by field",
          head: ["Field", "Limit", "Counted in"],
          rows: [
            ["YouTube title", "100", "Characters"],
            ["YouTube tags field", "500 in total", "Characters, commas included"],
            ["Instagram bio", "150", "Characters"],
            ["TikTok caption", "2,200", "Characters"],
            ["Instagram hashtags", "Up to 5 per post", "Hashtags, not characters"],
            ["TikTok hashtags", "Up to 5 per caption", "Hashtags, not characters"]
          ]
        }
      },
      {
        h2: "Limits that bite, and display cut-offs",
        paragraphs: [
          "Some limits stop you typing, and some only hide the rest. A YouTube title field allows 100 characters, but only about the first 60 show on a phone, so the important words belong at the front. An Instagram caption can run long, yet only about the first 125 characters show before the \"more\" cut in the feed. In both cases the practical limit is shorter than the field limit.",
          "Hashtag limits work differently again. Instagram allows up to 5 hashtags per post and TikTok caps a caption at 5 hashtags, so the question there is which five labels to choose, not how many characters they use. The characters still count inside a TikTok caption's 2,200, so long hashtags spend caption room too."
        ]
      },
      {
        h2: "When word count is the right measure",
        paragraphs: [
          "Assignments, articles and scripts are usually specified in words, because words track reading and speaking length better than characters do. Two texts with the same character count can read very differently if one uses long words and the other uses short ones. Use word count for length targets, and character count for fitting a field.",
          "Counters can disagree on edge cases. Numbers usually count as words, and a hyphenated word may count as one word or two depending on the tool. For an exam or assignment, use the counting method the institution specifies."
        ]
      },
      {
        h2: "Check both counts in one place",
        paragraphs: [
          "The Word Counter here shows words, characters with spaces, characters without spaces, sentences, paragraphs and reading time live as you type, and the text stays in your browser. Paste a draft title, bio or caption, read the character count with spaces against the field limit, and trim from the end so the opening words survive any cut-off."
        ]
      }
    ],
    faqs: [
      { q: "Do spaces count toward character limits?", a: "Yes, on the platforms listed here. Always check characters with spaces against a field limit such as a 150-character bio." },
      { q: "How many characters is a 100-word paragraph?", a: "Typically about 550 to 650 characters including spaces, depending on word length. Paste the text into a counter for the exact figure." },
      { q: "Why do two word counters give different totals?", a: "Usually hyphens, numbers and dashes. Tools treat hyphenated words and standalone numbers differently, so small totals can vary." },
      { q: "Which count should I check for a YouTube title?", a: "Characters. The field allows 100, and about the first 60 show on a phone, so front-load the important words." },
      { q: "Does punctuation count as a character?", a: "Yes. Every letter, space and punctuation mark is a character, though punctuation attached to a word does not add a word." }
    ],
    tools: ["word-counter", "instagram-bio-generator", "youtube-title-generator", "tiktok-caption-generator"],
    relatedGuides: ["youtube-tags-vs-hashtags", "instagram-caption-vs-bio-vs-hashtags"]
  },
  {
    slug: "instagram-caption-vs-bio-vs-hashtags",
    published: "2026-12-24",
    title: "Instagram Caption, Bio and Hashtags",
    h1: "Instagram caption vs bio vs hashtags — where each text goes",
    description: "An Instagram caption describes one post, the bio describes your profile in 150 characters, and hashtags label topics. Compare where each text belongs.",
    directAnswer: "The bio sits on your profile and describes you in 150 characters. A caption sits under one post or Reel and describes that content. Hashtags are topic labels, up to 5 per post, usually placed at the end of the caption or in the first comment.",
    sections: [
      {
        h2: "Three texts, three locations",
        paragraphs: [
          "Confusing these three wastes effort, because each is read in a different place. The bio is read once, when someone visits your profile and decides whether to follow. The caption is read with each post, in the feed. Hashtags are read by people browsing a topic, and by Instagram itself when it categorises the post."
        ],
        table: {
          caption: "Instagram caption, bio and hashtags compared",
          head: ["", "Bio", "Caption", "Hashtags"],
          rows: [
            ["Where it lives", "Your profile", "Under one post or Reel", "In the caption or first comment"],
            ["Describes", "You and your offer", "That single post", "The topic"],
            ["Limit", "150 characters", "First 125 characters show in feed", "Up to 5 per post"],
            ["Change it", "When your offer changes", "Every post", "Every post"]
          ]
        }
      },
      {
        h2: "The bio: 150 characters about you",
        paragraphs: [
          "A bio has to say who you are, who the account is for, and what to do next, all inside 150 characters including spaces. One idea per line reads well on a phone, and one call to action is enough. Because the bio stays until you edit it, it should describe your ongoing offer, not one post or one launch that will end.",
          "Searchable words help here. Instagram search reads the profile name field, so putting your main keyword there, not only your name, makes the account easier to find. The bio generator here drafts options from your name, niche and chosen vibe, aimed under the 150-character limit."
        ]
      },
      {
        h2: "The caption: text for one post",
        paragraphs: [
          "A caption belongs to a single photo or Reel. Short captions under 125 characters show fully in the feed, so the hook or main point belongs in the first line. Longer captions suit posts that need context, such as a story, a recipe or instructions, but the opening line still has to earn the tap on \"more\".",
          "The caption generator here works from your topic and a mood such as aesthetic, funny, motivational or minimal, using templates. Copy a line, adjust it to the actual photo, then add your hashtags."
        ]
      },
      {
        h2: "Hashtags: five labels, chosen per post",
        paragraphs: [
          "Instagram allows up to 5 hashtags per post, and the same limit applies to Reels. That small number forces a choice: pick the five labels that describe this post most accurately, mixing a broad topic with narrower niche terms. They can sit at the end of the caption or in the first comment; either way they belong to the post, not to your profile.",
          "Hashtags help discovery, but they do not carry a post on their own. The photo, the caption and how people respond matter more, so spend your five labels on relevance rather than volume."
        ]
      }
    ],
    faqs: [
      { q: "How long can an Instagram bio be?", a: "150 characters, including spaces. The bio generator here aims to draft bios under that limit." },
      { q: "How many hashtags can one Instagram post have?", a: "Up to 5 per post, and the same limit applies to Reels. Choose the five most relevant labels for that post." },
      { q: "Where do hashtags go, caption or first comment?", a: "Either works. The hashtag generator here is built for pasting them into your caption or first comment." },
      { q: "How much of a caption shows in the feed?", a: "About the first 125 characters show before the \"more\" cut, so put the hook in the first line." },
      { q: "Should my bio mention my latest post?", a: "Only briefly, if at all. The bio describes your profile and offer in 150 characters, so keep it useful after that post ages." }
    ],
    tools: ["instagram-caption-generator", "instagram-bio-generator", "instagram-hashtag-generator"],
    relatedGuides: ["word-count-vs-character-count", "youtube-tags-vs-hashtags"]
  },
  {
    slug: "site-check-vs-accessibility-check",
    published: "2026-12-24",
    title: "Site Check vs Accessibility Check",
    h1: "Site check vs accessibility check — what each audit covers",
    description: "A site check reviews on-page SEO basics, an accessibility check reviews barriers for disabled users. Compare the exact checks, scores and limits of each audit.",
    directAnswer: "A site check audits on-page SEO basics such as the title, meta description and headings, and scores 10 browser checks out of 70. An accessibility check audits barriers such as missing alt text, form labels and colour contrast across 14 checks out of 100. A page can pass one audit and fail the other.",
    sections: [
      {
        h2: "What the site check covers",
        paragraphs: [
          "SiteCheck runs 10 checks on HTML you paste in: title, meta description, H1, image alt text, links, mobile viewport, page language, canonical link, Open Graph tags and word count. Those checks are scored out of 70, with a plain fix listed for each issue it finds.",
          "Three more checks, HTTPS, page status and load time, are worth 30 points but need a live fetch of the page. A browser tool cannot download other websites, so those checks are listed as not measured instead of being guessed. That is why the browser score is out of 70 rather than 100. The audit also does not measure backlinks, keyword volume, rankings or traffic, because it has no data source for them."
        ],
        table: {
          caption: "SiteCheck compared with AccessCheck",
          head: ["", "SiteCheck", "AccessCheck"],
          rows: [
            ["Focus", "On-page SEO basics", "Accessibility barriers"],
            ["Checks in browser", "10", "14"],
            ["Score", "Out of 70", "Out of 100"],
            ["Not measured", "HTTPS, status, load time", "Manual keyboard and screen-reader use"],
            ["Input", "Pasted HTML", "Pasted HTML"]
          ]
        }
      },
      {
        h2: "What the accessibility check covers",
        paragraphs: [
          "AccessCheck runs 14 checks on pasted HTML: page language, page title, image alt text, form labels, button names, link text, heading order, colour contrast, zoom, landmarks, duplicate IDs, tab order, media captions and a skip link. All 14 read the pasted HTML, so the browser score is the full 100 points.",
          "Two limits matter. Colour contrast is measured only from colour pairs in inline styles and style blocks; if colours come from an external stylesheet, the tool says so and gives half points rather than inventing a result. And a score of 100 is not proof of WCAG compliance. Automated checks cover only part of WCAG, so keyboard use, screen-reader announcements and whether alt text is actually accurate still need a person to check."
        ]
      },
      {
        h2: "The overlap, and why both audits earn their place",
        paragraphs: [
          "Three checks appear in both audits: page language, page title and image alt text. That overlap is real, because a missing title or missing alt text hurts both search presentation and people using assistive technology. Beyond the overlap, the audits split. Meta description, canonical link and Open Graph tags are site-check territory. Form labels, button names, heading order, contrast and tab order are accessibility territory.",
          "So a page with a strong title and meta description can still fail accessibility if its form fields have no labels. A page that is easy to use with a keyboard can still score poorly on the site check if it has no meta description or canonical link. Running both gives a fuller picture than either score alone."
        ]
      },
      {
        h2: "How to run both, and fix what they find",
        paragraphs: [
          "Open the page, choose View Source, copy the HTML and paste it into each tool. Neither tool uploads your HTML; the audit runs in your browser. Fix failed checks first, then re-audit the updated HTML to confirm the fix. Treat 60 out of 70 on SiteCheck and 90 out of 100 on AccessCheck as solid starting points, not as pass marks, and use the Meta Tag Generator when a title or meta description needs rewriting."
        ]
      }
    ],
    faqs: [
      { q: "Why is SiteCheck scored out of 70, not 100?", a: "HTTPS, page status and load time need a live fetch a browser page cannot do. Those 30 points are listed as not measured, never guessed." },
      { q: "Does 100 out of 100 mean my site is WCAG compliant?", a: "No. Automated checks cover only part of WCAG. Keyboard use and screen-reader behaviour still need a person to test." },
      { q: "Why can I not paste a URL instead of HTML?", a: "Browsers block a page from downloading other websites. Both tools therefore audit HTML you paste in, entirely in your browser." },
      { q: "Which checks do both audits share?", a: "Page language, page title and image alt text. The rest split between on-page SEO basics and accessibility barriers." },
      { q: "Why is colour contrast sometimes not measured?", a: "Contrast is read from inline styles and style blocks only. Colours in an external stylesheet earn half points with a note, not a guessed result." }
    ],
    tools: ["site-check", "access-check", "meta-tag-generator"],
    relatedGuides: ["word-count-vs-character-count", "jpg-vs-png-vs-webp"]
  }
];

export const getGuide = (slug) => GUIDES.find((g) => g.slug === slug);
export const guidesForTool = (toolSlug) => GUIDES.filter((g) => g.tools.includes(toolSlug));
