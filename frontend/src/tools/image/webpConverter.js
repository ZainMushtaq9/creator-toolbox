// WebP Converter — pure helpers (no DOM).
// The component converts with the Canvas API in the browser; nothing is
// uploaded.

// "photo.JPG" -> "photo.webp", "archive.tar.png" -> "archive.tar.webp",
// "photo" -> "photo.webp", "" / ".png" -> "image.webp".
export function webpOutputName(name) {
  const base = String(name ?? "")
    .trim()
    .replace(/\.[^.]+$/, "")
    .trim();
  return `${base || "image"}.webp`;
}

// Human-readable byte size: 0 -> "0 B", 1536 -> "1.5 KB",
// 20 * 1024 * 1024 -> "20 MB". Invalid or negative input reads as "0 B".
export function formatBytes(n) {
  const bytes = Number(n);
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  const value = bytes / 1024 ** i;
  const text = i === 0 ? String(Math.round(value)) : value.toFixed(value >= 100 ? 0 : 1).replace(/\.0$/, "");
  return `${text} ${units[i]}`;
}

// Plain words for the quality slider value (10-100). Higher quality keeps
// more detail and usually makes a larger file; quality 100 is not
// guaranteed lossless in the browser encoder.
export function qualityLabel(q) {
  const quality = Math.min(100, Math.max(0, Number(q) || 0));
  if (quality < 40) return "Low quality, smaller file";
  if (quality < 70) return "Medium quality";
  if (quality < 90) return "High quality";
  return "Very high quality, larger file";
}
