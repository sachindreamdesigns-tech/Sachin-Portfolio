import { useRef, useState } from "react";
import { usePageTitle } from "../pages/Home.jsx";
import { useIndicator } from "./useIndicator.js";
import AuditTrailDemo from "../lab/AuditTrailDemo.jsx";
import UxLab from "../lab/UxLab.jsx";
import TokenPlayground from "../lab/TokenPlayground.jsx";
import GitHubRepos from "../lab/GitHubRepos.jsx";
import Xray from "./Xray.jsx";

const TABS = [
  { id: "xray", label: "Design to code", blurb: "A screen from the design file, with the React that ships it underneath. Move the lens to see one through the other.", Demo: Xray },
  { id: "audit", label: "Audit trail", blurb: "In pharma software you can't overwrite a number. Change the value: it needs a reason, gets a name and a timestamp, and the original stays on record.", Demo: AuditTrailDemo },
  { id: "forms", label: "Form feedback", blurb: "Switch each practice off and watch the same sign-up form get harder to use. These are the checks I run on every form I design.", Demo: UxLab },
  { id: "tokens", label: "Design tokens", blurb: "Change a token and the component follows, with the CSS ready to copy. It's how a design system and its code stay in step.", Demo: TokenPlayground },
  { id: "github", label: "GitHub", blurb: "My latest public repositories, loaded from the GitHub API when you open this tab.", Demo: GitHubRepos },
];

export default function Lab() {
  usePageTitle("Lab");
  // /lab#audit opens that demo directly.
  const [i, setI] = useState(() => Math.max(0, TABS.findIndex((t) => t.id === window.location.hash.slice(1))));
  const tabs = useRef([]);
  const list = useRef(null);
  useIndicator(list, '[aria-selected="true"]', i);
  const { id, blurb, Demo } = TABS[i];

  // Arrow keys move between tabs, as in any native tab list.
  const onKey = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1, Home: -i, End: TABS.length - 1 - i }[e.key];
    if (d === undefined) return;
    e.preventDefault();
    const next = (i + d + TABS.length) % TABS.length;
    setI(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="page-head wrap lab" aria-labelledby="lab-page-title">
      <h1 id="lab-page-title" className="h1" data-appear>From the lab</h1>
      <p className="lead narrow" data-appear>Small working pieces from my day-to-day. Use them; they're real code.</p>
      <div ref={list} className="tabs ind" role="tablist" aria-label="Demos" onKeyDown={onKey}>
        {TABS.map((t, k) => (
          <button
            key={t.id} ref={(el) => (tabs.current[k] = el)} type="button" role="tab" id={`tab-${t.id}`}
            aria-selected={i === k} aria-controls={`panel-${t.id}`} tabIndex={i === k ? 0 : -1} onClick={() => setI(k)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="lab-pane" role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} key={id}>
        <p className="lab-pane__blurb">{blurb}</p>
        <Demo />
      </div>
    </section>
  );
}
