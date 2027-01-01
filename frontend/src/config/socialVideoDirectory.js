// Social Video Tools directory data (patch 121). Official own-content
// download/export routes only — no third-party downloader is listed.
// Official links curl-checked 1 Jan 2027; each verified line says what
// was actually seen (200, redirect final URL, bot response, or homepage
// fallback). Never invent a deep link: unverifiable deep links fall back
// to the official homepage/help homepage and say so.
export const SOCIAL_VIDEO_PLATFORMS = [
  {
    "slug": "youtube",
    "name": "YouTube",
    "mark": "YT",
    "label": "YouTube Studio",
    "tags": [
      "short",
      "long",
      "export"
    ],
    "toolSlug": "youtube-link-toolkit",
    "officialUrl": "https://support.google.com/youtube/",
    "verified": "2027-01-01 (help homepage; deep article returned 404 to curl)",
    "route": "YouTube Studio → Content → video menu → Download",
    "toolDoes": "Video/playlist ID, clean link, thumbnails, embed, timestamp links",
    "description": "Long videos, Shorts and live streams you uploaded.",
    "officialOption": "Download your own upload from YouTube Studio (MP4, up to 720p for many uploads).",
    "exportOption": "Google Takeout can export your uploaded videos in bulk.",
    "formats": "MP4 from Studio; resolution depends on the upload.",
    "restrictions": "Only your own uploads; download limits and copyright strikes can block it.",
    "ownSteps": [
      "Sign in to YouTube Studio.",
      "Open Content and find your video or Short.",
      "Open its menu and choose Download (Save to device in the apps)."
    ],
    "permissionSteps": [
      "Ask the creator for written permission or the original file.",
      "Use only the file or official option the creator provides.",
      "Credit the creator as agreed and follow the platform terms."
    ],
    "keywords": "youtube studio download own video shorts takeout"
  },
  {
    "slug": "tiktok",
    "name": "TikTok",
    "mark": "TT",
    "label": "TikTok app",
    "tags": [
      "short",
      "export"
    ],
    "toolSlug": "tiktok-link-toolkit",
    "officialUrl": "https://support.tiktok.com/en/account-and-privacy/personalized-ads-and-data/requesting-your-data",
    "verified": "2027-01-01 (200, final tiktok.com/support FAQ)",
    "route": "TikTok app → your video → Share → Save video",
    "toolDoes": "Video ID, @username, clean share link",
    "description": "Short videos you posted.",
    "officialOption": "Save your own video from the app where the Save option is offered.",
    "exportOption": "Request a copy of your TikTok data from account settings.",
    "formats": "Saved file as TikTok provides it; a watermark may be included by TikTok itself.",
    "restrictions": "Saving can be switched off per video; never remove watermarks.",
    "ownSteps": [
      "Open your own video in the TikTok app.",
      "Tap Share, then Save video where offered.",
      "If Save is missing, check the video privacy settings or request your data export."
    ],
    "permissionSteps": [
      "Ask the creator for written permission or the original file.",
      "Use only the file or official option the creator provides.",
      "Credit the creator as agreed and follow the platform terms."
    ],
    "keywords": "tiktok save own video data export"
  },
  {
    "slug": "facebook",
    "name": "Facebook",
    "mark": "FB",
    "label": "Video menu",
    "tags": [
      "short",
      "long",
      "export"
    ],
    "toolSlug": "facebook-link-toolkit",
    "officialUrl": "https://www.facebook.com/help/1701730696756992",
    "verified": "2027-01-01 (HEAD 200; GET bot response 400)",
    "route": "Video menu → Download video where offered, or Accounts Centre export",
    "toolDoes": "Video/Reel ID, page name where present, clean link",
    "description": "Videos, Reels and Watch posts you uploaded.",
    "officialOption": "Download video from your own video menu where Facebook offers it.",
    "exportOption": "Accounts Centre → Your information and permissions → Export your information.",
    "formats": "Export archive as Facebook provides it; media quality options vary.",
    "restrictions": "Only content you own or administer; menu names vary by app version.",
    "ownSteps": [
      "Open your own video or Reel.",
      "Open its menu and choose Download video where offered.",
      "For a bulk copy, use Accounts Centre export your information."
    ],
    "permissionSteps": [
      "Ask the creator for written permission or the original file.",
      "Use only the file or official option the creator provides.",
      "Credit the creator as agreed and follow the platform terms."
    ],
    "keywords": "facebook download own video reel watch export information"
  },
  {
    "slug": "instagram",
    "name": "Instagram",
    "mark": "IG",
    "label": "Accounts Centre",
    "tags": [
      "short",
      "export"
    ],
    "toolSlug": "instagram-link-toolkit",
    "officialUrl": "https://help.instagram.com/181231772500920",
    "verified": "2027-01-01 (HEAD 200; GET bot response 400)",
    "route": "Accounts Centre → Your information and permissions → Export your information",
    "toolDoes": "Reel/post shortcode, @username where present, clean link",
    "description": "Reels, posts and Stories you shared.",
    "officialOption": "No general in-app download for every post; keep your originals.",
    "exportOption": "Export your information from Accounts Centre for your own media.",
    "formats": "Export archive as Instagram provides it.",
    "restrictions": "Private content and other people's posts are not yours to copy.",
    "ownSteps": [
      "Open Accounts Centre from Instagram settings.",
      "Choose Your information and permissions, then Export your information.",
      "Select your Instagram profile and start the export."
    ],
    "permissionSteps": [
      "Ask the creator for written permission or the original file.",
      "Use only the file or official option the creator provides.",
      "Credit the creator as agreed and follow the platform terms."
    ],
    "keywords": "instagram reels stories export information own content"
  },
  {
    "slug": "pinterest",
    "name": "Pinterest",
    "mark": "PIN",
    "label": "Your Pin options, or download your Pinterest data",
    "tags": [
      "short",
      "export"
    ],
    "toolSlug": "pinterest-link-toolkit",
    "officialUrl": "https://help.pinterest.com/en/article/download-your-pinterest-data",
    "verified": "2027-01-01 (200)",
    "route": "Your Pin options, or download your Pinterest data",
    "toolDoes": "Pin ID and clean share link",
    "description": "Pins and Pin videos you created.",
    "officialOption": "Use the options Pinterest offers on your own Pin, or your original file.",
    "exportOption": "Download your Pinterest data from account settings.",
    "formats": "Data export as Pinterest provides it.",
    "restrictions": "Only your own Pins; other creators' Pins need permission.",
    "ownSteps": [
      "Open your own Pin.",
      "Use the share or download options Pinterest offers for it.",
      "For account data, use the official download-your-data page."
    ],
    "permissionSteps": [
      "Ask the creator for written permission or the original file.",
      "Use only the file or official option the creator provides.",
      "Credit the creator as agreed and follow the platform terms."
    ],
    "keywords": "pinterest pin download own data"
  },
  {
    "slug": "x",
    "name": "X",
    "mark": "X",
    "label": "Settings",
    "tags": [
      "short",
      "export"
    ],
    "toolSlug": "x-link-toolkit",
    "officialUrl": "https://x.com/",
    "verified": "2027-01-01 (official homepage 200; help centre returned 403 to curl)",
    "route": "Settings → Your account → Download an archive of your data",
    "toolDoes": "Post ID, @username, clean x.com link",
    "description": "Posts with video that you published.",
    "officialOption": "Keep your original video file; X does not offer a general post download.",
    "exportOption": "Download an archive of your data from account settings.",
    "formats": "Archive as X provides it.",
    "restrictions": "Only your own posts; other people's media needs permission.",
    "ownSteps": [
      "Open Settings and privacy on X.",
      "Choose Your account, then Download an archive of your data.",
      "Confirm and wait for X to prepare the archive."
    ],
    "permissionSteps": [
      "Ask the creator for written permission or the original file.",
      "Use only the file or official option the creator provides.",
      "Credit the creator as agreed and follow the platform terms."
    ],
    "keywords": "x twitter archive download own data post video"
  },
  {
    "slug": "snapchat",
    "name": "Snapchat",
    "mark": "SNAP",
    "label": "Memories save/export, or Download My Data",
    "tags": [
      "short",
      "export"
    ],
    "toolSlug": "snapchat-link-toolkit",
    "officialUrl": "https://help.snapchat.com/hc/en-us/articles/7012305371156-How-do-I-download-my-data-from-Snapchat",
    "verified": "2027-01-01 (200)",
    "route": "Memories save/export, or Download My Data",
    "toolDoes": "Spotlight/profile ID where present, @username, clean link",
    "description": "Snaps, Stories and Spotlight posts you created.",
    "officialOption": "Save your own Snaps to Memories or your camera roll where offered.",
    "exportOption": "Download My Data from Snapchat account pages.",
    "formats": "Export as Snapchat provides it; some media may be links only.",
    "restrictions": "Disappearing content from others is not yours to save.",
    "ownSteps": [
      "Open Memories for Snaps you saved.",
      "Use the save or export option Snapchat offers for your own Snap.",
      "For account data, use Download My Data."
    ],
    "permissionSteps": [
      "Ask the creator for written permission or the original file.",
      "Use only the file or official option the creator provides.",
      "Credit the creator as agreed and follow the platform terms."
    ],
    "keywords": "snapchat memories spotlight download my data"
  },
  {
    "slug": "reddit",
    "name": "Reddit",
    "mark": "RD",
    "label": "Reddit data request page; keep your original upload",
    "tags": [
      "long",
      "export"
    ],
    "toolSlug": "reddit-link-toolkit",
    "officialUrl": "https://www.reddit.com/settings/data-request",
    "verified": "2027-01-01 (200)",
    "route": "Reddit data request page; keep your original upload",
    "toolDoes": "Post ID, subreddit, clean link",
    "description": "Posts and videos you submitted.",
    "officialOption": "Keep your original file; Reddit offers a data request, not a general video download.",
    "exportOption": "Request a copy of your Reddit data from settings.",
    "formats": "Data export as Reddit provides it.",
    "restrictions": "Only your own submissions; subreddit rules and copyright still apply.",
    "ownSteps": [
      "Open the official Reddit data-request page while signed in.",
      "Submit the request for your own account data.",
      "Keep originals of videos you upload."
    ],
    "permissionSteps": [
      "Ask the creator for written permission or the original file.",
      "Use only the file or official option the creator provides.",
      "Credit the creator as agreed and follow the platform terms."
    ],
    "keywords": "reddit data request own post video"
  },
  {
    "slug": "linkedin",
    "name": "LinkedIn",
    "mark": "IN",
    "label": "Settings",
    "tags": [
      "long",
      "export"
    ],
    "toolSlug": "linkedin-link-toolkit",
    "officialUrl": "https://www.linkedin.com/help/linkedin/answer/a1339364",
    "verified": "2027-01-01 (200)",
    "route": "Settings → Data privacy → Get a copy of your data",
    "toolDoes": "Post/activity ID where present, clean link",
    "description": "Posts and videos you published.",
    "officialOption": "Keep your original file; LinkedIn offers a data copy, not a general post download.",
    "exportOption": "Get a copy of your data from LinkedIn settings.",
    "formats": "Data archive as LinkedIn provides it.",
    "restrictions": "Only your own content; company page content needs admin rights.",
    "ownSteps": [
      "Open LinkedIn Settings, then Data privacy.",
      "Choose Get a copy of your data.",
      "Select the data you want and request the archive."
    ],
    "permissionSteps": [
      "Ask the creator for written permission or the original file.",
      "Use only the file or official option the creator provides.",
      "Credit the creator as agreed and follow the platform terms."
    ],
    "keywords": "linkedin download copy data own post video"
  },
  {
    "slug": "vimeo",
    "name": "Vimeo",
    "mark": "VM",
    "label": "Library",
    "tags": [
      "long",
      "export"
    ],
    "toolSlug": "vimeo-link-toolkit",
    "officialUrl": "https://help.vimeo.com/hc/en-us/articles/29641523095057-How-to-download-a-video-from-my-library",
    "verified": "2027-01-01 (200)",
    "route": "Library → your video → Download",
    "toolDoes": "Video ID, clean link, player.vimeo.com embed code",
    "description": "Videos in your own Vimeo library.",
    "officialOption": "Download your own video from your library or video settings.",
    "exportOption": "Download videos one by one from your library; no bulk download.",
    "formats": "Versions Vimeo offers; source file only if stored on your plan.",
    "restrictions": "Downloads of others' videos only where the owner enabled them.",
    "ownSteps": [
      "Open your Vimeo library.",
      "Select your video and open Download.",
      "Choose the version Vimeo offers and save it."
    ],
    "permissionSteps": [
      "Ask the creator for written permission or the original file.",
      "Use only the file or official option the creator provides.",
      "Credit the creator as agreed and follow the platform terms."
    ],
    "keywords": "vimeo download own library video embed"
  },
  {
    "slug": "dailymotion",
    "name": "Dailymotion",
    "mark": "DM",
    "label": "Dailymotion Studio",
    "tags": [
      "long"
    ],
    "toolSlug": "dailymotion-link-toolkit",
    "officialUrl": "https://www.dailymotion.com/",
    "verified": "2027-01-01 (official homepage 200; help centre returned 403 to curl)",
    "route": "Dailymotion Studio → Media → Videos → menu → Download",
    "toolDoes": "Video ID and clean share link",
    "description": "Videos you uploaded to Dailymotion.",
    "officialOption": "Download your own upload from Dailymotion Studio.",
    "exportOption": "Studio download for your own catalog, one video at a time.",
    "formats": "File as Dailymotion provides it; format is not promised here.",
    "restrictions": "Only videos you own or manage in Studio.",
    "ownSteps": [
      "Sign in to Dailymotion Studio.",
      "Open Media, then Videos.",
      "Open your video menu and choose Download."
    ],
    "permissionSteps": [
      "Ask the creator for written permission or the original file.",
      "Use only the file or official option the creator provides.",
      "Credit the creator as agreed and follow the platform terms."
    ],
    "keywords": "dailymotion studio download own video"
  },
  {
    "slug": "twitch",
    "name": "Twitch",
    "mark": "TW",
    "label": "Creator Dashboard",
    "tags": [
      "long",
      "export"
    ],
    "toolSlug": "twitch-link-toolkit",
    "officialUrl": "https://help.twitch.tv/",
    "verified": "2027-01-01 (200, final help.twitch.tv/s/)",
    "route": "Creator Dashboard → Content → Video Producer → Download",
    "toolDoes": "VOD/clip/channel ID where present, clean link",
    "description": "Streams, VODs and clips from your channel.",
    "officialOption": "Download your own VOD from Video Producer where offered.",
    "exportOption": "Export highlights/clips using Twitch creator tools where offered.",
    "formats": "File as Twitch provides it; VOD storage time depends on account type.",
    "restrictions": "Only your channel content; clips of others need permission.",
    "ownSteps": [
      "Open Creator Dashboard, then Content and Video Producer.",
      "Find your VOD or clip.",
      "Use the Download option Twitch offers for your own content."
    ],
    "permissionSteps": [
      "Ask the creator for written permission or the original file.",
      "Use only the file or official option the creator provides.",
      "Credit the creator as agreed and follow the platform terms."
    ],
    "keywords": "twitch vod clip download own stream video producer"
  },
  {
    "slug": "threads",
    "name": "Threads",
    "mark": "TH",
    "label": "Accounts Centre",
    "tags": [
      "short",
      "export"
    ],
    "toolSlug": "threads-link-toolkit",
    "officialUrl": "https://help.instagram.com/769983657850450",
    "verified": "2027-01-01 (HEAD 200; GET bot response 400)",
    "route": "Accounts Centre → Your information and permissions → Export your information",
    "toolDoes": "Post code, @username, clean link",
    "description": "Threads posts with media that you shared.",
    "officialOption": "No general in-app media download; keep your originals.",
    "exportOption": "Export your Threads information from Accounts Centre.",
    "formats": "Export archive as Meta provides it.",
    "restrictions": "Only your own Threads profile content.",
    "ownSteps": [
      "Open Accounts Centre from Threads or Instagram settings.",
      "Choose Your information and permissions, then Export your information.",
      "Select your Threads profile and start the export."
    ],
    "permissionSteps": [
      "Ask the creator for written permission or the original file.",
      "Use only the file or official option the creator provides.",
      "Credit the creator as agreed and follow the platform terms."
    ],
    "keywords": "threads export information own post media"
  },
  {
    "slug": "likee",
    "name": "Likee",
    "mark": "LK",
    "label": "Your profile video options in the Likee app, where offered",
    "tags": [
      "short"
    ],
    "toolSlug": "likee-link-toolkit",
    "officialUrl": "https://likee.video/",
    "verified": "2027-01-01 (official homepage 200; no verified deep help page found)",
    "route": "Your profile video options in the Likee app, where offered",
    "toolDoes": "Video ID/@username where present, clean link",
    "description": "Short videos you posted on Likee.",
    "officialOption": "Use save options Likee offers for your own video in the app, where available.",
    "exportOption": "Keep your original file; no verified bulk export page was found.",
    "formats": "File as Likee provides it, where a save option exists.",
    "restrictions": "Only your own videos; do not remove watermarks.",
    "ownSteps": [
      "Open your own video in Likee.",
      "Check the share or more-options menu for a save option.",
      "If none is offered, use your original file."
    ],
    "permissionSteps": [
      "Ask the creator for written permission or the original file.",
      "Use only the file or official option the creator provides.",
      "Credit the creator as agreed and follow the platform terms."
    ],
    "keywords": "likee save own video profile"
  },
  {
    "slug": "rumble",
    "name": "Rumble",
    "mark": "RB",
    "label": "Your channel video options on Rumble, where offered",
    "tags": [
      "long"
    ],
    "toolSlug": "rumble-link-toolkit",
    "officialUrl": "https://rumble.com/",
    "verified": "2027-01-01 (official homepage; curl bot-blocked 403, so not 200-verified)",
    "route": "Your channel video options on Rumble, where offered",
    "toolDoes": "Video code and clean share link",
    "description": "Videos you uploaded to your Rumble channel.",
    "officialOption": "Use download options Rumble offers for your own channel videos, where available.",
    "exportOption": "Keep your original file; no verified bulk export page was found.",
    "formats": "File as Rumble provides it, where a download option exists.",
    "restrictions": "Only your own channel content.",
    "ownSteps": [
      "Sign in to your Rumble channel.",
      "Open your video options.",
      "Use a download option only where Rumble offers one for your own video."
    ],
    "permissionSteps": [
      "Ask the creator for written permission or the original file.",
      "Use only the file or official option the creator provides.",
      "Credit the creator as agreed and follow the platform terms."
    ],
    "keywords": "rumble channel own video download option"
  }
];

