import { useState } from "react";
import { useCopy } from "../shared.jsx";
import { downloadText } from "../../utils/format.js";
import { formatJson, minifyJson, jsonStats } from "./jsonFormatter.js";

const SAMPLE = '{"name":"Example","tags":["json","formatter"],"stats":{"keys":3,"nested":true},"items":[1,2,3]}';

export default function JsonFormatter() {
  const [text, setText] = useState("");
  const [indent, setIndent] = useState("2");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const { msg, copy } = useCopy();

  const apply = (result) => {
    if (result.ok) {
      setOutput(result.output);
      setError("");
      setStatus("");
    } else {
      setOutput("");
      setStatus("");
      setError(result.error);
    }
  };
  const format = () => apply(formatJson(text, indent === "tab" ? "tab" : Number(indent)));
  const minify = () => apply(minifyJson(text));
  const validate = () => {
    const stats = jsonStats(text);
    if (stats.ok) {
      setError("");
      setStatus(`Valid JSON — ${stats.keys} object key${stats.keys === 1 ? "" : "s"}, nesting depth ${stats.depth}, ${stats.bytes} bytes.`);
    } else {
      setStatus("");
      setError(stats.error);
    }
  };
  const reset = () => { setText(""); setIndent("2"); setOutput(""); setError(""); setStatus(""); };

  return (
    <div>
      <p className="notice info">Local only — formatting and checking run in your browser. Your JSON is never uploaded. Keys must use double quotes, and trailing commas are not allowed in JSON.</p>
      <label htmlFor="json-input">Your JSON</label>
      <textarea id="json-input" className="input" rows={10} value={text} onChange={(e) => setText(e.target.value)} placeholder='Paste JSON here, e.g. {"name":"Example"}' spellCheck={false} />
      <label htmlFor="json-indent">Indent</label>
      <select id="json-indent" className="input" value={indent} onChange={(e) => setIndent(e.target.value)}>
        <option value="2">2 spaces</option>
        <option value="4">4 spaces</option>
        <option value="tab">Tab</option>
      </select>
      <div className="toolbar">
        <button type="button" className="btn" onClick={format}>Format</button>
        <button type="button" className="btn secondary" onClick={minify}>Minify</button>
        <button type="button" className="btn secondary" onClick={validate}>Validate</button>
        <button type="button" className="btn ghost" onClick={() => setText(SAMPLE)}>Load sample JSON</button>
        <button type="button" className="btn ghost" onClick={reset}>Reset</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {status && <p className="success" role="status">{status}</p>}
      {output && (
        <div>
          <label htmlFor="json-output">Result</label>
          <textarea id="json-output" className="input output" rows={12} readOnly value={output} spellCheck={false} />
          {msg && <p className="success" role="status">{msg}</p>}
          <div className="toolbar">
            <button type="button" className="btn secondary" onClick={() => copy(output)}>Copy</button>
            <button type="button" className="btn secondary" onClick={() => downloadText("formatted.json", output, "application/json")}>Download .json</button>
          </div>
        </div>
      )}
    </div>
  );
}
