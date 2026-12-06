import { useRef, useState } from "react";

// The same sign-up form with six everyday practices you can switch off one at a time.
const FACTORS = [
  { key: "contrast", weight: 18, label: "Text contrast", good: "Text reads clearly against the background.", bad: "Grey on grey. Easy to miss, hard to read." },
  { key: "labels", weight: 16, label: "Visible labels", good: "Each field keeps its label above it.", bad: "The label is a placeholder and vanishes as you type." },
  { key: "timing", weight: 18, label: "Validation timing", good: "An error appears when you leave the field.", bad: "An error appears on the first keystroke, before you've finished." },
  { key: "loading", weight: 16, label: "Progress", good: "The button says what it's doing while it saves.", bad: "You click, and nothing visibly happens." },
  { key: "target", weight: 16, label: "Target size", good: "44 px controls, comfortable to tap.", bad: "Cramped controls that are easy to miss." },
  { key: "focus", weight: 16, label: "Keyboard focus", good: "You can always see which control has focus.", bad: "The focus outline is removed." },
];

const verdict = (score) =>
  score >= 85 ? "Low friction. People finish without thinking about the form."
  : score >= 60 ? "It works, but people will notice the friction."
  : score >= 35 ? "Some people will hesitate, mis-tap or give up here."
  : "This is enough to make people leave.";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function SignupDemo({ on }) {
  const [email, setEmail] = useState("sachin@");
  const [left, setLeft] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | saving | done
  const timer = useRef(0);

  const valid = EMAIL.test(email);
  const showError = !valid && (on.timing ? left : email.length > 0);

  const submit = (e) => {
    e.preventDefault();
    setLeft(true);
    if (!valid) return;
    setStatus("saving");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("done"), 1200);
  };

  const off = FACTORS.filter((f) => !on[f.key]).map((f) => `demo--no-${f.key}`).join(" ");
  return (
    <form className={`demo ${off}`} onSubmit={submit} noValidate>
      {on.labels && <label htmlFor="demo-name">Full name</label>}
      <input id="demo-name" defaultValue="" placeholder={on.labels ? "" : "Full name"} aria-label={on.labels ? undefined : "Full name"} />
      {on.labels && <label htmlFor="demo-email">Email</label>}
      <input
        id="demo-email" value={email} placeholder={on.labels ? "" : "Email"} aria-label={on.labels ? undefined : "Email"}
        aria-invalid={showError} aria-describedby="demo-email-msg"
        onChange={(e) => { setEmail(e.target.value); setLeft(false); setStatus("idle"); }}
        onBlur={() => setLeft(true)}
      />
      <p id="demo-email-msg" className={`demo__msg ${showError ? "is-error" : ""}`}>
        {showError ? "Enter an email address like name@company.com." : ""}
      </p>
      <button type="submit" disabled={status === "saving"}>
        {status === "done" ? "Account created" : status === "saving" && on.loading ? "Creating account…" : "Create account"}
      </button>
      {status === "saving" && !on.loading && <p className="demo__msg">(Nothing visible is happening. Would you click again?)</p>}
    </form>
  );
}

export default function UxLab() {
  const [on, setOn] = useState(() => Object.fromEntries(FACTORS.map((f) => [f.key, true])));
  const score = FACTORS.reduce((s, f) => s + (on[f.key] ? f.weight : 0), 0);
  const setAll = (v) => setOn(Object.fromEntries(FACTORS.map((f) => [f.key, v])));

  return (
    <div className="ux">
      <div className="ux__controls">
        <p className="ux__score" aria-live="polite"><b className="num">{score}</b> / 100. {verdict(score)}</p>
        <div className="ux__presets">
          <button type="button" className="btn btn--small" onClick={() => setAll(true)}>Turn all on</button>
          <button type="button" className="btn btn--small" onClick={() => setAll(false)}>Turn all off</button>
        </div>
        <ul className="ux__factors">
          {FACTORS.map((f) => (
            <li key={f.key}>
              <label className="switch">
                <input type="checkbox" role="switch" checked={on[f.key]} onChange={() => setOn((s) => ({ ...s, [f.key]: !s[f.key] }))} />
                <span className="switch__label">{f.label} <span className="muted">+{f.weight}</span></span>
              </label>
              <p className="ux__desc">{on[f.key] ? f.good : f.bad}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="ux__preview">
        <p className="ux__hint">Try it: type an email, leave the field, then create the account.</p>
        <SignupDemo on={on} />
      </div>
    </div>
  );
}
