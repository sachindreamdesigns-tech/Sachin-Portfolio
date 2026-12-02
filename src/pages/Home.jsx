import React, { useEffect, useRef, useState } from "react";
import { Link } from "../router.jsx";
import Story from "../components/Story.jsx";
import Showcase from "../components/Showcase.jsx";
import Way from "../components/Way.jsx";
import Kintsugi from "../components/Kintsugi.jsx";
import Lab from "../components/Lab.jsx";
import ProjectImage from "../components/ProjectImage.jsx";
import ContactForm from "../components/ContactForm.jsx";
import { Reveal, CountUp, Magnetic, ScrollText, CopyButton, Marquee, reduced } from "../components/motion.jsx";
import { profile, stats, about, skills, tools, experience, education, certifications } from "../data.js";

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — Sachin M` : "Sachin M — Product Designer & Developer";
  }, [title]);
}

/* ---------- About ---------- */
// The photo enters on the left, covering the text, and glides to the right.
// The text is revealed behind it as it passes.
function About() {
  const top = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = top.current;
    const measure = () => {
      const t = el.querySelector(".about__text"), p = el.querySelector(".portrait");
      if (t && p) el.style.setProperty("--shift", `${p.offsetLeft - t.offsetLeft}px`);
    };
    measure();
    addEventListener("resize", measure);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => { io.disconnect(); removeEventListener("resize", measure); };
  }, []);
  return (
    <section id="about" className="section wrap">
      <Reveal className="section__head"><p className="label"><span className="sec-n">I</span> The person</p></Reveal>
      <div ref={top} className={`about__top ${inView ? "is-in" : ""}`}>
        <div className="about__text"><ScrollText className="statement" text={`${about.intro} ${about.paragraphs[0]}`} /></div>
        <div className="portrait" data-cursor="Hi">
          <ProjectImage src={profile.photo} alt="Sachin M" size={900} />
          <span className="portrait__cap">FIG. 00 — Sachin M, Bengaluru</span>
        </div>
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

/* ---------- Contact ---------- */
function Contact() {
  const socials = [["LinkedIn", profile.linkedin], ["Behance", profile.behance], ["GitHub", profile.github], ["Instagram", profile.instagram]].filter(([, u]) => u);
  return (
    <section id="contact" className="section wrap contact">
      <Reveal className="section__head"><p className="label"><span className="sec-n">Epilogue</span> Next chapter</p></Reveal>
      <div className="contact__grid">
        <div>
          <Reveal as="h2" className="contact__title">Let's make something <em>good.</em></Reveal>
          <Reveal delay={100}>
            <Magnetic strength={0.15}><CopyButton text={profile.email}>{profile.email}</CopyButton></Magnetic>
          </Reveal>
          <Reveal delay={160} className="contact__links">
            <a href={`mailto:${profile.email}`}><span data-scramble>Write an email</span> ↗</a>
            {socials.map(([l, u]) => <a key={l} href={u} target="_blank" rel="noreferrer"><span data-scramble>{l}</span> ↗</a>)}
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
      <About />
      <Kintsugi id="break-2" kanji="The repair" before="Products crack in real hands." after="I find the cracks. I fill them."
        note="Confusing flows, forms that lose data, screens that fail an audit. That's where the work begins." />
      <Showcase />
      <Marquee items={tools} />
      <Kintsugi id="break-1" before="Every path has a break." after="Mine are filled with gold."
        note="Kintsugi is the craft of mending what broke with gold. Engineer to designer, designer to developer. Each switch felt like a break, and each one made the work better." />
      <Way />
      <Lab />
      <Contact />
    </>
  );
}
