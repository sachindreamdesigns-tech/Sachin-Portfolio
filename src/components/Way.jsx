import React, { useEffect, useRef, useState } from "react";
import { Reveal, dirHover, reduced } from "./motion.jsx";
import { experience, education, certifications } from "../data.js";

const pad = (n) => String(n).padStart(2, "0");

// "The journey": the career from today back to where it started (latest first).
// A line draws down as you scroll; each stop lights up when the line reaches it.
const KINDS = ["The designer who ships code", "The product designer", "The design lead"]; // same order as `experience`: newest first
const school = education.find((e) => e.title.startsWith("B.E.")) || education[0];
const STOPS = [
  ...experience.map((x, i) => ({ period: x.period, co: x.company, role: x.role, points: x.points, tags: x.projects, kind: KINDS[i] || "Stop" })),
  { period: school.period, co: school.school.split(",")[0], role: school.title, points: [school.body], tags: [], kind: "The engineer" },
];

export default function Way() {
  const list = useRef(null);
  const [active, setActive] = useState(0);
  const [fill, setFill] = useState(reduced() ? 1 : 0);

  useEffect(() => {
    const on = () => {
      const el = list.current; if (!el) return;
      const r = el.getBoundingClientRect(), mark = innerHeight * 0.55;
      setFill(Math.min(1, Math.max(0, (mark - r.top) / r.height)));
      const items = [...el.querySelectorAll(".way__step")];
      let a = 0; items.forEach((it, i) => { if (it.getBoundingClientRect().top < mark) a = i; });
      setActive(a);
    };
    on();
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);

  return (
    <section id="experience" className="section wrap way">
      <Reveal className="section__head">
        <p className="label"><span className="sec-n">III</span> The journey</p>
        <span className="label">Latest first</span>
      </Reveal>
      <div className="way__grid">
        <aside className="way__side">
          <p className="way__count"><b key={active}>{pad(active + 1)}</b><span>/ {pad(STOPS.length)}</span></p>
          <h2 className="way__title">Today, code.<br />Before that, <em>interfaces.</em><br />First, circuits.</h2>
          <p className="way__now label" key={`k${active}`}>{STOPS[active].kind} · {STOPS[active].co}</p>
        </aside>
        <ol className="way__list" ref={list} style={{ "--fill": fill }}>
          <span className="way__line" aria-hidden="true"><i /></span>
          {STOPS.map((s, i) => (
            <li key={s.co} className={`way__step ${i <= active ? "is-lit" : ""}`} {...dirHover}>
              <span className="way__node" aria-hidden="true" />
              <div className="way__meta">
                <span className="way__n">{pad(i + 1)}</span>
                <span className="label" data-scramble>{s.period}</span>
              </div>
              <h3 className="way__co">{s.co}</h3>
              <p className="way__role">{s.role}</p>
              <ul className="way__pts">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              {s.tags.length > 0 && <p className="way__tags">{s.tags.map((t) => <span key={t}>{t}</span>)}</p>}
            </li>
          ))}
        </ol>
      </div>
      <Reveal className="meta">
        <div>
          <p className="label">Also studied</p>
          {education.filter((e) => e !== school).map((e) => <p key={e.title}>{e.title}<br /><span className="muted">{e.school}, {e.period}</span></p>)}
        </div>
        <div>
          <p className="label">Certifications</p>
          <p>{certifications.map((c) => c.title).join(", ")}</p>
        </div>
      </Reveal>
    </section>
  );
}
