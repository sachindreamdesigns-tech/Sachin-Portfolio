import React, { useEffect, useRef, useState } from "react";
import { Link } from "../router.jsx";
import ProjectImage from "./ProjectImage.jsx";
import { Reveal, reduced, finePointer } from "./motion.jsx";
import { projects } from "../data.js";

const pad = (n) => String(n).padStart(2, "0");

// A numbered figure card. It tilts toward the cursor and a soft light follows it.
function Card({ p, i, total, wide }) {
  const ref = useRef(null);
  const fine = typeof window !== "undefined" && finePointer() && !reduced();
  const move = (e) => {
    if (!fine) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    const s = ref.current.style;
    s.setProperty("--rx", `${(0.5 - y) * 7}deg`); s.setProperty("--ry", `${(x - 0.5) * 9}deg`);
    s.setProperty("--gx", `${x * 100}%`); s.setProperty("--gy", `${y * 100}%`);
  };
  const leave = () => { const s = ref.current.style; s.setProperty("--rx", "0deg"); s.setProperty("--ry", "0deg"); };
  return (
    <Reveal delay={(i % 2) * 90} className={`card-wrap ${wide ? "card-wrap--wide" : ""}`}>
      <Link to={`/projects/${p.slug}`} ref={ref} className="card" data-cursor="View" onPointerMove={move} onPointerLeave={leave}>
        <div className="card__media">
          {p.images[0]
            ? <ProjectImage src={p.images[0]} alt={p.title} size={1400} />
            : <div className="card__ph"><b>{pad(i + 1)}</b><span>Under NDA</span></div>}
          <span className="card__glow" aria-hidden="true" />
          <span className="card__fig">FIG. {pad(i + 1)} — {p.industry}</span>
          <span className="card__count">{pad(i + 1)} / {pad(total)}</span>
        </div>
        <div className="card__body">
          <h3>{p.title}</h3>
          <p className="card__meta">{p.service} · {p.year}</p>
          <p className="card__sum">{p.summary}</p>
          <span className="card__go">{p.metric ? <b>{p.metric.value} {p.metric.label}</b> : "View case"} <i aria-hidden="true">→</i></span>
        </div>
      </Link>
    </Reveal>
  );
}

// The compact index with a floating image preview.
function Index() {
  const [hover, setHover] = useState(-1);
  const pv = useRef(null);
  const pos = useRef({ x: 0, y: 0, cx: 0, cy: 0 });
  const fine = finePointer() && !reduced();
  useEffect(() => {
    if (!fine) return;
    let raf;
    const loop = () => {
      const q = pos.current;
      q.cx += (q.x - q.cx) * 0.14; q.cy += (q.y - q.cy) * 0.14;
      if (pv.current) pv.current.style.transform = `translate3d(${q.cx}px, ${q.cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, [fine]);
  return (
    <>
      <div className={`list ${hover >= 0 ? "has-hover" : ""}`} onPointerMove={(e) => { pos.current.x = e.clientX + 36; pos.current.y = e.clientY - 130; }} onPointerLeave={() => setHover(-1)}>
        {projects.map((p, i) => (
          <Link key={p.slug} to={`/projects/${p.slug}`} className={`row ${hover === i ? "is-on" : ""}`} data-cursor="View"
            onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(-1)}>
            <span className="row__n">{pad(i + 1)}</span>
            <span className="row__t">{p.title}</span>
            <span className="row__m">{p.industry}</span>
            <span className="row__y">{p.year.split(" ")[0]}</span>
            <span className="row__a" aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
      {fine && (
        <div ref={pv} className={`preview ${hover >= 0 ? "on" : ""}`} aria-hidden="true">
          {projects.map((p, i) => <div key={p.slug} className={`preview__img ${hover === i ? "on" : ""}`}><ProjectImage src={p.images[0]} alt={p.title} size={800} /></div>)}
        </div>
      )}
    </>
  );
}

export default function Work() {
  const [view, setView] = useState("cards");
  const lead = projects.findIndex((p) => p.images.length); // the big card is the first one with screens to show
  return (
    <section id="work" className="section wrap">
      <Reveal className="section__head">
        <p className="label"><span className="sec-n">01</span> Selected work</p>
        <div className="switch" role="tablist" aria-label="Work view" data-view={view}>
          <i aria-hidden="true" />
          <button type="button" role="tab" aria-selected={view === "cards"} onClick={() => setView("cards")}>Cards</button>
          <button type="button" role="tab" aria-selected={view === "index"} onClick={() => setView("index")}>Index</button>
        </div>
      </Reveal>
      {view === "cards"
        ? <div className="cards">{projects.map((p, i) => <Card key={p.slug} p={p} i={i} total={projects.length} wide={i === lead} />)}</div>
        : <Index />}
    </section>
  );
}
