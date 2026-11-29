import React, { useEffect, useRef } from "react";
import { Link } from "../router.jsx";
import ProjectImage from "../components/ProjectImage.jsx";
import { Reveal, reduced } from "../components/motion.jsx";
import { usePageTitle } from "./Home.jsx";
import { projects } from "../data.js";

// The cover image drifts slightly as you scroll.
function Parallax({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        el.style.setProperty("--py", `${p * -40}px`);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); };
  }, []);
  return <div ref={ref} className="shot">{children}</div>;
}

export default function ProjectDetail({ slug }) {
  const idx = projects.findIndex((p) => p.slug === slug);
  const p = projects[idx];
  usePageTitle(p ? p.title : "Not found");

  if (!p) {
    return (
      <section className="wrap case">
        <h1 className="case__title">That project doesn't exist.</h1>
        <Link to="/#work" className="btn">Back to work <i aria-hidden="true">→</i></Link>
      </section>
    );
  }
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <article className="wrap case">
        <Link to="/#work" className="back" data-cursor="Back">← Work</Link>
        <p className="label case__eyebrow">{p.industry} · {p.year}</p>
        <h1 className="case__title">{p.title}</h1>
        <p className="case__lead">{p.summary}</p>

        <dl className="facts">
          <div><dt>Client</dt><dd>{p.client}</dd></div>
          <div><dt>Role</dt><dd>{p.service}</dd></div>
          <div><dt>Year</dt><dd>{p.year}</dd></div>
          {p.metric && <div><dt>Impact</dt><dd>{p.metric.value} {p.metric.label}</dd></div>}
        </dl>

        {p.images[0] && <Parallax><ProjectImage src={p.images[0]} alt={p.title} size={2048} className="shot__img" /></Parallax>}
        {p.note && <p className="case__note">{p.note}</p>}

        {p.sections.map((s) => (
          <Reveal key={s.heading} className="block">
            <h2 className="label">{s.heading}</h2>
            <p>{s.body}</p>
          </Reveal>
        ))}

        {p.images.slice(1).map((img, i) => (
          <Parallax key={img}><ProjectImage src={img} alt={`${p.title} screen ${i + 2}`} size={2048} className="shot__img" /></Parallax>
        ))}
      </article>

      <Link to={`/projects/${next.slug}`} className="next" data-cursor="Next">
        <span className="label">Next project</span>
        <span className="next__t">{next.title} <i aria-hidden="true">→</i></span>
      </Link>
    </>
  );
}
