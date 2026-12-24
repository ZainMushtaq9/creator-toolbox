import { useState } from "react";
import { useCopy } from "../shared.jsx";
import { downloadText } from "../../utils/format.js";
import { buildMetaTags, metaWarnings } from "./metaTagGenerator.js";

const EMPTY = {
  title: "",
  description: "",
  url: "",
  image: "",
  siteName: "",
  author: "",
  type: "website",
  robots: "index, follow",
  twitterCard: "summary_large_image",
};

export default function MetaTagGenerator() {
  const [fields, setFields] = useState(EMPTY);
  const [output, setOutput] = useState("");
  const [warnings, setWarnings] = useState([]);
  const { msg, copy } = useCopy();
  const set = (key) => (e) => setFields((f) => ({ ...f, [key]: e.target.value }));

  const generate = () => {
    setOutput(buildMetaTags(fields));
    setWarnings(metaWarnings(fields));
  };
  const reset = () => { setFields(EMPTY); setOutput(""); setWarnings([]); };

  return (
    <div>
      <p className="notice info">Local only — the tags are built in your browser from what you type. Nothing is uploaded. Paste the result inside the &lt;head&gt; of your page. Only fields you fill in produce tags.</p>
      <label htmlFor="mt-title">Page title</label>
      <input id="mt-title" className="input" type="text" value={fields.title} onChange={set("title")} placeholder="e.g. How to Resize an Image Step by Step" />
      <label htmlFor="mt-description">Meta description ({fields.description.length} characters)</label>
      <textarea id="mt-description" className="input" rows={3} value={fields.description} onChange={set("description")} placeholder="One or two plain sentences that describe the page." />
      <label htmlFor="mt-url">Page URL</label>
      <input id="mt-url" className="input" type="url" value={fields.url} onChange={set("url")} placeholder="https://example.com/your-page" />
      <label htmlFor="mt-image">Image URL (for social previews)</label>
      <input id="mt-image" className="input" type="url" value={fields.image} onChange={set("image")} placeholder="https://example.com/preview.jpg" />
      <label htmlFor="mt-site">Site name</label>
      <input id="mt-site" className="input" type="text" value={fields.siteName} onChange={set("siteName")} placeholder="e.g. Example Blog" />
      <label htmlFor="mt-author">Author (optional)</label>
      <input id="mt-author" className="input" type="text" value={fields.author} onChange={set("author")} placeholder="e.g. Jane Smith" />
      <label htmlFor="mt-type">Page type</label>
      <select id="mt-type" className="input" value={fields.type} onChange={set("type")}>
        <option value="website">Website</option>
        <option value="article">Article</option>
      </select>
      <label htmlFor="mt-robots">Robots</label>
      <select id="mt-robots" className="input" value={fields.robots} onChange={set("robots")}>
        <option value="index, follow">index, follow — list the page and follow its links</option>
        <option value="noindex, follow">noindex, follow — do not list the page, but follow its links</option>
        <option value="index, nofollow">index, nofollow — list the page, do not follow its links</option>
        <option value="noindex, nofollow">noindex, nofollow — do not list the page or follow its links</option>
      </select>
      <label htmlFor="mt-twitter">Twitter card</label>
      <select id="mt-twitter" className="input" value={fields.twitterCard} onChange={set("twitterCard")}>
        <option value="summary_large_image">Summary with large image</option>
        <option value="summary">Summary</option>
      </select>
      <div className="toolbar">
        <button type="button" className="btn" onClick={generate}>Generate Meta Tags</button>
        <button type="button" className="btn ghost" onClick={reset}>Reset</button>
      </div>
      {warnings.length > 0 && (
        <ul className="result-list">
          {warnings.map((w) => <li key={w}><span>{w}</span></li>)}
        </ul>
      )}
      {output && (
        <div>
          <label htmlFor="mt-output">Generated tags</label>
          <textarea id="mt-output" className="input output" rows={12} readOnly value={output} />
          {msg && <p className="success" role="status">{msg}</p>}
          <div className="toolbar">
            <button type="button" className="btn secondary" onClick={() => copy(output)}>Copy</button>
            <button type="button" className="btn secondary" onClick={() => downloadText("meta-tags.html", output, "text/html")}>Download .html</button>
            <button type="button" className="btn secondary" onClick={() => downloadText("meta-tags.txt", output)}>Download .txt</button>
          </div>
        </div>
      )}
    </div>
  );
}
