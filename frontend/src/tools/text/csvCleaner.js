// CSV Data Cleaner and Analyzer — client-side only.
// Paste CSV text or open a CSV file in the browser. The file is read with
// FileReader and never leaves the browser; nothing is uploaded or stored.
//
// What it does, and nothing else:
//   - trims leading and trailing spaces from every cell;
//   - removes rows that are entirely empty;
//   - removes exact duplicate rows (after trimming);
//   - removes columns that are entirely empty.
// It does NOT invent values for blank cells, does NOT change date formats,
// and does NOT change numbers. Every change is counted and reported, and
// the cleaned CSV can be downloaded. Column stats (blank, unique, numeric
// min/max/average) are calculated from the cleaned data.

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  const src = String(text || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      field = "";
      rows.push(row);
      row = [];
    } else {
      field += ch;
    }
  }
  if (field !== "" || row.length) {
    row.push(field);
    rows.push(row);
  }
  // Drop a final empty row created by a trailing newline.
  while (rows.length && rows[rows.length - 1].every((c) => c === "")) rows.pop();
  return rows;
}

export function toCsv(rows) {
  return rows
    .map((row) => row.map((cell) => {
      const s = String(cell ?? "");
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    }).join(","))
    .join("\n");
}

function isNumeric(value) {
  if (value === "") return false;
  return !Number.isNaN(Number(value.replace(/,/g, "")));
}

export function cleanCsv(text) {
  if (!String(text || "").trim()) {
    throw new Error("Paste CSV text or open a CSV file first.");
  }
  const parsed = parseCsv(text);
  if (parsed.length < 2) {
    throw new Error("The CSV needs at least a header row and one data row.");
  }
  const headers = parsed[0].map((h) => h.trim());
  const rawRows = parsed.slice(1);

  let trimmedCells = 0;
  let removedEmptyRows = 0;
  const trimmed = [];
  for (const row of rawRows) {
    const cells = headers.map((_, i) => {
      const raw = row[i] ?? "";
      const t = raw.trim();
      if (t !== raw) trimmedCells += 1;
      return t;
    });
    if (cells.every((c) => c === "")) {
      removedEmptyRows += 1;
      continue;
    }
    trimmed.push(cells);
  }

  // Remove exact duplicate rows (after trimming).
  const seen = new Set();
  const deduped = [];
  let removedDuplicateRows = 0;
  for (const row of trimmed) {
    const key = JSON.stringify(row);
    if (seen.has(key)) removedDuplicateRows += 1;
    else { seen.add(key); deduped.push(row); }
  }

  // Remove columns that are entirely empty.
  const removedEmptyColumns = [];
  const keptIndexes = headers.map((_, i) => i).filter((i) => {
    const empty = deduped.every((row) => (row[i] ?? "") === "");
    if (empty) removedEmptyColumns.push(headers[i] || `Column ${i + 1}`);
    return !empty;
  });
  const cleanedHeaders = keptIndexes.map((i) => headers[i]);
  const cleanedRows = deduped.map((row) => keptIndexes.map((i) => row[i] ?? ""));

  // Column stats from the cleaned data.
  const columnStats = cleanedHeaders.map((header, ci) => {
    const values = cleanedRows.map((row) => row[ci] ?? "");
    const blank = values.filter((v) => v === "").length;
    const nonBlank = values.filter((v) => v !== "");
    const unique = new Set(nonBlank).size;
    const numericValues = nonBlank.filter(isNumeric).map((v) => Number(v.replace(/,/g, "")));
    const stats = {
      header: header || `Column ${ci + 1}`,
      total: values.length,
      blank,
      unique,
      numeric: numericValues.length,
      min: null,
      max: null,
      average: null,
      sample: nonBlank.slice(0, 3),
    };
    if (numericValues.length) {
      stats.min = Math.min(...numericValues);
      stats.max = Math.max(...numericValues);
      stats.average = Math.round((numericValues.reduce((a, b) => a + b, 0) / numericValues.length) * 100) / 100;
    }
    return stats;
  });

  return {
    headers: cleanedHeaders,
    originalRows: rawRows.length,
    originalColumns: headers.length,
    cleanedRows: cleanedRows.length,
    cleanedColumns: cleanedHeaders.length,
    removedEmptyRows,
    removedDuplicateRows,
    removedEmptyColumns,
    trimmedCells,
    blankCells: cleanedRows.flat().filter((c) => c === "").length,
    rows: cleanedRows,
    columnStats,
    cleanedCsv: toCsv([cleanedHeaders, ...cleanedRows]),
    summary: `${rawRows.length} rows in, ${cleanedRows.length} rows out. Removed ${removedEmptyRows} empty rows, ${removedDuplicateRows} duplicate rows and ${removedEmptyColumns.length} empty columns. Trimmed ${trimmedCells} cells. ${cleanedRows.flat().filter((c) => c === "").length} blank cells remain — the tool does not invent values for them.`,
  };
}

export const SAMPLE_MESSY_CSV = `Name, Email , Amount, Notes, Extra
Ayesha Khan, ayesha@example.com, 5000, Paid,
Bilal Ahmed, bilal@example.com, 7500, Paid,
Ayesha Khan, ayesha@example.com, 5000, Paid,
, , , ,
Sara Malik, sara@example.com, 12000, Pending,
Bilal Ahmed, bilal@example.com, 7500, Paid,
Omar Raza, omar@example.com, , Pending,
Sara Malik, sara@example.com, 12000, Pending,`;

export const SAMPLE_CLEAN_CSV = `Name,Email,Amount,Notes
Ayesha Khan,ayesha@example.com,5000,Paid
Bilal Ahmed,bilal@example.com,7500,Paid
Sara Malik,sara@example.com,12000,Pending
Omar Raza,omar@example.com,3000,Paid`;
