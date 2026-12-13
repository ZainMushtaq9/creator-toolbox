import { useState } from "react";
import { useCopy, Actions } from "../shared.jsx";
import { downloadText } from "../../utils/format.js";
import { auditResume, SAMPLE_GOOD_CV, SAMPLE_GOOD_JOB, SAMPLE_BAD_CV, SAMPLE_BAD_JOB } from "./resumeAtsAudit.js";

function buildReport(result) {
  const lines = [
    "Resume ATS Checker — this tool's own check",
    `Score: ${result.score}/${result.maxScore} across 8 checks.`,
    `Words: ${result.words}.`,
    "",
    ...result.checks.map((c) => `${c.name}: ${c.status.toUpperCase()} (${c.points}/${c.max}) — ${c.detail} Fix: ${c.fix}`),
    "",
    result.summary,
    "",
    "Limits: this score is this tool's own check. It is not the score an employer's applicant tracking system gives, and it does not predict hiring. The tool reads pasted text only — it cannot parse a PDF or Word file, and it cannot see tables, graphics or layout in the file.",
  ];
  return lines.join("\n");
}

export default function ResumeAtsChecker() {
  const [cv, setCv] = useState("");
  const [job, setJob] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const { msg, copy } = useCopy();

  const runAudit = (cvText, jobText) => {
    try {
      const r = auditResume(cvText, jobText);
      setResult(r);
      setError("");
    } catch (e) {
      setResult(null);
      setError(e.message || "Could not run the check.");
    }
  };

  const loadSample = (cvText, jobText) => {
    setCv(cvText);
    setJob(jobText);
    runAudit(cvText, jobText);
  };

  return (
    <div>
      <p className="notice info">
        Paste your CV text and the job description, and get a score out of 100 across 8 checks — contact details,
        sections, keyword match, action verbs, measurable results, length, dates and formatting — with a plain fix
        for each issue. Nothing is uploaded and nothing is stored: your CV text never leaves your browser. This
        score is this tool&apos;s own check. It is not the score an employer&apos;s applicant tracking system gives,
        and it does not predict hiring. The tool reads pasted text only — it cannot parse a PDF or Word file, and
        it cannot see tables, graphics or layout in the file.
      </p>

      <label htmlFor="ats-cv">Your CV text — copy the text from your CV document and paste it here</label>
      <textarea id="ats-cv" className="input" rows={12} value={cv} onChange={(e) => setCv(e.target.value)} placeholder="Your name, contact details, experience, education, skills…" />
      <label htmlFor="ats-job">Job description — paste the full job post here (for the keyword match)</label>
      <textarea id="ats-job" className="input" rows={6} value={job} onChange={(e) => setJob(e.target.value)} placeholder="We are hiring a Python Developer…" />
      <div className="toolbar">
        <button type="button" className="btn" onClick={() => runAudit(cv, job)}>Check my CV</button>
        <button type="button" className="btn secondary" onClick={() => loadSample(SAMPLE_GOOD_CV, SAMPLE_GOOD_JOB)}>Try a good example</button>
        <button type="button" className="btn secondary" onClick={() => loadSample(SAMPLE_BAD_CV, SAMPLE_BAD_JOB)}>Try a bad example</button>
      </div>
      {error && <p className="notice" role="alert">{error}</p>}

      {result && (
        <div className="output">
          <h2>Score: {result.score}/{result.maxScore}</h2>
          <p>{result.summary}</p>
          <div className="kv">
            <div className="stat"><b>{result.checks.filter((c) => c.status === "pass").length}</b>Passed</div>
            <div className="stat"><b>{result.checks.filter((c) => c.status === "warn").length}</b>Need attention</div>
            <div className="stat"><b>{result.checks.filter((c) => c.status === "fail").length}</b>Failed</div>
            <div className="stat"><b>{result.words}</b>Words</div>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 16 }}>
            <caption className="sr-only">CV check results</caption>
            <thead>
              <tr><th scope="col" style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid var(--border)" }}>Check</th><th scope="col" style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid var(--border)" }}>Result</th><th scope="col" style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid var(--border)" }}>Detail and fix</th></tr>
            </thead>
            <tbody>
              {result.checks.map((c) => (
                <tr key={c.name}>
                  <td style={{ padding: "8px", verticalAlign: "top" }}>{c.name}</td>
                  <td style={{ padding: "8px", verticalAlign: "top" }}><b>{c.status.toUpperCase()}</b> ({c.points}/{c.max})</td>
                  <td style={{ padding: "8px", verticalAlign: "top" }}>{c.detail}<br /><b>Fix:</b> {c.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3>Keyword match</h3>
          <p>
            The keyword check compares your CV with the top 20 keywords from the job description (words of 4 or more
            letters, common filler words removed). Word forms count as a match — &ldquo;built&rdquo; matches
            &ldquo;build&rdquo;, &ldquo;analysis&rdquo; matches &ldquo;analyse&rdquo;. Add missing keywords only where
            you really have that skill or experience. Do not copy words you cannot back up: a keyword match is not
            a qualification.
          </p>
          {msg && <p className="success" role="status">{msg}</p>}
          <Actions
            hasResult={!!result}
            onCopyAll={() => copy(buildReport(result))}
            onDownload={() => downloadText("resume-ats-check.txt", buildReport(result))}
            onReset={() => { setResult(null); setCv(""); setJob(""); setError(""); }}
          />
        </div>
      )}
    </div>
  );
}
