"use client";

import { useRef, useState, type FormEvent } from "react";

type Key = "contrast" | "feedback" | "validation" | "loading" | "target" | "motion";

const FACTORS: { key: Key; weight: number; label: string; good: string; bad: string }[] = [
  { key: "contrast", weight: 18, label: "Text contrast", good: "Ink reads clearly against the background", bad: "Grey-on-grey text, easy to miss" },
  { key: "feedback", weight: 16, label: "Interactive feedback", good: "Fields and buttons show hover and focus states", bad: "Nothing visibly reacts to the cursor" },
  { key: "validation", weight: 18, label: "Inline validation", good: "Errors show the moment you type", bad: "Errors only appear after you submit" },
  { key: "loading", weight: 16, label: "Loading feedback", good: "The button says it is working while it saves", bad: "Click and… nothing. Did it even work?" },
  { key: "target", weight: 16, label: "Tap target size", good: "Comfortable 44px touch targets", bad: "Cramped, easy to mis-tap" },
  { key: "motion", weight: 16, label: "Motion and transitions", good: "Smooth, purposeful transitions", bad: "Instant, jarring state changes" },
];

const verdictFor = (score: number) => {
  if (score >= 85) return { label: "Delightful", note: "Low friction. People finish the task without thinking about the UI." };
  if (score >= 60) return { label: "Usable", note: "It works, but there is friction people will notice and remember." };
  if (score >= 35) return { label: "Frustrating", note: "Some people will hesitate, mis-tap, or abandon the form here." };
  return { label: "People will leave", note: "This combination is enough to make people give up." };
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function SignupDemo({ on }: { on: Record<Key, boolean> }) {
  const [email, setEmail] = useState("sachin@");
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "saving" | "done">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const valid = EMAIL_RE.test(email);
  const showError = !valid && (on.validation ? email.length > 0 : touched);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    setStatus("saving");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("done"), 1100);
  };

  const small = !on.target;
  const input = `w-full border-[1.5px] bg-white text-ink ${small ? "px-2 py-1 text-[0.8125rem]" : "px-3.5 py-3"} ${
    on.feedback ? "focus:border-ink focus:outline-2 focus:outline-offset-1 focus:outline-ink" : "focus:outline-none"
  } ${on.motion ? "transition-[border-color,box-shadow] duration-200" : ""}`;
  const labelCls = `mt-3 text-[0.875rem] font-medium ${on.contrast ? "text-ink" : "text-[#b9bbbf]"}`;

  return (
    <form className="mx-auto grid w-full max-w-[360px] gap-1.5" onSubmit={submit} noValidate>
      <label className={labelCls} htmlFor="demo-name">Full name</label>
      <input id="demo-name" className={`${input} border-ink/25`} defaultValue="Sachin M" />

      <label className={labelCls} htmlFor="demo-email">Email</label>
      <input
        id="demo-email"
        className={`${input} ${showError ? "border-error" : "border-ink/25"}`}
        value={email}
        aria-invalid={showError}
        aria-describedby="demo-email-hint"
        onChange={(e) => {
          setEmail(e.target.value);
          setStatus("idle");
        }}
        onBlur={() => setTouched(true)}
      />
      <p id="demo-email-hint" className="min-h-6 text-[0.875rem]">
        {showError && <span className="text-error">Enter a valid email address.</span>}
        {!showError && valid && on.validation && <span className="text-ok">Looks good.</span>}
      </p>

      <button
        type="submit"
        disabled={status === "saving"}
        className={`mt-3 bg-ink font-semibold text-wall ${small ? "px-3 py-1.5 text-[0.8125rem]" : "min-h-12 px-5 py-3"} ${
          on.feedback ? "hover:bg-[#2a2d31] active:scale-[0.97]" : ""
        } ${on.motion ? "transition-[transform,background-color] duration-150" : ""} disabled:cursor-wait`}
      >
        {status === "saving" && on.loading ? "Creating account…" : status === "done" ? "Account created" : "Create account"}
      </button>
      {status === "saving" && !on.loading && (
        <p className="text-[0.875rem] text-ink-soft">Nothing visible is happening right now. Would you click again?</p>
      )}
    </form>
  );
}

/**
 * Flip a switch and feel the sign-up form get better or fall apart.
 * The specimen form has its own scale on purpose (the "small targets" switch shrinks it),
 * so its sizes are the specimen's, not site tokens.
 */
export function UxLab() {
  const [on, setOn] = useState<Record<Key, boolean>>(() => Object.fromEntries(FACTORS.map((f) => [f.key, true])) as Record<Key, boolean>);
  const score = FACTORS.reduce((s, f) => s + (on[f.key] ? f.weight : 0), 0);
  const verdict = verdictFor(score);
  const setAll = (v: boolean) => setOn(Object.fromEntries(FACTORS.map((f) => [f.key, v])) as Record<Key, boolean>);

  return (
    <div className="station grid lg:grid-cols-[420px_1fr]">
      <div className="grid content-start gap-5 border-b-[1.5px] border-ink p-6 lg:border-b-0 lg:border-r-[1.5px]">
        <div className="flex items-end justify-between gap-4" aria-live="polite">
          <p>
            <span className="tnum block text-room font-semibold">{score}</span>
            <span className="text-meta text-ink-soft">out of 100</span>
          </p>
          <p className="max-w-[22ch] text-right">
            <span className="block font-semibold">{verdict.label}</span>
            <span className="text-meta text-ink-soft">{verdict.note}</span>
          </p>
        </div>
        <div className="flex gap-2">
          <button type="button" className="btn btn--outline" onClick={() => setAll(true)}>All good</button>
          <button type="button" className="btn btn--outline" onClick={() => setAll(false)}>All bad</button>
        </div>
        <ul className="grid">
          {FACTORS.map((f) => (
            <li key={f.key} className="border-t border-ink/15 py-3">
              <button
                type="button"
                role="switch"
                aria-checked={on[f.key]}
                onClick={() => setOn((s) => ({ ...s, [f.key]: !s[f.key] }))}
                className="flex w-full items-start gap-4 text-left"
              >
                <span
                  aria-hidden
                  className={`relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors ${on[f.key] ? "bg-ink" : "bg-ink/20"}`}
                >
                  <span
                    className={`absolute left-[3px] top-[3px] size-[18px] rounded-full bg-label transition-transform duration-200 ease-out ${on[f.key] ? "translate-x-5" : ""}`}
                  />
                </span>
                <span>
                  <span className="flex items-baseline gap-2 font-medium">
                    {f.label} <span className="tnum text-meta text-ink-soft">+{f.weight}</span>
                  </span>
                  <span className="block text-meta text-ink-soft">{on[f.key] ? f.good : f.bad}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid content-start bg-white/60 p-6 lg:p-10">
        <p className="mb-4 text-center text-meta text-ink-soft">Live preview. Type an email, then submit.</p>
        <SignupDemo on={on} />
      </div>
    </div>
  );
}
