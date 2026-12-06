import { useState } from "react";

const REASONS = ["Data entry error", "Instrument recalibrated", "Reviewer correction", "Other"];
const now = () => new Date().toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", second: "2-digit" });

// A pharma-style field: no silent edits. Every change needs a reason and is logged.
export default function AuditTrailDemo() {
  const [value, setValue] = useState("22.5");
  const [draft, setDraft] = useState("22.5");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [log, setLog] = useState([{ id: 0, at: "Original entry", user: "Demo analyst", from: "—", to: "22.5", reason: "Initial recording" }]);

  const save = (e) => {
    e.preventDefault();
    const next = draft.trim();
    if (next === value) return setError("The value hasn't changed, so there's nothing to sign.");
    if (!/^-?\d+(\.\d+)?$/.test(next)) return setError("Enter a number, for example 23.1.");
    if (!reason) return setError("Choose a reason for the change. Changes without a reason aren't saved.");
    setLog([{ id: log.length, at: now(), user: "You (demo reviewer)", from: value, to: next, reason }, ...log]);
    setValue(next);
    setReason("");
    setError("");
  };

  return (
    <div className="audit">
      <form className="audit__form" onSubmit={save} noValidate>
        <label htmlFor="audit-temp">Batch B-1042, granulation temperature (°C)</label>
        <input id="audit-temp" value={draft} onChange={(e) => { setDraft(e.target.value); setError(""); }} inputMode="decimal" aria-describedby="audit-error" />
        <label htmlFor="audit-reason">Reason for change</label>
        <select id="audit-reason" value={reason} onChange={(e) => { setReason(e.target.value); setError(""); }} aria-describedby="audit-error">
          <option value="">Choose a reason</option>
          {REASONS.map((r) => <option key={r}>{r}</option>)}
        </select>
        <button className="btn btn--primary" type="submit">Save and sign</button>
        <p className="audit__error" id="audit-error" role="alert">{error}</p>
      </form>

      <div className="audit__log">
        <p className="audit__current">Current value: <b className="num">{value} °C</b></p>
        <table>
          <caption>Audit trail, newest first</caption>
          <thead><tr><th scope="col">Change</th><th scope="col">By</th><th scope="col">When</th><th scope="col">Reason</th></tr></thead>
          <tbody>
            {log.map((l) => (
              <tr key={l.id}>
                <td className="num"><s>{l.from}</s> to <b>{l.to}</b></td>
                <td>{l.user}</td>
                <td className="num">{l.at}</td>
                <td>{l.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="audit__alcoa">This follows four of the ALCOA+ principles: every change is <b>attributable</b> to a person, recorded <b>contemporaneously</b>, keeps the <b>original</b>, and is checked for <b>accuracy</b>.</p>
      </div>
    </div>
  );
}
