import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/cn";
import { EMAIL } from "@shared/schemas/contact";

// The same sign-up form with six everyday practices you can switch off one at a time.
const FACTORS = [
  { key: "contrast", weight: 18, label: "Text contrast", good: "Text reads clearly against the background.", bad: "Grey on grey. Easy to miss, hard to read." },
  { key: "labels", weight: 16, label: "Visible labels", good: "Each field keeps its label above it.", bad: "The label is a placeholder and vanishes as you type." },
  { key: "timing", weight: 18, label: "Validation timing", good: "An error appears when you leave the field.", bad: "An error appears on the first keystroke, before you've finished." },
  { key: "loading", weight: 16, label: "Progress", good: "The button says what it's doing while it saves.", bad: "You click, and nothing visibly happens." },
  { key: "target", weight: 16, label: "Target size", good: "44 px controls, comfortable to tap.", bad: "Cramped controls that are easy to miss." },
  { key: "focus", weight: 16, label: "Keyboard focus", good: "You can always see which control has focus.", bad: "The focus outline is removed." },
] as const;

type Factor = (typeof FACTORS)[number]["key"];
type On = Record<Factor, boolean>;

const verdict = (score: number) =>
  score >= 85
    ? "Low friction. People finish without thinking about the form."
    : score >= 60
      ? "It works, but people will notice the friction."
      : score >= 35
        ? "Some people will hesitate, mis-tap or give up here."
        : "This is enough to make people leave.";

const allSet = (v: boolean) => Object.fromEntries(FACTORS.map((f) => [f.key, v])) as On;
const label = "text-sm font-semibold [font-stretch:100%]";
const msg = "min-h-[1.5em] text-sm text-muted";

function SignupDemo({ on }: { on: On }) {
  const [email, setEmail] = useState("sachin@");
  const [left, setLeft] = useState(false);
  const [status, setStatus] = useState<"idle" | "saving" | "done">("idle");
  const timer = useRef(0);

  const valid = EMAIL.test(email);
  const showError = !valid && (on.timing ? left : email.length > 0);
  const small = !on.target && "min-h-[26px] py-[2px] text-[0.8rem]";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setLeft(true);
    if (!valid) return;
    setStatus("saving");
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("done"), 1200);
  };

  return (
    <form
      onSubmit={submit}
      noValidate
      className={cn(
        "grid gap-1",
        !on.contrast &&
          "[--border:oklch(0.88_0.01_250)] [--muted:oklch(0.8_0.01_250)] [--on-text:oklch(0.95_0.01_250)] [--text:oklch(0.72_0.02_250)] dark:[--border:oklch(0.4_0.05_257)] dark:[--muted:oklch(0.45_0.04_255)] dark:[--on-text:oklch(0.6_0.04_255)] dark:[--text:oklch(0.5_0.04_255)]",
        !on.focus && "[&_:focus-visible]:outline-none",
      )}
    >
      {on.labels && (
        <label htmlFor="demo-name" className={label}>
          Full name
        </label>
      )}
      <Input variant="box" id="demo-name" defaultValue="" placeholder={on.labels ? "" : "Full name"} aria-label={on.labels ? undefined : "Full name"} className={cn(small)} />
      {on.labels && (
        <label htmlFor="demo-email" className={cn(label, "mt-3")}>
          Email
        </label>
      )}
      <Input
        variant="box"
        id="demo-email"
        value={email}
        placeholder={on.labels ? "" : "Email"}
        aria-label={on.labels ? undefined : "Email"}
        aria-invalid={showError}
        aria-describedby="demo-email-msg"
        className={cn("aria-invalid:border-mark", small)}
        onChange={(e) => {
          setEmail(e.target.value);
          setLeft(false);
          setStatus("idle");
        }}
        onBlur={() => setLeft(true)}
      />
      <p id="demo-email-msg" className={cn(msg, showError && "font-semibold text-mark")}>
        {showError ? "Enter an email address like name@company.com." : ""}
      </p>
      <button
        type="submit"
        disabled={status === "saving"}
        className={cn(
          "mt-3 min-h-11 cursor-pointer rounded-ui border-0 bg-text font-semibold text-on-text [transition:background-color_150ms_var(--ease-out)] hover:bg-[color-mix(in_oklch,var(--text)_86%,var(--bg))]",
          small,
        )}
      >
        {status === "done" ? "Account created" : status === "saving" && on.loading ? "Creating account…" : "Create account"}
      </button>
      {status === "saving" && !on.loading && <p className={msg}>(Nothing visible is happening. Would you click again?)</p>}
    </form>
  );
}

export function UxLab() {
  const [on, setOn] = useState(() => allSet(true));
  const score = FACTORS.reduce((s, f) => s + (on[f.key] ? f.weight : 0), 0);

  return (
    <div className="grid grid-cols-[minmax(0,6fr)_minmax(0,5fr)] items-start gap-12 to-860:grid-cols-1">
      <div>
        <p aria-live="polite" className="text-lg leading-[1.35]">
          <b className="text-2xl [font-stretch:112%]">{score}</b> / 100. {verdict(score)}
        </p>
        <div className="my-4 flex gap-2">
          <Button variant="lab" size="small" type="button" onClick={() => setOn(allSet(true))}>
            Turn all on
          </Button>
          <Button variant="lab" size="small" type="button" onClick={() => setOn(allSet(false))}>
            Turn all off
          </Button>
        </div>
        <ul>
          {FACTORS.map((f) => (
            <li key={f.key} className="border-b border-line py-2">
              <label className="inline-flex min-h-11 cursor-pointer items-center gap-3">
                <Switch checked={on[f.key]} onCheckedChange={() => setOn((s) => ({ ...s, [f.key]: !s[f.key] }))} />
                <span className="font-semibold">
                  {f.label} <span>+{f.weight}</span>
                </span>
              </label>
              <p className="pl-[52px] text-sm text-muted">{on[f.key] ? f.good : f.bad}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="sticky top-[calc(var(--nav-h)+24px)] border border-border p-6 to-860:static">
        <p className="mb-4 text-sm text-muted">Try it: type an email, leave the field, then create the account.</p>
        <SignupDemo on={on} />
      </div>
    </div>
  );
}
