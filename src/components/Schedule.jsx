import { useState } from "react";
import { Link } from "../router.jsx";
import Sheet, { pad } from "./Sheet.jsx";
import { projects } from "../data.js";

// The work as a drawing schedule: one row per project, and a view of whichever
// row you point at or tab to. Every project name links to its case study.
export default function Schedule() {
  const [view, setView] = useState(1);
  const p = projects[view];
  const shot = p.images[0];

  return (
    <Sheet id="work" note={`${projects.length} projects since 2024. Two are under NDA, so their screens can't be shown yet.`}>
      <div className="sched">
        <table className="sched__table">
          <caption className="sr-only">Projects</caption>
          <thead>
            <tr>
              <th scope="col">No.</th>
              <th scope="col">Project</th>
              <th scope="col">Client</th>
              <th scope="col">My part</th>
              <th scope="col">Year</th>
              <th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((x, i) => (
              <tr key={x.slug} className={i === view ? "is-viewed" : ""} onPointerEnter={() => setView(i)} onFocus={() => setView(i)}>
                <td className="sched__no">{pad(i + 1)}</td>
                <th scope="row"><Link to={`/projects/${x.slug}`}>{x.title}</Link></th>
                <td data-label="Client">{x.client}</td>
                <td data-label="My part">{x.role}</td>
                <td data-label="Year" className="num">{x.year}</td>
                <td data-label="Result" className={x.result ? "sched__result" : "muted"}>{x.result || (x.nda ? "Under NDA" : <><span aria-hidden="true">—</span><span className="sr-only">No figure</span></>)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <figure className="sched__view" aria-hidden="true">
          {shot
            ? <img key={shot.src} src={shot.src} width={shot.w} height={shot.h} alt="" loading="lazy" />
            : <div key={p.slug} className="sched__nda"><p>Under NDA.</p><p>{p.summary}</p></div>}
          <figcaption key={view} className="sched__cap"><b>View {pad(view + 1)}.</b> {p.title}</figcaption>
        </figure>
      </div>
    </Sheet>
  );
}