export const SOCIAL_VIDEO_FILTERS = [
  {
    "slug": "all",
    "name": "All platforms",
    "tools": [
      "video-link-toolkit",
      "youtube-link-toolkit",
      "tiktok-link-toolkit",
      "facebook-link-toolkit",
      "instagram-link-toolkit",
      "pinterest-link-toolkit",
      "x-link-toolkit",
      "snapchat-link-toolkit",
      "reddit-link-toolkit",
      "linkedin-link-toolkit",
      "vimeo-link-toolkit",
      "dailymotion-link-toolkit",
      "twitch-link-toolkit",
      "threads-link-toolkit",
      "likee-link-toolkit",
      "rumble-link-toolkit"
    ],
    "note": "15 platforms plus the all-platform hub."
  },
  {
    "slug": "short",
    "name": "Short-form",
    "tools": [
      "video-link-toolkit",
      "youtube-link-toolkit",
      "tiktok-link-toolkit",
      "facebook-link-toolkit",
      "instagram-link-toolkit",
      "pinterest-link-toolkit",
      "x-link-toolkit",
      "snapchat-link-toolkit",
      "threads-link-toolkit",
      "likee-link-toolkit"
    ],
    "note": "Shorts, Reels, TikTok, Spotlight and similar."
  },
  {
    "slug": "long",
    "name": "Long-form and live",
    "tools": [
      "video-link-toolkit",
      "youtube-link-toolkit",
      "facebook-link-toolkit",
      "reddit-link-toolkit",
      "linkedin-link-toolkit",
      "vimeo-link-toolkit",
      "dailymotion-link-toolkit",
      "twitch-link-toolkit",
      "rumble-link-toolkit"
    ],
    "note": "Long videos, VODs, clips and streams."
  },
  {
    "slug": "export",
    "name": "Data export",
    "tools": [
      "video-link-toolkit",
      "youtube-link-toolkit",
      "tiktok-link-toolkit",
      "facebook-link-toolkit",
      "instagram-link-toolkit",
      "pinterest-link-toolkit",
      "x-link-toolkit",
      "snapchat-link-toolkit",
      "reddit-link-toolkit",
      "linkedin-link-toolkit",
      "vimeo-link-toolkit",
      "twitch-link-toolkit",
      "threads-link-toolkit"
    ],
    "note": "Platforms with an official account-data export route listed."
  }
];

