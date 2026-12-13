// Privacy Policy and Terms Generator — template-based, client-side only.
// The user fills in their own facts (site name, contact, what data they
// collect, cookies, third-party services) and the generator fills those
// facts into plain-English templates. No API key, no LLM, nothing uploaded.
//
// This is a TEMPLATE, not legal advice. It does not claim compliance with
// GDPR, CCPA or any other law, and it does not update when laws change.
// That warning is printed at the top of every document it generates, and
// on the tool page. A site that collects payments, health data or
// children's data needs a lawyer, not this generator.

const HEADER = (title) => `${title}\n\nTEMPLATE — NOT LEGAL ADVICE. This document was generated from a general template using the facts you entered. It is not legal advice, it does not claim compliance with GDPR, CCPA or any other law, and it will not update when laws change. Have a lawyer review it before you rely on it, especially if your site collects payments, health data or children's data.\n`;

function dataList(data) {
  if (!data.length) return "We do not knowingly collect personal information beyond what your browser sends automatically when you visit the site (for example, your IP address and browser type, which our hosting provider may log).";
  const lines = {
    "name-email": "your name and email address, when you contact us or subscribe;",
    analytics: "anonymous usage information, such as which pages you visit and how long you stay (see the Cookie Policy);",
    cookies: "information stored in cookies on your device (see the Cookie Policy);",
    payments: "payment information, which is processed by our payment provider — we do not store your full card details on our own servers;",
    accounts: "account details you give us when you create an account, such as a username and password;",
    comments: "comments and messages you post on the site, which may be visible to other visitors;",
  };
  return "We collect:\n" + data.map((d) => `- ${lines[d] || d}`).join("\n");
}

export function generateDocs(form) {
  const site = (form.siteName || "").trim();
  const url = (form.siteUrl || "").trim();
  const email = (form.contactEmail || "").trim();
  const owner = (form.ownerName || "").trim();
  const country = (form.country || "").trim();
  const date = (form.effectiveDate || "").trim();
  const data = form.dataCollected || [];
  const thirdParty = (form.thirdParty || "").trim();
  const cookies = form.cookies || "essential";

  if (!site) throw new Error("Enter your site name first.");
  if (!email || !/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(email)) {
    throw new Error("Enter a valid contact email address — visitors need a way to contact you about their data.");
  }
  const who = owner ? `${site} (operated by ${owner})` : site;
  const where = url ? `${site} (${url})` : site;
  const law = country || "the country where the site is operated";
  const when = date || "the date you publish this page";

  const privacy = `${HEADER(`Privacy Policy — ${site}`)}
Effective date: ${when}

1. Who we are
${who} operates ${where}. Contact us at ${email} about anything in this policy.

2. What data we collect
${dataList(data)}

3. How we use it
We use the data only to run the site, answer your messages, and improve the content. We do not sell your personal information.

4. Who we share it with
We do not share your personal information with anyone except:
- our hosting provider, which stores the site and its logs;
${thirdParty ? `- ${thirdParty}, which we use on the site;\n` : ""}- the authorities, if the law requires it.
We do not sell personal information to advertisers.

5. How long we keep it
We keep contact messages only as long as needed to answer them. Analytics data, if collected, is kept in aggregated form.

6. Your rights
You can ask us what personal information we hold about you, ask us to correct it, or ask us to delete it, by emailing ${email}. We will answer within a reasonable time.

7. Children
This site is not aimed at children under 13. If you are a parent and believe your child has sent us personal information, email ${email} and we will delete it.

8. Changes
If this policy changes, we will update the effective date above. Please check this page from time to time.

9. Contact
Questions about this policy: ${email}.`;

  const terms = `${HEADER(`Terms of Use — ${site}`)}
Effective date: ${when}

1. Acceptance
By using ${where}, you agree to these terms. If you do not agree, do not use the site.

2. What the site is
${site} provides free online tools and information. The tools are provided as-is, without any warranty that they will always work or always be correct.

3. Your responsibilities
- Do not use the site for anything illegal.
- Do not try to break, overload or misuse the site or its tools.
- You are responsible for anything you paste into a tool, and for checking the result before you rely on it.

4. Intellectual property
The content of ${site} belongs to ${owner || site} unless it says otherwise. You may share links to the site. You may not copy the site and present it as your own.

5. Links to other sites
The site may link to other websites. We are not responsible for their content or their privacy practices.

6. Liability
To the fullest extent allowed by the law of ${law}, we are not liable for any loss or damage from using the site or from relying on a tool's output. If a tool gives a wrong result, check it yourself before you act on it.

7. Changes and termination
We may change these terms or stop the site at any time. The current terms are the ones on this page.

8. Governing law
These terms are governed by the law of ${law}.

9. Contact
Questions about these terms: ${email}.`;

  const cookieText = cookies === "none"
    ? "This site does not set cookies of its own. Our hosting provider may still log technical information, as described in the Privacy Policy."
    : cookies === "essential"
      ? "This site uses only cookies that are needed for it to work (for example, remembering a setting you chose). It does not use advertising cookies."
      : cookies === "analytics"
        ? "This site uses cookies that are needed for it to work, plus analytics cookies that tell us which pages are visited. The analytics data is aggregated and does not identify you by name."
        : "This site uses cookies that are needed for it to work, plus analytics and advertising cookies. Advertising cookies may be set by third parties to show you ads based on pages you visited.";

  const cookie = `${HEADER(`Cookie Policy — ${site}`)}
Effective date: ${when}

1. What cookies are
Cookies are small files stored on your device when you visit a website. They let the site remember things between visits.

2. What cookies this site uses
${cookieText}
${thirdParty ? `Third-party services used on this site: ${thirdParty}. Their cookies are governed by their own policies.\n` : ""}
3. How to control cookies
You can delete cookies or block them in your browser settings. Blocking cookies may stop some parts of the site from working. Search your browser's help for "delete cookies" to find the setting.

4. Contact
Questions about cookies: ${email}.`;

  const disclaimer = `${HEADER(`Disclaimer — ${site}`)}
Effective date: ${when}

1. General information
The content of ${where} is general information. It is not professional advice of any kind — not legal, medical, financial or technical advice.

2. No warranty
The site and its tools are provided as-is. We do not promise that any tool's output is correct, complete or suitable for your purpose. Check every result yourself before you rely on it.

3. External links
Links to other websites are provided for convenience. We do not endorse them and are not responsible for their content.

4. Contact
Questions: ${email}.`;

  return { privacy, terms, cookie, disclaimer };
}

export const DATA_OPTIONS = [
  { value: "name-email", label: "Name and email (contact form, newsletter)" },
  { value: "analytics", label: "Analytics (which pages are visited)" },
  { value: "cookies", label: "Cookies" },
  { value: "payments", label: "Payments" },
  { value: "accounts", label: "User accounts" },
  { value: "comments", label: "Comments or messages posted on the site" },
];

export const COOKIE_OPTIONS = [
  { value: "none", label: "No cookies of our own" },
  { value: "essential", label: "Essential cookies only" },
  { value: "analytics", label: "Essential + analytics cookies" },
  { value: "advertising", label: "Essential + analytics + advertising cookies" },
];
