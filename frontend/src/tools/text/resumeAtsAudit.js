// Resume ATS Checker engine — rule-based, text only, client-side.
// No file upload, no PDF parsing, no API key, no LLM. The CV text and the
// job description the user pastes never leave their browser.
//
// What the score is: this tool's own 0-100 check of how readable and
// keyword-matched a CV looks. It is NOT the score an employer's applicant
// tracking system gives, and it does not predict hiring. That is stated
// on the tool page, because no text check can know how a real ATS parses
// a file.
//
// 8 checks, 100 points:
//   Contact details 10, Sections 15, Keyword match 25, Action verbs 10,
//   Measurable results 15, Length 10, Dates 10, Formatting 5.

const STOPWORDS = new Set([
  "with", "that", "this", "from", "have", "will", "your", "their", "about",
  "should", "would", "could", "there", "which", "when", "where", "being",
  "also", "than", "then", "them", "they", "into", "over", "under", "such",
  "more", "most", "some", "each", "able", "using", "used", "role", "team",
  "work", "working", "year", "years", "experience", "skills", "ability",
  "strong", "good", "great", "candidate", "looking", "join", "must", "hiring",
  "need", "plus", "apply", "applicants", "position", "company",
]);

export const ACTION_VERBS = [
  "led", "built", "improved", "managed", "delivered", "created", "increased",
  "reduced", "designed", "developed", "launched", "automated", "analysed",
  "analyzed", "optimised", "optimized", "grew", "saved", "trained", "mentored",
  "coordinated", "implemented", "achieved", "raised", "cut", "shipped",
  "maintained", "supported", "organised", "organized", "planned", "tested",
];