export const SOCIAL_VIDEO_FAQS = [
  {
    "q": "Does CreatorToolbox download videos from these platforms?",
    "a": "No. CreatorToolbox never downloads or rips videos from YouTube, TikTok, Facebook, Instagram or any other platform, and it does not remove watermarks. The link toolkits read a link you paste — platform, ID and clean share link — and this category lists each platform's official route for your own content."
  },
  {
    "q": "How do I download a video I uploaded myself?",
    "a": "Use the platform's own route listed on its card: for example YouTube Studio Content Download, TikTok Share Save video, or Vimeo library Download. Menu names may vary slightly by app version."
  },
  {
    "q": "What if a creator gave me permission?",
    "a": "Ask for the original file or written permission, then use the file or official option the creator provides. Permission does not make third-party downloader sites official."
  },
  {
    "q": "Why are some official links help homepages?",
    "a": "Where a deep help link could not be verified live with curl on 1 Jan 2027, the card links the platform's official homepage or help homepage and says so in its verified line, instead of inventing a deep link."
  },
  {
    "q": "Can I clean many links at once?",
    "a": "Yes. The Video Link Toolkit hub accepts up to 1000 mixed-platform links, removes duplicates, and exports clean links as CSV or TXT. YouTube thumbnails can be downloaded one by one as separate image files; no zip file is created."
  },
  {
    "q": "What is the direct file download in the hub for?",
    "a": "If you paste a direct link to your own .mp4, .webm, .mov or .mp3 file, for example on your own website or storage, the hub shows the file name and a download button. Only download files you own or have permission to use."
  },
  {
    "q": "Are my links uploaded to a server? Does it use AI?",
    "a": "No to both. Parsing runs in your browser with plain link rules, not AI, and pasted links are never uploaded. The only network request is the YouTube thumbnail preview from YouTube's image server."
  }
];

export const getSocialPlatform = (slug) => SOCIAL_VIDEO_PLATFORMS.find((p) => p.slug === slug);

// Official domains only: every officialUrl above must be on one of
// these (enforced by tests/unit/social-video-directory.test.mjs).
export const OFFICIAL_DOMAINS = [
  "google.com", "youtube.com", "tiktok.com", "facebook.com",
  "instagram.com", "pinterest.com", "x.com", "snapchat.com",
  "reddit.com", "linkedin.com", "vimeo.com", "dailymotion.com",
  "twitch.tv", "threads.net", "threads.com", "likee.video", "rumble.com",
];
