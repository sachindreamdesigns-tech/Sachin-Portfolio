import Section from "./Section.jsx";
import { Split } from "../motion.jsx";
import { experience, education, certifications } from "../data.js";

// Roles are marked like revisions on an engineering drawing: A is where it started.
const rev = (i) => String.fromCharCode(64 + experience.length - i);

export default function Experience() {
  return (
    <Section id="experience" note="Newest first. Each letter is a revision mark, as on an engineering drawing: A is where it started, with circuits.">
      <ol className="exp">
        {experience.map((x, i) => (
          <li key={x.company} className="exp__row" data-reveal>
            <p className="exp__rev" aria-label={`Revision ${rev(i)}`}>{rev(i)}</p>
            <div className="exp__head">
              <h3 className="exp__co"><Split text={x.company} /></h3>
              <p className="exp__role">{x.role}</p>
              <p className="exp__date num">{x.period}</p>
            </div>
            <div className="exp__body">
              <ul className="exp__points">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
              {x.projects.length > 0 && (
                <ul className="exp__projects" aria-label="Projects">
                  {x.projects.map((p) => <li key={p}>{p}</li>)}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
      <div className="exp__extra">
        <p><b>Also studied:</b> {education.map((e) => `${e.title}, ${e.school} (${e.period})`).join("; ")}</p>
        <p><b>Certified in:</b> {certifications.join(", ")}</p>
      </div>
    </Section>
  );
}
