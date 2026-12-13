import { useState, useRef } from "react";
import { useCopy, Actions } from "../shared.jsx";
import { downloadText } from "../../utils/format.js";
import { cleanCsv, SAMPLE_MESSY_CSV, SAMPLE_CLEAN_CSV } from "./csvCleaner.js";

export default function CsvDataCleaner() {
  const [csvText, setCsvText] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");
  const fileRef = useRef(null);
  const { msg, copy } = useCopy();

  const runClean = (text) => {
    try {
      const r = cleanCsv(text);
      setResult(r);
      setError("");
    } catch (e) {
      setResult(null);
      setError(e.message || "Could not clean the CSV.");
    }
  };

  const loadSample = (sample, name) => {
    setCsvText(sample);
    setFileName(name);
    runClean(sample);
  };

  const onFile = (file) => {
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      setCsvText(text);
      runClean(text);
    };
    reader.onerror = () => setError("Could not read that file. Try pasting the CSV text instead.");
    reader.readAsText(file);
  };

  return (
    <div>
      <p className="notice info">
        Paste CSV text or open a CSV file, and get a cleaned CSV plus a plain-English report: how many empty rows,
        duplicate rows and empty columns were removed, how many cells were trimmed, and a column-by-column count of
        blanks, unique values and — for number columns — minimum, maximum and average. Everything runs in your
        browser: your data is never uploaded or stored. The tool never invents values for blank cells and never
        changes date formats or numbers — it only trims spaces and removes empty rows, duplicate rows and empty
        columns. Check the cleaned file before you use it for anything important.
      </p>

      <label htmlFor="csv-text">CSV text — paste it here, or open a file below</label>
      <textarea id="csv-text" className="input" rows={10} value={csvText} onChange={(e) => setCsvText(e.target.value)} placeholder={"Name,Email,Amount\nAyesha Khan,ayesha@example.com,5000"} />
      <div className="toolbar">
        <button type="button" className="btn" onClick={() => runClean(csvText)}>Clean this CSV</button>
        <button type="button" className="btn secondary" onClick={() => fileRef.current?.click()}>Open a CSV file…</button>
        <input ref={fileRef} type="file" accept=".csv,text/csv" style={{ display: "none" }} onChange={(e) => onFile(e.target.files?.[0])} />
        <button type="button" className="btn secondary" onClick={() => loadSample(SAMPLE_MESSY_CSV, "messy sample")}>Try a messy example</button>
        <button type="button" className="btn secondary" onClick={() => loadSample(SAMPLE_CLEAN_CSV, "clean sample")}>Try a clean example</button>
      </div>
      {fileName && <p>File: {fileName}</p>}
      {error && <p className="notice" role="alert">{error}</p>}

      {result && (
        <div className="output">
          <h2>{result.cleanedRows} rows, {result.cleanedColumns} columns</h2>
          <p>{result.summary}</p>
          <div className="kv">
            <div className="stat"><b>{result.originalRows}</b>Rows in</div>
            <div className="stat"><b>{result.removedEmptyRows}</b>Empty rows removed</div>
            <div className="stat"><b>{result.removedDuplicateRows}</b>Duplicate rows removed</div>
            <div className="stat"><b>{result.removedEmptyColumns.length}</b>Empty columns removed</div>
            <div className="stat"><b>{result.trimmedCells}</b>Cells trimmed</div>
            <div className="stat"><b>{result.blankCells}</b>Blank cells left</div>
          </div>
          <h3>Columns</h3>
          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 8 }}>
            <caption className="sr-only">Column statistics</caption>
            <thead>
              <tr><th scope="col" style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid var(--border)" }}>Column</th><th scope="col" style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid var(--border)" }}>Blank</th><th scope="col" style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid var(--border)" }}>Unique</th><th scope="col" style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid var(--border)" }}>Numbers</th></tr>
            </thead>
            <tbody>
              {result.columnStats.map((c) => (
                <tr key={c.header}>
                  <td style={{ padding: "8px", verticalAlign: "top" }}><b>{c.header}</b>{c.sample.length ? <><br />Example: {c.sample.join(", ")}</> : null}</td>
                  <td style={{ padding: "8px", verticalAlign: "top" }}>{c.blank} of {c.total}</td>
                  <td style={{ padding: "8px", verticalAlign: "top" }}>{c.unique}</td>
                  <td style={{ padding: "8px", verticalAlign: "top" }}>{c.numeric ? `${c.numeric} values — min ${c.min}, max ${c.max}, average ${c.average}` : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {result.removedEmptyColumns.length > 0 && <p>Removed empty columns: {result.removedEmptyColumns.join(", ")}.</p>}
          <h3>Cleaned CSV</h3>
          <textarea className="input" rows={8} readOnly value={result.cleanedCsv} aria-label="Cleaned CSV" />
          {msg && <p className="success" role="status">{msg}</p>}
          <Actions
            hasResult={!!result}
            onCopyAll={() => copy(result.cleanedCsv)}
            onDownload={() => downloadText("cleaned.csv", result.cleanedCsv, "text/csv")}
            onReset={() => { setResult(null); setCsvText(""); setFileName(""); setError(""); }}
          />
        </div>
      )}
      <p>Large files are read in your browser, so a very large CSV may be slow. If your file contains other people&apos;s personal data, do not share the cleaned file with anyone who should not have it — this tool only cleans it on your own device.</p>
    </div>
  );
}
