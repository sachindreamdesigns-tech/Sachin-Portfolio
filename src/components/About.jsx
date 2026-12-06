import Sheet from "./Sheet.jsx";
import { profile, about, facts, skills } from "../data.js";

export default function About() {
  return (
    <Sheet id="about" className="about">
      <div className="about__grid">
        <figure className="about__view">
          <img src={profile.photo} width="800" height="1067" alt="Sachin M outdoors in Bengaluru, in aviator sunglasses, looking off to the side." loading="lazy" />
          <figcaption><b>View 1.</b> Bengaluru, where I live and work.</figcaption>
        </figure>
        <div className="about__text">
          <p className="about__intro">{about.intro}</p>
          {about.paragraphs.map((t) => <p key={t}>{t}</p>)}
        </div>
      </div>

      <dl className="facts">
        {facts.map((f) => (
          <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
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
    </Sheet>
  );
}
