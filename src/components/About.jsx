import { useRef } from "react";
import Section from "./Section.jsx";
import { gsap, MOTION, SplitText, useGSAP } from "../anim.js";
import { Arrow, Label, Roll, useMagnet } from "./ui.jsx";
import { profile, about, facts, skills, process } from "../data.js";

export default function About() {
  const root = useRef(null);
  const pill = useRef(null);
  useMagnet(pill);
  useGSAP(() => {
    const nums = gsap.utils.toArray(".cell__num", root.current).map((n) => SplitText.create(n, { type: "chars", mask: "chars" }));
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      // The figures roll up out of their cells, one cell after another.
      nums.forEach((sp, i) => gsap.from(sp.chars, {
        yPercent: 110, duration: 1.2, stagger: 0.06, delay: i * 0.08,
        scrollTrigger: { trigger: ".cells--facts", start: "top 80%", once: true },
      }));
      gsap.from(".how li", { y: 50, autoAlpha: 0, duration: 1, stagger: 0.12, scrollTrigger: { trigger: ".how", start: "top 85%", once: true } });
      gsap.from(".skills div", { x: -30, autoAlpha: 0, duration: 0.9, stagger: 0.08, scrollTrigger: { trigger: ".skills", start: "top 85%", once: true } });
      gsap.from(".about__text > *", { y: 30, autoAlpha: 0, duration: 1, stagger: 0.1, scrollTrigger: { trigger: ".about__text", start: "top 80%", once: true } });
    });
    return () => { mm.revert(); nums.forEach((sp) => sp.revert()); };
  }, { scope: root });

  return (
    <Section id="about" ref={root} title="More about me" className="about">
      <div className="about__grid">
        <Label>About</Label>
        <div className="about__text">
          <p className="about__intro">{about.intro}</p>
          {about.paragraphs.map((t) => <p key={t}>{t}</p>)}
          <a href={profile.resume} download="Sachin_M_Resume.pdf" className="pill" ref={pill}><Roll text="Download resume" /><Arrow /></a>
        </div>
      </div>

      <dl className="cells cells--facts">
        {facts.map((f) => (
          <div key={f.label} className="cell">
            <dt className="cell__meta">{f.label}</dt>
            <dd className="cell__num">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="about__how">
        <Label as="h3">How I work</Label>
        <ol className="how">
          {process.map((s, i) => (
            <li key={s.title}>
              <span className="how__n">0{i + 1}</span>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="about__skills">
        <Label as="h3">What I work with</Label>
        <dl className="skills">
          {skills.map((g) => (
            <div key={g.group}><dt>{g.group}</dt><dd>{g.items.join(", ")}</dd></div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
