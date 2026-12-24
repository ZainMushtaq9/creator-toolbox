import { useState } from "react";
import { useCopy } from "../shared.jsx";
import { generatePassword, entropyBits, strengthLabel } from "./passwordGenerator.js";

const DEFAULTS = { length: 16, lowercase: true, uppercase: true, numbers: true, symbols: true, excludeAmbiguous: false };
const CLASS_FIELDS = [
  { key: "lowercase", label: "Lowercase letters (a-z)" },
  { key: "uppercase", label: "Uppercase letters (A-Z)" },
  { key: "numbers", label: "Numbers (0-9)" },
  { key: "symbols", label: "Symbols (!@#$…)" },
];

export default function PasswordGenerator() {
  const [options, setOptions] = useState(DEFAULTS);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const { msg, copy } = useCopy();

  const setLength = (value) => {
    const length = Math.min(64, Math.max(8, Number(value) || 8));
    setOptions((o) => ({ ...o, length }));
  };
  const toggle = (key) => (e) => setOptions((o) => ({ ...o, [key]: e.target.checked }));

  const generate = () => {
    try {
      // Generated locally with crypto.getRandomValues. The password is
      // kept only in this page's state — never sent, stored or logged.
      const password = generatePassword(options);
      const bits = entropyBits(options);
      setResult({ password, bits, label: strengthLabel(bits) });
      setError("");
    } catch (err) {
      setResult(null);
      setError(err?.message || "A password could not be generated with these settings.");
    }
  };
  const reset = () => { setOptions(DEFAULTS); setResult(null); setError(""); };

  return (
    <div>
      <p className="notice info">Local only — passwords are generated in your browser with crypto.getRandomValues. They are never sent or stored anywhere. Copy the password into your password manager; this page does not keep it after you leave.</p>
      <label htmlFor="pw-length-range">Length: {options.length} characters</label>
      <input id="pw-length-range" type="range" min="8" max="64" step="1" value={options.length} onChange={(e) => setLength(e.target.value)} style={{ width: "100%" }} />
      <label htmlFor="pw-length">Length (8-64)</label>
      <input id="pw-length" className="input" type="number" min="8" max="64" step="1" value={options.length} onChange={(e) => setLength(e.target.value)} />
      {CLASS_FIELDS.map(({ key, label }) => (
        <p key={key}>
          <input id={`pw-${key}`} type="checkbox" checked={options[key]} onChange={toggle(key)} />{" "}
          <label htmlFor={`pw-${key}`}>{label}</label>
        </p>
      ))}
      <p>
        <input id="pw-exclude-ambiguous" type="checkbox" checked={options.excludeAmbiguous} onChange={toggle("excludeAmbiguous")} />{" "}
        <label htmlFor="pw-exclude-ambiguous">Exclude look-alike characters (0, O, 1, l, I)</label>
      </p>
      <div className="toolbar">
        <button type="button" className="btn" onClick={generate}>{result ? "Generate another" : "Generate Password"}</button>
        <button type="button" className="btn ghost" onClick={reset}>Reset</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {result && (
        <div>
          <label htmlFor="pw-result">Your password</label>
          <input id="pw-result" className="input output" type="text" readOnly value={result.password} autoComplete="off" spellCheck={false} />
          <p>Estimated entropy: about {Math.round(result.bits)} bits ({result.label}). This is an estimate based on the length and character types used, not a promise about any real attack.</p>
          {msg && <p className="success" role="status">{msg}</p>}
          <div className="toolbar">
            <button type="button" className="btn secondary" onClick={() => copy(result.password)}>Copy</button>
            <button type="button" className="btn secondary" onClick={generate}>Regenerate</button>
          </div>
        </div>
      )}
    </div>
  );
}
