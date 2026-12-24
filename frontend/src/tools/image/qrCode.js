// QR Code Generator — pure helpers (no DOM, no QR library).
// The component does the actual drawing with the qrcode package in the
// browser; nothing is uploaded.

export const QR_MAX_CHARS = 2000;

// Trim the input and check it can sensibly be encoded. A QR code holds at
// most about 2,953 bytes of text at the lowest error-correction level, and
// less at higher levels or with multi-byte characters, so this helper caps
// input at 2,000 characters and says plainly that very long text may still
// not fit — the component reports the library's own failure if so.
export function normalizeQrInput(text) {
  const value = String(text ?? "").trim();
  if (!value) {
    return { ok: false, value: "", error: "Enter some text or a URL first." };
  }
  if (value.length > QR_MAX_CHARS) {
    return {
      ok: false,
      value,
      error: `That is ${value.length} characters. Keep it to ${QR_MAX_CHARS} characters or fewer — a QR code cannot hold very long text, and even shorter text may not fit at higher error-correction levels.`,
    };
  }
  return { ok: true, value, error: "" };
}

// Safe PNG file name derived from the encoded text, e.g.
// "https://example.com/menu" -> "qr-code-example-com-menu.png".
// Falls back to "qr-code.png" when nothing usable remains.
export function qrFileName(text) {
  const slug = String(text ?? "")
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/g, "");
  return slug ? `qr-code-${slug}.png` : "qr-code.png";
}
