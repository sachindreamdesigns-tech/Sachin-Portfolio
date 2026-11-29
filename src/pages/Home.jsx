import React, { useEffect, useRef, useState } from "react";
import { Link } from "../router.jsx";
import ProjectImage from "../components/ProjectImage.jsx";
import ContactForm from "../components/ContactForm.jsx";
import { Reveal, CountUp, Magnetic, ScrollText, HeroTitle, reduced, finePointer } from "../components/motion.jsx";
import { profile, hero, stats, about, skills, projects, experience, education, certifications } from "../data.js";

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — Sachin M` : "Sachin M — Product Designer & Developer";
  }, [title]);
}

/* ---------- Hero ---------- */
function Hero() {
  const ref = useRef(null);
  // A soft light follows the cursor.
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !finePointer()) return;
    let raf, x = 50, y = 40, tx = 50, ty = 40;
    const loop = () => {
      x += (tx - x) * 0.06; y += (ty - y) * 0.06;
      el.style.setProperty("--mx", `${x}%`); el.style.setProperty("--my", `${y}%`);
      raf = requestAnimationFrame(loop);
    };
    loop();
    const move = (e) => { const r = el.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width) * 100; ty = ((e.clientY - r.top) / r.height) * 100; };
    window.addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); };
  }, []);

  return (
    <section className="hero" ref={ref}>
      <div className="hero__glow" aria-hidden="true" />
      <div className="wrap hero__inner">
        <p className="label hero__eyebrow">{profile.title} · {profile.location.split(",")[0]}</p>
        <HeroTitle lines={["I design products", "and ship them", "in React."]} />
        <div className="hero__foot">
          <p className="hero__sub">{hero.sub}</p>
          <Magnetic><Link to="/#work" className="btn btn--round" data-cursor="Go">See work <i aria-hidden="true">↓</i></Link></Magnetic>
        </div>
      </div>
    </section>
  );
}

/* ---------- Work: a list whose hover shows a floating preview ---------- */
function Work() {
  const [hover, setHover] = useState(-1);
  const pv = useRef(null);
  const pos = useRef({ x: 0, y: 0, cx: 0, cy: 0 });
  const fine = typeof window !== "undefined" && finePointer() && !reduced();

  useEffect(() => {
    if (!fine) return;
    let raf;
    const loop = () => {
      const p = pos.current;
      p.cx += (p.x - p.cx) * 0.14; p.cy += (p.y - p.cy) * 0.14;
      if (pv.current) pv.current.style.transform = `translate3d(${p.cx}px, ${p.cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, [fine]);

  const onMove = (e) => { pos.current.x = e.clientX + 36; pos.current.y = e.clientY - 130; };

  return (
    <section id="work" className="section wrap">
      <Reveal className="section__head"><p className="label">Selected work</p><span className="label">{String(projects.length).padStart(2, "0")}</span></Reveal>
      <div className={`list ${hover >= 0 ? "has-hover" : ""}`} onPointerMove={onMove} onPointerLeave={() => setHover(-1)}>
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 50}>
            <Link
              to={`/projects/${p.slug}`}
              className={`row ${hover === i ? "is-on" : ""}`}
              data-cursor="View"
              onPointerEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(-1)}
            >
              <span className="row__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="row__t">{p.title}</span>
              <span className="row__m">{p.industry}</span>
              <span className="row__y">{p.year.split(" ")[0]}</span>
              <span className="row__a" aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        ))}
      </div>
      {fine && (
        <div ref={pv} className={`preview ${hover >= 0 ? "on" : ""}`} aria-hidden="true">
          {projects.map((p, i) => (
            <div key={p.slug} className={`preview__img ${hover === i ? "on" : ""}`}>
              <ProjectImage src={p.images[0]} alt={p.title} size={800} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <section id="about" className="section wrap">
      <Reveal className="section__head"><p className="label">About</p></Reveal>
      <ScrollText className="statement" text={`${about.intro} ${about.paragraphs[0]}`} />
      <div className="stats">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80} className="stat">
            <b><CountUp value={s.value} /></b>
            <span>{s.label}</span>
          </Reveal>
        ))}
      </div>
      <div className="skills">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 80}>
            <p className="label">{g.group}</p>
            <p className="skills__items">{g.items.join(", ")}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Experience: an accordion ---------- */
function Experience() {
  const [open, setOpen] = useState(0);
  return (
    <section id="experience" className="section wrap">
      <Reveal className="section__head"><p className="label">Experience</p></Reveal>
      <div className="xp">
        {experience.map((x, i) => (
          <Reveal key={x.company} delay={i * 70} className={`xp__item ${open === i ? "is-open" : ""}`}>
            <button type="button" className="xp__head" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} data-cursor={open === i ? "Close" : "Open"}>
              <span className="xp__co">{x.company}</span>
              <span className="xp__role">{x.role}</span>
              <span className="xp__when">{x.period}</span>
              <span className="xp__plus" aria-hidden="true" />
            </button>
            <div className="xp__body"><div>
              <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <p className="xp__proj">{x.projects.join("  ·  ")}</p>
            </div></div>
          </Reveal>
        ))}
      </div>
      <Reveal className="meta">
        <div>
          <p className="label">Education</p>
          {education.map((e) => <p key={e.title}>{e.title}<br /><span className="muted">{e.school}, {e.period}</span></p>)}
        </div>
        <div>
          <p className="label">Certifications</p>
          <p>{certifications.map((c) => c.title).join(", ")}</p>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  const socials = [["LinkedIn", profile.linkedin], ["Behance", profile.behance], ["GitHub", profile.github], ["Instagram", profile.instagram]].filter(([, u]) => u);
  return (
    <section id="contact" className="section wrap contact">
      <Reveal className="section__head"><p className="label">Contact</p></Reveal>
      <div className="contact__grid">
        <div>
          <Reveal as="h2" className="contact__title">Let's make something <em>good.</em></Reveal>
          <Reveal delay={100}>
            <Magnetic strength={0.2}><a className="contact__mail" href={`mailto:${profile.email}`} data-cursor="Write">{profile.email}</a></Magnetic>
          </Reveal>
          <Reveal delay={160} className="contact__links">
            {socials.map(([l, u]) => <a key={l} href={u} target="_blank" rel="noreferrer">{l} ↗</a>)}
            <a href={profile.resume} target="_blank" rel="noreferrer">Resume ↗</a>
          </Reveal>
        </div>
        <Reveal delay={120}><ContactForm /></Reveal>
      </div>
      <footer className="foot">
        <span>© {new Date().getFullYear()} Sachin M</span>
        <span>{profile.location}</span>
        <a href="#main" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a>
      </footer>
    </section>
  );
}

export default function Home() {
  usePageTitle("");
  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (h) setTimeout(() => document.getElementById(h)?.scrollIntoView(), 80);
  }, []);
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Experience />
      <Contact />
    </>
  );
}
