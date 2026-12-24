import { useState, useEffect, useRef } from "react";
import QRCode from "qrcode";
import { normalizeQrInput, qrFileName } from "./qrCode.js";

const SIZES = [256, 512, 1024];
const LEVELS = [
  { value: "M", label: "Medium (M) — recovers about 15% damage" },
  { value: "Q", label: "Quartile (Q) — recovers about 25% damage" },
  { value: "H", label: "High (H) — recovers about 30% damage" },
];

export default function QrCodeGenerator() {
  const [text, setText] = useState("");
  const [size, setSize] = useState(512);
  const [level, setLevel] = useState("M");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const canvasRef = useRef(null);

  const draw = async (value, px, ecc) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      await QRCode.toCanvas(canvas, value, { width: px, margin: 2, errorCorrectionLevel: ecc });
      setError("");
      setReady(true);
    } catch {
      setReady(false);
      setError("That text does not fit in a QR code at this error-correction level. Shorten the text, or choose a lower level such as Medium (M).");
    }
  };

  // Live preview: redraw as the text, size or level changes. Empty or
  // over-long input clears the preview without an error while typing;
  // the Generate button reports the problem in words.
  useEffect(() => {
    const check = normalizeQrInput(text);
    if (!check.ok) {
      setReady(false);
      const canvas = canvasRef.current;
      if (canvas) canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    draw(check.value, size, level);
  }, [text, size, level]);

  const generate = () => {
    const check = normalizeQrInput(text);
    if (!check.ok) { setError(check.error); setReady(false); return; }
    draw(check.value, size, level);
  };

  const download = async () => {
    const check = normalizeQrInput(text);
    if (!check.ok) { setError(check.error); return; }
    try {
      const dataUrl = await QRCode.toDataURL(check.value, { width: size, margin: 2, errorCorrectionLevel: level });
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = qrFileName(check.value);
      a.click();
    } catch {
      setError("That text does not fit in a QR code at this error-correction level. Shorten the text, or choose a lower level such as Medium (M).");
    }
  };

  const reset = () => { setText(""); setSize(512); setLevel("M"); setError(""); setReady(false); };

  return (
    <div>
      <p className="notice info">Local only — the QR code is drawn in your browser. Nothing is uploaded, and the text is stored inside the image itself, so the code keeps working as long as the destination does. Higher error correction helps if part of the printed code is damaged, but holds less text.</p>
      <label htmlFor="qr-text">Text or URL</label>
      <textarea id="qr-text" className="input" rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. https://example.com/menu" />
      <label htmlFor="qr-size">Image size (pixels)</label>
      <select id="qr-size" className="input" value={size} onChange={(e) => setSize(Number(e.target.value))}>
        {SIZES.map((px) => <option key={px} value={px}>{px} × {px}</option>)}
      </select>
      <label htmlFor="qr-level">Error correction</label>
      <select id="qr-level" className="input" value={level} onChange={(e) => setLevel(e.target.value)}>
        {LEVELS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
      </select>
      <div className="toolbar">
        <button type="button" className="btn" onClick={generate}>Generate QR Code</button>
        <button type="button" className="btn secondary" disabled={!ready} onClick={download}>Download PNG</button>
        <button type="button" className="btn ghost" onClick={reset}>Reset</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <p><canvas ref={canvasRef} className="preview" style={{ maxWidth: "100%", height: "auto" }} role="img" aria-label={ready ? "QR code preview" : "QR code preview (empty until you enter text)"} /></p>
    </div>
  );
}
