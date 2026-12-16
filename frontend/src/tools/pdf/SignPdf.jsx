import { useState, useRef, useEffect, useCallback } from "react";
import { formatBytes, validatePdfFile, validateImageFile } from "./pdfSmall.js";
import { downloadBlob } from "../../utils/format.js";

// Sign PDF (Patch 072): 1) upload a PDF, 2) create a signature — draw it
// with a chosen ink colour, or upload a signature image, 3) drag the
// signature on the rendered page preview to the exact spot and resize it,
// 4) apply and download. Everything runs in the browser; nothing is
// uploaded. This is a visible signature image, NOT a certified digital
// signature — it does not add cryptographic signing, and the page says so.
const INK_PRESETS = [
  { name: "Black", value: "#111111" },
  { name: "Blue", value: "#1d4ed8" },
  { name: "Dark blue", value: "#10243a" },
  { name: "Red", value: "#b91c1c" },
];

export default function SignPdf() {
  const [file, setFile] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  const [source, setSource] = useState("draw");
  const [sigImage, setSigImage] = useState(null);
  const [ink, setInk] = useState("#10243a");
  const [page, setPage] = useState(1);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [sigPreview, setSigPreview] = useState("");
  const [sigAspect, setSigAspect] = useState(160 / 420);
  const [pagePreview, setPagePreview] = useState("");
  const [pageAspect, setPageAspect] = useState(1.414); // height / width
  // Signature box on the preview, as fractions of the page (top-left origin).
  const [box, setBox] = useState({ left: 0.62, top: 0.8, widthFrac: 0.3 });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState(null);
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef([]);
  const fileBytesRef = useRef(null);
  const previewBoxRef = useRef(null);
  const dragRef = useRef(null);

  const redrawCanvas = useCallback((color) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = color;
    for (const stroke of strokesRef.current) {
      if (stroke.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(stroke[0].x, stroke[0].y);
      for (const p of stroke.slice(1)) ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
    setSigPreview(strokesRef.current.length ? canvas.toDataURL("image/png") : "");
  }, []);

  // Changing the ink colour re-colours the whole drawn signature.
  useEffect(() => { if (source === "draw") redrawCanvas(ink); }, [ink, source, redrawCanvas]);

  const onFile = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const err = validatePdfFile(f);
    if (err) { setError(err); return; }
    setError(""); setFile(f); setOut(null); setPageCount(0); setPage(1);
    try {
      const { getPdfPageCount, readFileBytes } = await import("./pdfUtils.js");
      fileBytesRef.current = await readFileBytes(f);
      setPageCount(await getPdfPageCount(fileBytesRef.current));
    } catch {
      setError("That file could not be read. It may be damaged or password-protected — encrypted PDFs cannot be signed in the browser.");
      setFile(null); fileBytesRef.current = null;
    }
  };

  // Render the chosen page for the drag preview (PDF.js, browser-local).
  useEffect(() => {
    let cancelled = false;
    let url = "";
    (async () => {
      if (!fileBytesRef.current || !pageCount || page < 1 || page > pageCount) return;
      try {
        const { renderPdfPageToBlob } = await import("./pdfRender.js");
        const blob = await renderPdfPageToBlob(fileBytesRef.current, page, { scale: 1.5 });
        if (cancelled || !blob) return;
        url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => { if (!cancelled && img.naturalWidth) setPageAspect(img.naturalHeight / img.naturalWidth); };
        img.src = url;
        setPagePreview(url);
      } catch { /* preview is a helper; signing still works without it */ }
    })();
    return () => { cancelled = true; if (url) URL.revokeObjectURL(url); };
  }, [file, pageCount, page]);

  const onSigImage = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const err = validateImageFile(f);
    if (err) { setError(err); return; }
    setError(""); setSigImage(f);
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => { if (img.naturalWidth) setSigAspect(img.naturalHeight / img.naturalWidth); };
    img.src = url;
    setSigPreview(url);
  };

  const pos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const t = e.touches?.[0] || e;
    return {
      x: (t.clientX - rect.left) * (canvas.width / rect.width),
      y: (t.clientY - rect.top) * (canvas.height / rect.height),
    };
  };
  const startDraw = (e) => {
    e.preventDefault();
    drawingRef.current = true;
    strokesRef.current.push([pos(e)]);
  };
  const draw = (e) => {
    if (!drawingRef.current) return;
    e.preventDefault();
    strokesRef.current[strokesRef.current.length - 1].push(pos(e));
    redrawCanvas(ink);
    setHasDrawn(true);
  };
  const stopDraw = () => { drawingRef.current = false; };
  const clearCanvas = () => {
    strokesRef.current = [];
    setHasDrawn(false);
    redrawCanvas(ink);
  };

  // Drag the signature box on the page preview; corner handle resizes it.
  const boxHeightFrac = (widthFrac) => (widthFrac * sigAspect) / pageAspect;
  const clampBox = (b) => ({
    widthFrac: Math.max(0.08, Math.min(0.8, b.widthFrac)),
    left: Math.max(0, Math.min(1 - b.widthFrac, b.left)),
    top: Math.max(0, Math.min(1 - boxHeightFrac(b.widthFrac), b.top)),
  });
  const startDrag = (mode) => (e) => {
    e.preventDefault();
    const t = e.touches?.[0] || e;
    dragRef.current = { mode, startX: t.clientX, startY: t.clientY, box: { ...box } };
  };
  const onDragMove = (e) => {
    const drag = dragRef.current;
    const wrap = previewBoxRef.current;
    if (!drag || !wrap) return;
    e.preventDefault();
    const rect = wrap.getBoundingClientRect();
    const t = e.touches?.[0] || e;
    const dx = (t.clientX - drag.startX) / rect.width;
    const dy = (t.clientY - drag.startY) / rect.height;
    if (drag.mode === "move") {
      setBox(clampBox({ ...drag.box, left: drag.box.left + dx, top: drag.box.top + dy }));
    } else {
      setBox(clampBox({ ...drag.box, widthFrac: drag.box.widthFrac + dx }));
    }
  };
  const stopDrag = () => { dragRef.current = null; };

  const canvasToBytes = () => new Promise((resolve) => {
    canvasRef.current.toBlob(async (blob) => resolve(new Uint8Array(await blob.arrayBuffer())), "image/png");
  });

  const sign = async () => {
    if (!file || !pageCount) { setError("Upload a PDF first."); return; }
    if (page < 1 || page > pageCount) { setError(`Page must be between 1 and ${pageCount}.`); return; }
    setBusy(true); setError("");
    try {
      let imageBytes;
      let imageType = "png";
      if (source === "draw") {
        if (!hasDrawn) { setError("Draw your signature in the box first, or switch to uploading a signature image."); setBusy(false); return; }
        redrawCanvas(ink);
        imageBytes = await canvasToBytes();
      } else {
        if (!sigImage) { setError("Upload a signature image first (PNG with transparency works best)."); setBusy(false); return; }
        imageType = /\.png$/i.test(sigImage.name) || sigImage.type === "image/png" ? "png" : "jpg";
        imageBytes = new Uint8Array(await sigImage.arrayBuffer());
      }
      const { signPdf, readFileBytes } = await import("./pdfUtils.js");
      const bytes = await signPdf(fileBytesRef.current || await readFileBytes(file), {
        imageBytes, imageType, page,
        placement: pagePreview && sigPreview ? box : null,
        position: "bottom-right", width: 180,
      });
      const blob = new Blob([bytes], { type: "application/pdf" });
      setOut({ blob, name: file.name.replace(/\.pdf$/i, "") + "-signed.pdf", note: `Signature placed on page ${page}, where you put it on the preview.` });
    } catch (err) {
      setError("Signing failed. The file may be damaged or password-protected. (" + (err?.message || "unknown error") + ")");
    } finally { setBusy(false); }
  };

  const showPreview = Boolean(pagePreview && sigPreview);

  return (
    <div>
      <p className="notice info">Sign a PDF in four steps: upload it, create your signature, drag it to the right spot on the page, then download. Free, in your browser; nothing is uploaded. Note: this adds a visible signature image — it is not a certified digital signature.</p>

      <h3>1. Upload your PDF</h3>
      <label htmlFor="sg-file">Upload a PDF (up to 20 MB)</label>
      <input id="sg-file" type="file" accept="application/pdf,.pdf" onChange={onFile} />
      {file && <p>{file.name} — {formatBytes(file.size)}{pageCount ? ` · ${pageCount} pages` : ""}</p>}

      <h3>2. Create your signature</h3>
      <fieldset>
        <legend>Signature source</legend>
        <label><input type="radio" name="sg-source" value="draw" checked={source === "draw"} onChange={() => { setSource("draw"); setSigAspect(160 / 420); }} /> Draw it</label>
        <label style={{ marginLeft: 16 }}><input type="radio" name="sg-source" value="upload" checked={source === "upload"} onChange={() => { setSource("upload"); setSigPreview(sigImage ? URL.createObjectURL(sigImage) : ""); }} /> Upload an image</label>
      </fieldset>
      {source === "draw" ? (
        <div>
          <div className="toolbar" role="group" aria-label="Ink colour">
            <span>Ink colour:</span>
            {INK_PRESETS.map((p) => (
              <button
                key={p.value} type="button" className="btn btn-sm ghost"
                aria-pressed={ink === p.value}
                onClick={() => setInk(p.value)}
                style={{ borderColor: p.value, color: p.value, fontWeight: ink === p.value ? 700 : 400 }}
              >
                {p.name}
              </button>
            ))}
            <label htmlFor="sg-ink">Custom</label>
            <input id="sg-ink" type="color" value={ink} onChange={(e) => setInk(e.target.value)} aria-label="Custom ink colour" />
          </div>
          <p>Draw your signature in the box (mouse or touch). Changing the ink colour re-colours the whole signature:</p>
          <canvas
            ref={canvasRef}
            width={420}
            height={160}
            style={{ border: "1px solid var(--border, #ccc)", borderRadius: 6, touchAction: "none", maxWidth: "100%", background: "#fff" }}
            onMouseDown={startDraw}
            onMouseMove={draw}
            onMouseUp={stopDraw}
            onMouseLeave={stopDraw}
            onTouchStart={startDraw}
            onTouchMove={draw}
            onTouchEnd={stopDraw}
            aria-label="Draw your signature here"
          />
          <div className="toolbar"><button type="button" className="btn btn-sm ghost" onClick={clearCanvas}>Clear signature</button></div>
        </div>
      ) : (
        <div>
          <label htmlFor="sg-image">Upload a signature image (JPG or PNG — PNG with transparency works best)</label>
          <input id="sg-image" type="file" accept="image/jpeg,image/png" onChange={onSigImage} />
          {sigImage && <p>{sigImage.name} — {formatBytes(sigImage.size)}</p>}
        </div>
      )}

      <h3>3. Place it on the page</h3>
      <div className="toolbar">
        <label htmlFor="sg-page">Page</label>
        <input id="sg-page" type="number" min="1" max={Math.max(1, pageCount)} value={page} onChange={(e) => setPage(Number(e.target.value))} style={{ width: 80 }} />
        <label htmlFor="sg-size">Signature size</label>
        <input
          id="sg-size" type="range" min="10" max="60" step="1"
          value={Math.round(box.widthFrac * 100)}
          onChange={(e) => setBox((b) => clampBox({ ...b, widthFrac: Number(e.target.value) / 100 }))}
        />
      </div>
      {pagePreview ? (
        <div>
          <p>{sigPreview ? "Drag the signature to the right spot. Pull its bottom-right corner, or use the size slider, to make it bigger or smaller." : "Your page preview is ready — create a signature above and it will appear here to drag into place."}</p>
          <div
            ref={previewBoxRef}
            style={{ position: "relative", maxWidth: 560, border: "1px solid var(--border, #ccc)", borderRadius: 6, overflow: "hidden", touchAction: "none", background: "#fff" }}
            onMouseMove={onDragMove}
            onMouseUp={stopDrag}
            onMouseLeave={stopDrag}
            onTouchMove={onDragMove}
            onTouchEnd={stopDrag}
          >
            <img src={pagePreview} alt={`Preview of page ${page}`} style={{ display: "block", width: "100%" }} draggable={false} />
            {showPreview && (
              <div
                role="img" aria-label="Signature placement box — drag to move"
                style={{
                  position: "absolute",
                  left: `${box.left * 100}%`, top: `${box.top * 100}%`,
                  width: `${box.widthFrac * 100}%`,
                  outline: "2px dashed var(--accent, #176b58)", cursor: "move", touchAction: "none",
                }}
                onMouseDown={startDrag("move")}
                onTouchStart={startDrag("move")}
              >
                <img src={sigPreview} alt="" style={{ display: "block", width: "100%" }} draggable={false} />
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute", right: -8, bottom: -8, width: 16, height: 16,
                    background: "var(--accent, #176b58)", borderRadius: 3, cursor: "nwse-resize", touchAction: "none",
                  }}
                  onMouseDown={(e) => { e.stopPropagation(); startDrag("resize")(e); }}
                  onTouchStart={(e) => { e.stopPropagation(); startDrag("resize")(e); }}
                />
              </div>
            )}
          </div>
        </div>
      ) : (
        <p>Upload a PDF and the page preview will appear here, so you can drag the signature into place.</p>
      )}

      <h3>4. Sign and download</h3>
      <div className="toolbar"><button type="button" className="btn" disabled={busy || !file} onClick={sign}>{busy ? "Signing…" : "Sign PDF"}</button></div>
      {error && <p className="error" role="alert">{error}</p>}
      {out && (
        <div className="output">
          <p className="success">{out.note}</p>
          <div className="toolbar"><button type="button" className="btn" onClick={() => downloadBlob(out.name, out.blob)}>Download Signed PDF</button></div>
        </div>
      )}
    </div>
  );
}
