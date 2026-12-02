"use client";

import { useState, type FormEvent } from "react";

const REASONS = ["Data entry error", "Instrument recalibrated", "Reviewer correction", "Other"];
const now = () =>
  new Date().toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", second: "2-digit" });

type Entry = { at: string; user: string; from: string; to: string; reason: string };

/** A pharma-style field: no silent edits. Every change needs a reason and is logged. */
export function AuditTrail() {
  const [value, setValue] = useState("22.5");
  const [draft, setDraft] = useState("22.5");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [log, setLog] = useState<Entry[]>([
    { at: "Original entry", user: "Demo Analyst", from: "None", to: "22.5", reason: "Initial recording" },
  ]);

  const save = (e: FormEvent) => {
    e.preventDefault();
    const next = draft.trim();
    if (next === value) return setError("Nothing changed. Edit the value first.");
    if (!/^-?\d+(\.\d+)?$/.test(next)) return setError("Enter a number, for example 23.1.");
    if (!reason) return setError("Choose a reason for the change. No silent edits.");
    setLog([{ at: now(), user: "You (Demo Reviewer)", from: value, to: next, reason }, ...log]);
    setValue(next);
    setReason("");
    setError("");
  };

  return (
    <div className="station grid lg:grid-cols-[1fr_1.2fr]">
      <form className="grid content-start gap-6 border-b-[1.5px] border-ink p-6 lg:border-b-0 lg:border-r-[1.5px] lg:p-8" onSubmit={save} noValidate>
        <label className="grid gap-2">
          <span className="text-meta font-medium">Batch B-1042, granulation temperature (°C)</span>
          <input
            className="field-input tnum"
            value={draft}
            inputMode="decimal"
            onChange={(e) => {
              setDraft(e.target.value);
              setError("");
            }}
          />
        </label>
        <label className="grid gap-2">
          <span className="text-meta font-medium">Reason for change (required)</span>
          <select
            className="field-input"
            value={reason}
            onChange={(e) => {
              setReason(e.target.value);
              setError("");
            }}
          >
            <option value="">Select a reason…</option>
            {REASONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <button className="btn btn--ink justify-self-start" type="submit">
          Save and sign
        </button>
        <p role="alert" className="min-h-6 text-meta font-medium text-[#B42318]">
          {error}
        </p>
      </form>

      <div className="max-h-[440px] overflow-y-auto p-6 lg:p-8">
        <div className="mb-4 flex justify-between gap-3 text-meta">
          <span className="font-medium">Audit trail</span>
          <span className="tnum text-ink-soft">
            Current: <b className="text-ink">{value} °C</b>
          </span>
        </div>
        <ol className="grid gap-2.5">
          {log.map((l, i) => (
            <li key={`${l.at}-${i}`} className={`border-[1.5px] p-4 ${i === 0 ? "border-ink" : "border-ink/20"}`}>
              <p className="tnum">
                <s className="text-ink-soft">{l.from}</s> to <b>{l.to}</b>
              </p>
              <p className="text-meta text-ink-soft">
                {l.user}, {l.at}
              </p>
              <p className="mt-2 inline-block bg-floor px-2 py-0.5 text-meta">{l.reason}</p>
            </li>
          ))}
        </ol>
      </div>

      <ul className="grid gap-2 border-t-[1.5px] border-ink px-6 py-4 text-meta text-ink-soft sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4 lg:px-8">
        <li><b className="text-ink">Attributable:</b> every change has a user</li>
        <li><b className="text-ink">Contemporaneous:</b> timestamped when it happens</li>
        <li><b className="text-ink">Original:</b> the first value is never lost</li>
        <li><b className="text-ink">Accurate:</b> input is validated, reasons required</li>
      </ul>
    </div>
  );
}
