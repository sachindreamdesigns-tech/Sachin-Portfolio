import React, { useRef, useState } from "react";
import { Link } from "../router.jsx";
import ProjectImage from "./ProjectImage.jsx";
import { Reveal, finePointer } from "./motion.jsx";
import { projects } from "../data.js";

const pad = (n) => String(n).padStart(2, "0");

// The work as a row of tall panels. Hover (or tap) one and it opens wide: the screens,
// the result, and the whole process at a glance. One screen, nothing plays on its own.
export default function Showcase() {
  const [open, setOpen] = useState(0);
  const timer = useRef(0);
  const fine = typeof window !== "undefined" && finePointer();
  // a short pause before opening on hover, so sweeping the cursor across doesn't flicker
  const hover = (i) => { if (!fine) return; clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(i), 110); };
  const leave = () => clearTimeout(timer.current);

  return (
    <section id="work" className="section wrap sc">
      <Reveal className="section__head">
        <p className="label"><span className="sec-n">II</span> The work</p>
        <span className="label">{fine ? "Hover a project to open it" : "Tap a project to open it"}</span>
      </Reveal>
      <Reveal as="h2" className="sc__title">{projects.length} products, <em>and how each one was made.</em></Reveal>

      <Reveal className="sc__row" onMouseLeave={leave}>
        {projects.map((p, i) => {
          const on = i === open;
          return (
            <article key={p.slug} className={`sc__panel ${on ? "is-open" : ""}`} style={{ "--i": i }}
              onMouseEnter={() => hover(i)}>
              <button type="button" className="sc__hit" aria-expanded={on} aria-controls={`sc-${p.slug}`} onClick={() => setOpen(i)} onFocus={() => setOpen(i)}>
                <span className="sr-only">{p.title}</span>
              </button>
              <div className="sc__bg" aria-hidden="true">
                {p.images[0] ? <ProjectImage src={p.images[0]} alt="" size={1600} /> : <div className="sc__art"><b>{pad(i + 1)}</b></div>}
              </div>
              <div className="sc__shade" aria-hidden="true" />

              {/* closed: the spine */}
              <div className="sc__spine" aria-hidden={on}>
                <span className="sc__n">{pad(i + 1)}</span>
                <span className="sc__vt">{p.title}</span>
              </div>

              {/* open: the case */}
              <div className="sc__case" id={`sc-${p.slug}`} aria-hidden={!on}>
                <div className="sc__top">
                  <span className="sc__chip">{pad(i + 1)} / {pad(projects.length)} · {p.industry}</span>
                  {p.nda && <span className="sc__chip sc__chip--nda">Under NDA</span>}
                  {p.metric && <span className="sc__metric"><b>{p.metric.value}</b> {p.metric.label}</span>}
                </div>
                <div className="sc__bottom">
                  <p className="sc__meta">{p.service} · {p.year}{p.client ? ` · ${p.client}` : ""}</p>
                  <h3 className="sc__name">{p.title}</h3>
                  <ol className="sc__steps">
                    {p.sections.slice(0, 4).map((s, k) => (
                      <li key={s.heading} style={{ "--k": k }}>
                        <span className="sc__k">{pad(k + 1)} · {s.heading}</span>
                        <p>{s.body}</p>
                      </li>
                    ))}
                  </ol>
                  <Link to={`/projects/${p.slug}`} className="sc__go" data-cursor="Read" tabIndex={on ? 0 : -1}>
                    <span data-scramble>Read the full case</span> <i aria-hidden="true">→</i>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </Reveal>
    </section>
  );
}
