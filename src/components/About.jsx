import Section from "./Section.jsx";
import { Arrow, Label, Roll } from "./ui.jsx";
import { profile, about, facts, skills, process } from "../data.js";

export default function About() {
  return (
    <Section id="about" title="More about me" className="about">
      <div className="about__grid">
        <Label>About</Label>
        <div className="about__text">
          <p className="about__intro">{about.intro}</p>
          {about.paragraphs.map((t) => <p key={t}>{t}</p>)}
          <a href={profile.resume} download="Sachin_M_Resume.pdf" className="pill"><Roll text="Download resume" /><Arrow /></a>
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
