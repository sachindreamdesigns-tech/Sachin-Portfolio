import React, { useState } from "react";
import { Reveal } from "./motion.jsx";
import TokenPlayground from "../lab/TokenPlayground.jsx";
import UxLab from "../lab/UxLab.jsx";
import AuditTrailDemo from "../lab/AuditTrailDemo.jsx";
import GitHubRepos from "../lab/GitHubRepos.jsx";

const TABS = [
  { id: "tokens", n: "01", label: "Design tokens", title: <>Design token <em>playground.</em></>, blurb: "Change a token and the whole component updates, with the CSS ready to copy. This is how a design system stays in sync with code.", node: <TokenPlayground /> },
  { id: "ux", n: "02", label: "UX made visible", title: <>UX, made <em>visible.</em></>, blurb: "Flip a switch, watch the form react. Every one of these is a real decision I make on real products, and here you can feel the difference.", node: <UxLab /> },
  { id: "audit", n: "03", label: "No silent edits", title: <>No silent <em>edits.</em></>, blurb: "In pharma software you can't just overwrite a number. Change the value: it needs a reason, gets signed and timestamped, and the original is kept.", node: <AuditTrailDemo /> },
  { id: "github", n: "04", label: "Live from GitHub", title: <>Live from <em>GitHub.</em></>, blurb: "Fetched from the GitHub API every time you open this page.", node: <GitHubRepos /> },
];

// The old Lab, one demo at a time so it stays calm.
export default function Lab() {
  const [i, setI] = useState(0);
  const tab = TABS[i];
  // arrow keys move between tabs, as screen-reader users expect
  const onKey = (e) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : e.key === "Home" ? -i : e.key === "End" ? TABS.length - 1 - i : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + TABS.length) % TABS.length;
    setI(n);
    document.getElementById(`tab-${TABS[n].id}`)?.focus();
  };
  return (
    <section id="lab" className="section wrap">
      <Reveal className="section__head"><p className="label"><span className="sec-n">IV</span> The proof · live demos</p><span className="label">Don't take my word for it. Click.</span></Reveal>
      <Reveal className="tabs" role="tablist" aria-label="Live demos" style={{ "--i": i }} onKeyDown={onKey}>
        {TABS.map((t, k) => (
          <button key={t.id} id={`tab-${t.id}`} type="button" role="tab" aria-selected={i === k} aria-controls={`panel-${t.id}`} tabIndex={i === k ? 0 : -1} className={i === k ? "is-on" : ""} onClick={() => setI(k)} data-cursor="Open">
            <small>{t.n}</small>{t.label}
          </button>
        ))}
        <i className="tabs__line" aria-hidden="true" />
      </Reveal>
      <div key={tab.id} id={`panel-${tab.id}`} role="tabpanel" aria-labelledby={`tab-${tab.id}`} className="lab-pane">
        <div className="lab-pane__head">
          <h2>{tab.title}</h2>
          <p>{tab.blurb}</p>
        </div>
        {tab.node}
      </div>
    </section>
  );
}