function words(text) {
  return String(text || "").toLowerCase().match(/[a-z][a-z'-]+/g) || [];
}

export function extractKeywords(jobText, limit = 20) {
  const counts = new Map();
  for (const w of words(jobText)) {
    if (w.length < 4 || STOPWORDS.has(w)) continue;
    counts.set(w, (counts.get(w) || 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([word]) => word);
}

function check(name, status, detail, fix, points, max) {
  return { name, status, detail, fix, points, max };
}

export function auditResume(cvText, jobText = "") {
  const cv = String(cvText || "");
  if (!cv.trim()) {
    throw new Error("Paste your CV text first. Copy the text from your CV document and paste it here.");
  }
  const cvLower = cv.toLowerCase();
  const cvWords = cv.trim().split(/\s+/).filter(Boolean);
  const checks = [];
  let score = 0;
  const add = (c) => {
    checks.push(c);
    score += c.points;
  };

  // 1. Contact details — 10
  const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(cv);
  const hasPhone = /(?:\+?\d[\d\s()-]{6,}\d)/.test(cv);
  if (hasEmail && hasPhone) {
    add(check("Contact details", "pass", "Email address and phone number both found.", "Nothing to do.", 10, 10));
  } else if (hasEmail || hasPhone) {
    add(check("Contact details", "warn",
      hasEmail ? "Email found, but no phone number." : "Phone number found, but no email address.",
      "Put both an email address and a phone number at the top of your CV, so a recruiter can reach you either way.", 5, 10));
  } else {
    add(check("Contact details", "fail", "No email address or phone number found.",
      "Add an email address and a phone number at the top of your CV. Without them, a recruiter cannot contact you.", 0, 10));
  }

  // 2. Sections — 15 (5 each: Experience, Education, Skills)
  const sections = [
    { name: "Experience", found: /(work\s+)?experience|employment|career history/i.test(cv) },
    { name: "Education", found: /education|degree|university|college|bachelor|master/i.test(cv) },
    { name: "Skills", found: /skills|technologies|tools/i.test(cv) },
  ];
  const foundSections = sections.filter((s) => s.found);
  if (foundSections.length === 3) {
    add(check("Sections", "pass", "Experience, Education and Skills sections all found.", "Nothing to do.", 15, 15));
  } else if (foundSections.length > 0) {
    add(check("Sections", "warn",
      `Found: ${foundSections.map((s) => s.name).join(", ")}. Missing: ${sections.filter((s) => !s.found).map((s) => s.name).join(", ")}.`,
      "Give your CV clear headings — Experience, Education and Skills — so a reader and a parser can both find each part.", 5 * foundSections.length, 15));
  } else {
    add(check("Sections", "fail", "No Experience, Education or Skills heading found.",
      "Give your CV clear headings — Experience, Education and Skills — so a reader and a parser can both find each part.", 0, 15));
  }

  // 3. Keyword match against the job description — 25
  const keywords = extractKeywords(jobText);
  if (!keywords.length) {
    add(check("Keyword match", "warn",
      "No job description pasted, so keyword match could not be measured. Paste the job description for the full score.",
      "Paste the job description in the second box. The tool compares your CV with its keywords — the words the employer actually used.", 0, 25));
  } else {
    // Match by word form as well as exact word: "built" matches "build",
    // "analysis" matches "analyse", "delivered" matches "deliver".
    const cvWordList = words(cv);
    const matched = keywords.filter((k) => cvWordList.some((w) => w.startsWith(k.slice(0, 4)) || k.startsWith(w.slice(0, 4))));
    const missing = keywords.filter((k) => !cvWordList.some((w) => w.startsWith(k.slice(0, 4)) || k.startsWith(w.slice(0, 4))));
    const pct = Math.round((100 * matched.length) / keywords.length);
    if (pct >= 70) {
      add(check("Keyword match", "pass",
        `${matched.length} of ${keywords.length} job keywords found in your CV (${pct}%).`,
        "Nothing to do for these keywords.", 25, 25));
    } else if (pct >= 40) {
      add(check("Keyword match", "warn",
        `${matched.length} of ${keywords.length} job keywords found (${pct}%). Missing: ${missing.slice(0, 8).join(", ")}${missing.length > 8 ? ", …" : ""}.`,
        "Add the missing keywords honestly — only where you really have that skill or experience. Do not copy words you cannot back up.", 12, 25));
    } else {
      add(check("Keyword match", "fail",
        `${matched.length} of ${keywords.length} job keywords found (${pct}%). Missing: ${missing.slice(0, 8).join(", ")}${missing.length > 8 ? ", …" : ""}.`,
        "Rewrite your CV around the job description: use the employer's own words for the skills and tools you really have.", 0, 25));
    }
  }

  // 4. Action verbs — 10
  const cvWordSet = new Set(words(cv));
  const usedVerbs = ACTION_VERBS.filter((v) => cvWordSet.has(v));
  if (usedVerbs.length >= 5) {
    add(check("Action verbs", "pass", `${usedVerbs.length} action verbs used: ${usedVerbs.slice(0, 8).join(", ")}${usedVerbs.length > 8 ? ", …" : ""}.`, "Nothing to do.", 10, 10));
  } else if (usedVerbs.length >= 2) {
    add(check("Action verbs", "warn", `Only ${usedVerbs.length} action verbs used: ${usedVerbs.join(", ") || "none"}.`,
      "Start each bullet with an action verb — built, led, improved, delivered — instead of 'responsible for' or 'worked on'.", 5, 10));
  } else {
    add(check("Action verbs", "fail", "No action verbs found in your CV.",
      "Start each bullet with an action verb — built, led, improved, delivered — instead of 'responsible for' or 'worked on'.", 0, 10));
  }

  // 5. Measurable results — 15
  const numbers = cv.match(/\d+(?:\.\d+)?\s*%|\d+(?:\.\d+)?\s*(?:rs|pkr|usd|\$|£|€)|\b(?:increased|reduced|grew|saved|cut|raised|improved)\b[^.]{0,40}?\d/gim) || [];
  const allNumbers = cv.match(/\d+(?:\.\d+)?/g) || [];
  if (numbers.length >= 3) {
    add(check("Measurable results", "pass", `${numbers.length} results with numbers found (percentages, money or amounts).`, "Nothing to do.", 15, 15));
  } else if (allNumbers.length >= 1) {
    add(check("Measurable results", "warn", `${allNumbers.length} numbers found, but only ${numbers.length} are tied to a result (a percentage, an amount saved, or a growth figure).`,
      "Add numbers to your bullets: 'increased sales by 20%', 'cut load time from 5s to 2s', 'managed a team of 4'. Numbers are what a reader remembers.", 7, 15));
  } else {
    add(check("Measurable results", "fail", "No numbers at all in your CV.",
      "Add numbers to your bullets: 'increased sales by 20%', 'cut load time from 5s to 2s', 'managed a team of 4'. Numbers are what a reader remembers.", 0, 15));
  }

  // 6. Length — 10
  const n = cvWords.length;
  if (n >= 300 && n <= 800) {
    add(check("Length", "pass", `${n} words — a good length for a CV.`, "Nothing to do.", 10, 10));
  } else if ((n >= 200 && n < 300) || (n > 800 && n <= 1000)) {
    add(check("Length", "warn", `${n} words.`,
      n < 300 ? "Add more detail to your experience — one or two bullets per job, with what you did and what changed." : "Cut your CV to under 800 words. Keep only the experience that fits the job you want.",
      5, 10));
  } else {
    add(check("Length", "fail", `${n} words.`,
      n < 200 ? "Your CV is too short to show what you can do. Add your experience, skills and education with real detail." : "Your CV is too long. Cut it to under 800 words and keep only the experience that fits the job you want.",
      0, 10));
  }

  // 7. Dates — 10
  const years = cv.match(/\b(?:19|20)\d{2}\b/g) || [];
  if (years.length >= 2) {
    add(check("Dates", "pass", `${years.length} years mentioned, so jobs and study can be placed in time.`, "Nothing to do.", 10, 10));
  } else if (years.length === 1) {
    add(check("Dates", "warn", "Only one year mentioned.",
      "Put a start and end year on every job and every course, for example '2023–2025'. A CV without dates looks incomplete.", 5, 10));
  } else {
    add(check("Dates", "fail", "No years mentioned at all.",
      "Put a start and end year on every job and every course, for example '2023–2025'. A CV without dates looks incomplete.", 0, 10));
  }

  // 8. Formatting — 5. Only symbols and emoji are checked here: a pasted
  // CV has no real line breaks, so line length is not a fair test.
  const badChars = (cv.match(/[■●◆►|]{2,}|[\u{1F300}-\u{1FAFF}]/gu) || []).length;
  if (!badChars) {
    add(check("Formatting", "pass", "No tables, graphics or emoji in the pasted text.", "Nothing to do.", 5, 5));
  } else {
    add(check("Formatting", "warn",
      "Special symbols or emoji found. Pasted text cannot show tables or images — check the file itself too.",
      "Keep the layout simple: plain headings, plain bullets, no tables, no graphics inside the text. Parsers read simple layouts best.", 0, 5));
  }

  const fails = checks.filter((c) => c.status === "fail").length;
  const warns = checks.filter((c) => c.status === "warn").length;
  const summary = `Score ${score}/100. ${fails} failed, ${warns} need attention. ` +
    "This is this tool's own check, not the score an employer's ATS gives, and it does not predict hiring. " +
    "Fix the failed checks first, then re-check with the job description pasted in.";

  return { score, maxScore: 100, checks, summary, words: n, keywords };
}

export const SAMPLE_GOOD_CV = `Muhammad Zain Mushtaq
Email: zainmushtaq5439@gmail.com | Phone: +92 306 9750936 | Multan, Pakistan

Summary
Python developer with experience in machine learning, data analysis and web development. I analyse data with Python and SQL, build machine learning models, and ship web applications with Flask for real clients. I work in a team, use Git and version control every day, and deliver projects on time.

Experience
AI and Chatbot Developer, ABIT Consulting, Multan — March 2025 to August 2025
- Built a university helpdesk chatbot in Python and Flask that answered 500 student questions a week and reduced support emails by 30%.
- Developed a SQL query agent that cut report time from 2 hours to 15 minutes for the finance team.
- Led a team of 3 developers and delivered 4 chatbot projects on time.
- Automated the monthly report process and saved the team 20 hours of manual work every month.

Freelance Machine Learning Engineer — September 2023 to March 2025
- Created a heart disease prediction model in Python with 92% accuracy using scikit-learn and TensorFlow.
- Improved a diabetes prediction model from 85% to 94% accuracy by cleaning the training data and tuning the model.
- Managed 6 client projects and increased repeat work by 40%.
- Built a dashboard in Flask that showed model results to doctors and reduced their review time by half.

Projects
Aiclinix — Multi-Disease Detection System, 2024 to 2025
- Designed and built a Flask web application that runs 5 disease prediction models from one page.
- Tested the models on 10,000 patient records and reached up to 99% accuracy on the best model.
- Presented the project to university staff and received the University Merit Award in 2025.

Education
BS Information Technology, Bahauddin Zakariya University, Multan — 2020 to 2025. Final grade 3.51 out of 4.00. Thesis: multi-disease detection using Python Flask.

Skills
Python, Flask, machine learning, data analysis, SQL, Git, GitHub, scikit-learn, TensorFlow, Jupyter, web development, NLP, computer vision.`;

export const SAMPLE_GOOD_JOB = `We are hiring a Python Developer for our data team. You will build machine learning models, analyse data with Python and SQL, and ship web applications with Flask. You need strong Python skills, experience with machine learning and data analysis, Git for version control, and the ability to work in a team and deliver projects on time. Experience with TensorFlow, scikit-learn and NLP is a plus.`;

export const SAMPLE_BAD_CV = `Zain
I am a hard worker looking for a job. I have done many things and I am good at computers. I worked at a shop and helped people. I am responsible for many tasks and I worked on projects. Please give me a chance.`;

export const SAMPLE_BAD_JOB = SAMPLE_GOOD_JOB;
