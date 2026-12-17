import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { cn } from "@/lib/cn";

const REASONS = ["Data entry error", "Instrument recalibrated", "Reviewer correction", "Other"];
const now = () => new Date().toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", second: "2-digit" });
const label = "text-sm font-semibold [font-stretch:100%]";
const cell = "border-b border-line py-2 pr-3 pl-0 text-left align-top";

interface Entry {
  id: number;
  at: string;
  user: string;
  from: string;
  to: string;
  reason: string;
}

// A pharma-style field: no silent edits. Every change needs a reason and is logged.
export function AuditTrail() {
  const [value, setValue] = useState("22.5");
  const [draft, setDraft] = useState("22.5");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [log, setLog] = useState<Entry[]>([{ id: 0, at: "Original entry", user: "Demo analyst", from: "—", to: "22.5", reason: "Initial recording" }]);

  const save = (e: FormEvent) => {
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
    <div className="grid grid-cols-[minmax(0,4fr)_minmax(0,7fr)] items-start gap-12 to-860:grid-cols-1">
      <form onSubmit={save} noValidate className="grid gap-1 border border-border p-6">
        <label htmlFor="audit-temp" className={label}>
          Batch B-1042, granulation temperature (°C)
        </label>
        <Input
          variant="box"
          id="audit-temp"
          value={draft}
          inputMode="decimal"
          aria-describedby="audit-error"
          onChange={(e) => {
            setDraft(e.target.value);
            setError("");
          }}
        />
        <label htmlFor="audit-reason" className={`${label} mt-3`}>
          Reason for change
        </label>
        <NativeSelect
          variant="box"
          id="audit-reason"
          value={reason}
          aria-describedby="audit-error"
          onChange={(e) => {
            setReason(e.target.value);
            setError("");
          }}
        >
          <option value="">Choose a reason</option>
          {REASONS.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </NativeSelect>
        <Button variant="labPrimary" type="submit" className="mt-4">
          Save and sign
        </Button>
        <p id="audit-error" role="alert" className="min-h-[1.6em] font-semibold text-mark">
          {error}
        </p>
      </form>

      <div>
        <p className="mb-3 text-lg">
          Current value: <b>{value} °C</b>
        </p>
        <table className="w-full border-collapse text-sm">
          <caption className="pb-2 text-left font-[650]">Audit trail, newest first</caption>
          <thead>
            <tr>
              {["Change", "By", "When", "Reason"].map((h) => (
                <th key={h} scope="col" className={cn(cell, "border-border font-medium text-muted")}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {log.map((l) => (
              <tr key={l.id}>
                <td className={cell}>
                  <s className="text-muted">{l.from}</s> to <b>{l.to}</b>
                </td>
                <td className={cell}>{l.user}</td>
                <td className={cell}>{l.at}</td>
                <td className={cell}>{l.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 max-w-[40rem] text-muted [&_b]:text-text">
          This follows four of the ALCOA+ principles: every change is <b>attributable</b> to a person, recorded <b>contemporaneously</b>, keeps the <b>original</b>, and is checked for{" "}
          <b>accuracy</b>.
        </p>
      </div>
    </div>
  );
}
