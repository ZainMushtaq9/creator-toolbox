// JSON Formatter — pure helpers (no DOM).
// Formatting, minifying, validation and simple stats, all in the browser;
// the pasted JSON never leaves the page.

// Parse and, on failure, turn the engine's error into a clear message with
// a 1-based line/column when the message carries a character position
// (V8 includes "position N" for many errors, but not all — then line and
// column are null and the message still says what went wrong).
function parseJson(text) {
  const src = String(text ?? "");
  if (!src.trim()) {
    return { ok: false, value: null, error: "Paste some JSON first.", line: null, column: null };
  }
  try {
    return { ok: true, value: JSON.parse(src), error: "", line: null, column: null };
  } catch (err) {
    const message = err?.message || "That is not valid JSON.";
    const match = /position (\d+)/.exec(message);
    if (!match) {
      return { ok: false, value: null, error: `Invalid JSON: ${message}`, line: null, column: null };
    }
    const pos = Math.min(Number(match[1]), src.length);
    const before = src.slice(0, pos);
    const line = before.split("\n").length;
    const column = pos - before.lastIndexOf("\n");
    return {
      ok: false,
      value: null,
      error: `Invalid JSON at line ${line}, column ${column}: ${message}`,
      line,
      column,
    };
  }
}

function normalizeIndent(indent) {
  if (indent === "tab" || indent === "\t") return "\t";
  const n = Number(indent);
  return Number.isInteger(n) && n >= 0 && n <= 10 ? n : 2;
}

// indent: 2, 4 or "tab". Returns { ok, output, error, line, column }.
export function formatJson(text, indent = 2) {
  const parsed = parseJson(text);
  if (!parsed.ok) return { ok: false, output: "", error: parsed.error, line: parsed.line, column: parsed.column };
  return { ok: true, output: JSON.stringify(parsed.value, null, normalizeIndent(indent)), error: "", line: null, column: null };
}

export function minifyJson(text) {
  const parsed = parseJson(text);
  if (!parsed.ok) return { ok: false, output: "", error: parsed.error, line: parsed.line, column: parsed.column };
  return { ok: true, output: JSON.stringify(parsed.value), error: "", line: null, column: null };
}

function countKeysAndDepth(value) {
  if (Array.isArray(value)) {
    let keys = 0;
    let depth = 1;
    for (const item of value) {
      const child = countKeysAndDepth(item);
      keys += child.keys;
      depth = Math.max(depth, child.depth + 1);
    }
    return { keys, depth: value.length ? depth : 1 };
  }
  if (value !== null && typeof value === "object") {
    const entries = Object.values(value);
    let keys = Object.keys(value).length;
    let depth = 1;
    for (const item of entries) {
      const child = countKeysAndDepth(item);
      keys += child.keys;
      depth = Math.max(depth, child.depth + 1);
    }
    return { keys, depth: entries.length ? depth : 1 };
  }
  return { keys: 0, depth: 0 };
}

// { ok, keys, depth, bytes, error, line, column }
// keys: object keys counted recursively (array items are searched too).
// depth: nesting levels of objects/arrays; a plain value such as 42 or
// "text" has depth 0, {} and [] have depth 1.
// bytes: size of the input text in UTF-8 bytes.
export function jsonStats(text) {
  const src = String(text ?? "");
  const bytes = new TextEncoder().encode(src).length;
  const parsed = parseJson(src);
  if (!parsed.ok) {
    return { ok: false, keys: 0, depth: 0, bytes, error: parsed.error, line: parsed.line, column: parsed.column };
  }
  const { keys, depth } = countKeysAndDepth(parsed.value);
  return { ok: true, keys, depth, bytes, error: "", line: null, column: null };
}
