import { useState } from "react";
import { useCopy, Actions } from "../shared.jsx";
import { downloadText } from "../../utils/format.js";
import { generateDocs, DATA_OPTIONS, COOKIE_OPTIONS } from "./privacyGenerator.js";

const SAMPLE_FORM = {
  siteName: "Rosewood Bakery",
  siteUrl: "https://rosewoodbakery.example",
  contactEmail: "hello@rosewoodbakery.example",
  ownerName: "Ayesha Khan",
  country: "Pakistan",
  effectiveDate: "5 December 2026",
  dataCollected: ["name-email", "analytics", "cookies"],
  thirdParty: "Google Analytics",
  cookies: "analytics",
};

export default function PrivacyPolicyTermsGenerator() {
  const [form, setForm] = useState({
    siteName: "", siteUrl: "", contactEmail: "", ownerName: "",
    country: "", effectiveDate: "", dataCollected: [], thirdParty: "", cookies: "essential",
  });
  const [docs, setDocs] = useState(null);
  const [activeDoc, setActiveDoc] = useState("privacy");
  const [error, setError] = useState("");
  const { msg, copy } = useCopy();

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const toggleData = (value) => setForm((f) => ({
    ...f,
    dataCollected: f.dataCollected.includes(value)
      ? f.dataCollected.filter((v) => v !== value)
      : [...f.dataCollected, value],
  }));

  const generate = (input) => {
    try {
      const d = generateDocs(input);
      setDocs(d);
      setActiveDoc("privacy");
      setError("");
    } catch (e) {
      setDocs(null);
      setError(e.message || "Could not generate the documents.");
    }
  };

  const docNames = { privacy: "Privacy Policy", terms: "Terms of Use", cookie: "Cookie Policy", disclaimer: "Disclaimer" };
  const allDocs = docs ? Object.entries(docs).map(([key, text]) => `${text}\n\n---\n`).join("\n") : "";

  return (
    <div>
      <p className="notice info">
        Fill in the form and get four plain-English documents for your site — a Privacy Policy, Terms of Use, Cookie
        Policy and Disclaimer — to copy or download. Everything runs in your browser: your details never leave your
        device. <b>These are templates, not legal advice.</b> They do not claim compliance with GDPR, CCPA or any
        other law, and they do not update when laws change. Have a lawyer review them before you rely on them,
        especially if your site collects payments, health data or children&apos;s data.
      </p>

      <label htmlFor="pp-site">Site name</label>
      <input id="pp-site" className="input" type="text" value={form.siteName} onChange={(e) => set("siteName", e.target.value)} placeholder="Rosewood Bakery" />
      <label htmlFor="pp-url">Site URL (optional)</label>
      <input id="pp-url" className="input" type="url" value={form.siteUrl} onChange={(e) => set("siteUrl", e.target.value)} placeholder="https://example.com" />
      <label htmlFor="pp-email">Contact email</label>
      <input id="pp-email" className="input" type="email" value={form.contactEmail} onChange={(e) => set("contactEmail", e.target.value)} placeholder="hello@example.com" />
      <label htmlFor="pp-owner">Owner name (optional)</label>
      <input id="pp-owner" className="input" type="text" value={form.ownerName} onChange={(e) => set("ownerName", e.target.value)} placeholder="Ayesha Khan" />
      <label htmlFor="pp-country">Country / governing law (optional)</label>
      <input id="pp-country" className="input" type="text" value={form.country} onChange={(e) => set("country", e.target.value)} placeholder="Pakistan" />
      <label htmlFor="pp-date">Effective date (optional)</label>
      <input id="pp-date" className="input" type="text" value={form.effectiveDate} onChange={(e) => set("effectiveDate", e.target.value)} placeholder="5 December 2026" />

      <fieldset>
        <legend>What data does your site collect?</legend>
        {DATA_OPTIONS.map((o) => (
          <label key={o.value} style={{ display: "block", margin: "4px 0" }}>
            <input type="checkbox" checked={form.dataCollected.includes(o.value)} onChange={() => toggleData(o.value)} /> {o.label}
          </label>
        ))}
      </fieldset>

      <label htmlFor="pp-third">Third-party services (optional — for example, Google Analytics, YouTube embeds)</label>
      <input id="pp-third" className="input" type="text" value={form.thirdParty} onChange={(e) => set("thirdParty", e.target.value)} placeholder="Google Analytics" />
      <label htmlFor="pp-cookies">Cookies used</label>
      <select id="pp-cookies" className="input" value={form.cookies} onChange={(e) => set("cookies", e.target.value)}>
        {COOKIE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>

      <div className="toolbar">
        <button type="button" className="btn" onClick={() => generate(form)}>Generate the 4 documents</button>
        <button type="button" className="btn secondary" onClick={() => { setForm(SAMPLE_FORM); generate(SAMPLE_FORM); }}>Try an example</button>
      </div>
      {error && <p className="notice" role="alert">{error}</p>}

      {docs && (
        <div className="output">
          <h2>Your 4 documents</h2>
          <p>Each document starts with a &ldquo;template — not legal advice&rdquo; warning. Read each one, fix anything that does not fit your site, and have a lawyer review them before you rely on them.</p>
          <div className="toolbar" role="tablist" aria-label="Documents">
            {Object.keys(docNames).map((key) => (
              <button key={key} type="button" className={activeDoc === key ? "btn" : "btn secondary"} onClick={() => setActiveDoc(key)}>{docNames[key]}</button>
            ))}
          </div>
          <textarea className="input" rows={18} readOnly value={docs[activeDoc]} aria-label={docNames[activeDoc]} />
          {msg && <p className="success" role="status">{msg}</p>}
          <Actions
            hasResult={!!docs}
            onCopyAll={() => copy(docs[activeDoc])}
            onDownload={() => downloadText(`${activeDoc}-policy.txt`, docs[activeDoc])}
            onReset={() => { setDocs(null); setError(""); }}
          />
          <p><button type="button" className="btn secondary" onClick={() => copy(allDocs)}>Copy all 4 documents</button>{" "}
          <button type="button" className="btn secondary" onClick={() => downloadText("legal-documents.txt", allDocs)}>Download all 4 documents</button></p>
        </div>
      )}
    </div>
  );
}
