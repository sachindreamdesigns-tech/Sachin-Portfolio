import Sheet from "./Sheet.jsx";
import { experience, education, certifications } from "../data.js";

// Experience as a revision table: the newest revision on top, the first one (Rev A) at the bottom.
const rev = (i) => String.fromCharCode(64 + experience.length - i);

export default function Revisions() {
  return (
    <Sheet id="experience" note="Read it like a revision table. Each revision changed what I could build: circuits, then interfaces, now the code behind them.">
      <ol className="revs">
        {experience.map((x, i) => (
          <li key={x.company} className="rev">
            <p className="rev__letter" aria-label={`Revision ${rev(i)}`}>{rev(i)}</p>
            <p className="rev__date">{x.period}</p>
            <div className="rev__body">
              <h3 className="rev__co">{x.company}<span>{x.role}</span></h3>
              <ul className="rev__points">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
              {x.projects.length > 0 && <p className="rev__projects"><b>Projects:</b> {x.projects.join(", ")}</p>}
            </div>
          </li>
        ))}
      </ol>
      <div className="rev__extra">
        <p><b>Also studied:</b> {education.map((e) => `${e.title}, ${e.school} (${e.period})`).join("; ")}</p>
        <p><b>Certified in:</b> {certifications.join(", ")}</p>
      </div>
    </Sheet>
  );
}
