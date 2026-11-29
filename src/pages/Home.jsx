import React, { useEffect, useRef, useState } from "react";
import { Link } from "../router.jsx";
import Story from "../components/Story.jsx";
import Work from "../components/Work.jsx";
import Lab from "../components/Lab.jsx";
import ProjectImage from "../components/ProjectImage.jsx";
import ContactForm from "../components/ContactForm.jsx";
import { Reveal, CountUp, Magnetic, ScrollText, CopyButton, Marquee } from "../components/motion.jsx";
import { profile, stats, about, skills, tools, experience, education, certifications } from "../data.js";

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — Sachin M` : "Sachin M — Product Designer & Developer";
  }, [title]);
}

/* ---------- About ---------- */
function About() {
  return (
    <section id="about" className="section wrap">
      <Reveal className="section__head"><p className="label"><span className="sec-n">03</span> About</p></Reveal>
      <div className="about__top">
        <Reveal className="portrait" data-cursor="Hi">
          <ProjectImage src={profile.photo} alt="Sachin M" size={900} />
          <span className="portrait__cap">FIG. 00 — Sachin M, Bengaluru</span>
        </Reveal>
        <ScrollText className="statement" text={`${about.intro} ${about.paragraphs[0]}`} />
      </div>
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
      <Reveal className="section__head"><p className="label"><span className="sec-n">04</span> Experience</p></Reveal>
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
      <Reveal className="section__head"><p className="label"><span className="sec-n">05</span> Contact</p></Reveal>
      <div className="contact__grid">
        <div>
          <Reveal as="h2" className="contact__title">Let's make something <em>good.</em></Reveal>
          <Reveal delay={100}>
            <Magnetic strength={0.15}><CopyButton text={profile.email}>{profile.email}</CopyButton></Magnetic>
          </Reveal>
          <Reveal delay={160} className="contact__links">
            <a href={`mailto:${profile.email}`}>Write an email ↗</a>
            {socials.map(([l, u]) => <a key={l} href={u} target="_blank" rel="noreferrer">{l} ↗</a>)}
            <a href={profile.resume} target="_blank" rel="noreferrer">Resume ↗</a>
          </Reveal>
        </div>
        <Reveal delay={120}><ContactForm /></Reveal>
      </div>
      <footer className="foot">
        <span>© {new Date().getFullYear()} Sachin M</span>
        <span>{profile.location}</span>
        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a>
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
      <Story />
      <Marquee items={tools} />
      <Work />
      <Lab />
      <About />
      <Experience />
      <Contact />
    </>
  );
}
