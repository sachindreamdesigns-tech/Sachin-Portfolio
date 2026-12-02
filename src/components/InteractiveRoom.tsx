"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import { TokenPlayground } from "./lab/TokenPlayground";
import { UxLab } from "./lab/UxLab";
import { AuditTrail } from "./lab/AuditTrail";
import { GitHubRepos } from "./lab/GitHubRepos";

const STATIONS: { id: string; label: string; title: string; text: string; node: ReactNode }[] = [
  {
    id: "tokens",
    label: "Design tokens",
    title: "Change a token, the whole component follows.",
    text: "This is how a design system stays in sync with code: one set of values, read by the design and the build, with the CSS ready to copy.",
    node: <TokenPlayground />,
  },
  {
    id: "ux",
    label: "UX made visible",
    title: "Switch off the small decisions and feel the form fall apart.",
    text: "Every switch is a decision I make on real products. The score is a rough weighting; the friction you feel is the real measure.",
    node: <UxLab />,
  },
  {
    id: "audit",
    label: "No silent edits",
    title: "In pharma software you can't just overwrite a number.",
    text: "Change the value: it needs a reason, gets signed and timestamped, and the original is kept. The pattern behind the Investigation AI work.",
    node: <AuditTrail />,
  },
  {
    id: "github",
    label: "Live from GitHub",
    title: "Code, straight from the source.",
    text: "Public repositories, fetched from the GitHub API when you open this station.",
    node: <GitHubRepos />,
  },
];

/** The Lab, as a room you are allowed to touch. One station at a time. */
export function InteractiveRoom() {
  const [i, setI] = useState(0);
  const s = STATIONS[i];

  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : e.key === "Home" ? -i : e.key === "End" ? STATIONS.length - 1 - i : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + STATIONS.length) % STATIONS.length;
    setI(n);
    document.getElementById(`station-tab-${STATIONS[n].id}`)?.focus();
  };

  return (
    <section id="lab" data-plan aria-labelledby="lab-title" className="relative bg-wall py-[clamp(96px,16vh,180px)]">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="lab-title" className="text-heading font-semibold lg:col-span-7">
            Interactive room. Please touch.
          </h2>
          <p className="max-w-[44ch] self-end text-lead text-ink-soft lg:col-span-4 lg:col-start-9">
            Four working pieces, built in React. Proof that the designs on the walls are designed to be built.
          </p>
        </div>

        <div role="tablist" aria-label="Stations" onKeyDown={onKey} className="mt-16 flex gap-x-8 overflow-x-auto border-b-[1.5px] border-ink">
          {STATIONS.map((t, k) => (
            <button
              key={t.id}
              id={`station-tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={i === k}
              aria-controls={`station-${t.id}`}
              tabIndex={i === k ? 0 : -1}
              onClick={() => setI(k)}
              className={`relative min-h-12 shrink-0 whitespace-nowrap py-3 text-[1.0625rem] transition-colors ${
                i === k ? "font-semibold text-ink" : "text-ink-soft hover:text-ink"
              }`}
            >
              <span className="tnum mr-2 text-ink-soft">Station {k + 1}</span>
              {t.label}
              <span
                aria-hidden
                className={`absolute inset-x-0 -bottom-[1.5px] h-[3px] origin-left bg-ink transition-transform duration-300 ease-out ${
                  i === k ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          ))}
        </div>

        <div id={`station-${s.id}`} role="tabpanel" aria-labelledby={`station-tab-${s.id}`} className="pt-10">
          <div className="mb-8 grid gap-4 lg:grid-cols-12">
            <h3 className="text-title font-semibold lg:col-span-6">{s.title}</h3>
            <p className="max-w-[52ch] text-ink-soft lg:col-span-5 lg:col-start-8">{s.text}</p>
          </div>
          {s.node}
        </div>
      </div>
    </section>
  );
}
