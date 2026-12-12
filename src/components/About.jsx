import Section from "./Section.jsx";
import { profile, about, facts, skills } from "../data.js";

export default function About() {
  return (
    <Section id="about" field="ink" className="about">
      <div className="about__grid">
        <figure className="about__photo">
          <img src={profile.photo} width="800" height="1067" alt="Sachin M outdoors in Bengaluru, in aviator sunglasses, looking off to the side." loading="lazy" />
        </figure>
        <div className="about__text">
          <p className="about__intro">{about.intro}</p>
          {about.paragraphs.map((t) => <p key={t}>{t}</p>)}
        </div>
      </div>

      <dl className="facts" data-reveal>
        {facts.map((f, i) => (
          <div key={f.label} style={{ "--i": i }}><dt>{f.label}</dt><dd className="num">{f.value}</dd></div>
        ))}
      </dl>

      <div className="skills">
        <h3 className="skills__title">What I work with</h3>
        <dl>
          {skills.map((g) => (
            <div key={g.group}><dt>{g.group}</dt><dd>{g.items.join(", ")}</dd></div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
