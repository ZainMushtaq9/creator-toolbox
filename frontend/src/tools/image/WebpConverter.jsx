import { useState, useEffect, useRef } from "react";
import { downloadBlob } from "../../utils/format.js";
import { webpOutputName, formatBytes, qualityLabel } from "./webpConverter.js";

function webpEncodeSupported() {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    return canvas.toDataURL("image/webp").startsWith("data:image/webp");
  } catch {
    return false;
  }
}

export default function WebpConverter() {
  const [img, setImg] = useState(null);
  const [out, setOut] = useState(null);
  const [quality, setQuality] = useState(80);
  const [error, setError] = useState("");
  const [supported] = useState(webpEncodeSupported);
  const fileRef = useRef(null);
  // Patch 043 pattern: revoke preview/output object URLs when replaced or
  // on unmount.
  useEffect(() => () => { if (img?.url) URL.revokeObjectURL(img.url); }, [img?.url]);
  useEffect(() => () => { if (out?.url) URL.revokeObjectURL(out.url); }, [out?.url]);

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 20 * 1024 * 1024) { setError("File is over the 20 MB limit."); return; }
    if (!/^image\/(jpeg|png|webp|gif|bmp)$/.test(f.type) && !/\.(jpe?g|png|webp|gif|bmp)$/i.test(f.name)) {
      setError("Please choose a JPG, PNG, WebP, GIF or BMP image.");
      return;
    }
    setError("");
    const url = URL.createObjectURL(f);
    const image = new Image();
    image.onload = () => {
      setImg({ url, image, name: f.name, size: f.size, width: image.naturalWidth, height: image.naturalHeight });
      setOut(null);
    };
    image.onerror = () => { URL.revokeObjectURL(url); setError("That image could not be read."); };
    image.src = url;
  };

  const convert = () => {
    if (!supported) { setError("This browser cannot save WebP images, so conversion is not possible here. Try a recent Chrome, Edge or Firefox."); return; }
    if (!img) { setError("Upload an image first."); return; }
    setError("");
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    canvas.getContext("2d").drawImage(img.image, 0, 0);
    canvas.toBlob((blob) => {
      if (!blob || blob.type !== "image/webp") {
        setError("This browser cannot save WebP images, so conversion is not possible here. Try a recent Chrome, Edge or Firefox.");
        return;
      }
      setOut({ blob, url: URL.createObjectURL(blob) });
    }, "image/webp", quality / 100);
  };

  const reset = () => {
    setImg(null);
    setOut(null);
    setQuality(80);
    setError("");
    if (fileRef.current) fileRef.current.value = "";
  };

  const changePct = img && out ? Math.round(((out.blob.size - img.size) / img.size) * 100) : 0;

  return (
    <div>
      <p className="notice info">Local only — conversion uses the Canvas API in your browser. Nothing is uploaded. Animation is not preserved: an animated GIF or WebP becomes its first frame only. Transparency is kept for PNG input. Quality 100 is not guaranteed lossless in the browser encoder.</p>
      {!supported && <p className="error" role="alert">This browser cannot save WebP images, so conversion is not possible here. Try a recent Chrome, Edge or Firefox.</p>}
      <label htmlFor="webp-file">Upload an image (JPG, PNG, WebP, GIF or BMP, up to 20 MB)</label>
      <input id="webp-file" ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/bmp" onChange={onFile} />
      <label htmlFor="webp-quality">Quality: {quality} — {qualityLabel(quality)}</label>
      <input id="webp-quality" type="range" min="10" max="100" step="1" value={quality} onChange={(e) => setQuality(Number(e.target.value))} style={{ width: "100%" }} />
      <div className="toolbar">
        <button type="button" className="btn" disabled={!supported} onClick={convert}>Convert to WebP</button>
        <button type="button" className="btn ghost" onClick={reset}>Reset</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {img && (
        <div>
          <p>Original: {img.name} — {img.width} × {img.height} px, {formatBytes(img.size)}</p>
          <p><img className="preview" src={img.url} alt="Original image preview" /></p>
        </div>
      )}
      {out && img && (
        <div>
          <p className="success" role="status">
            WebP: {formatBytes(out.blob.size)} at quality {quality} —{" "}
            {changePct === 0 ? "the same size as the original" : changePct < 0 ? `${Math.abs(changePct)}% smaller than the original` : `${changePct}% larger than the original`}.
          </p>
          <p><img className="preview" src={out.url} alt="Converted WebP preview" /></p>
          <div className="toolbar">
            <button type="button" className="btn" onClick={() => downloadBlob(webpOutputName(img.name), out.blob)}>Download WebP</button>
          </div>
        </div>
      )}
    </div>
  );
}
