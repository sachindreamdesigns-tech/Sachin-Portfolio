import { Link } from "../router.jsx";
import { usePageTitle } from "./Home.jsx";
import { pad } from "../components/Sheet.jsx";
import { projects } from "../data.js";

// A case study laid out as one drawing sheet: title block, views, numbered notes.
export default function ProjectDetail({ slug }) {
  const idx = projects.findIndex((p) => p.slug === slug);
  const p = projects[idx];
  usePageTitle(p ? p.title : "Project not found");

  if (!p) {
    return (
      <section className="wrap case">
        <h1 className="case__title">There's no project at this address.</h1>
        <p className="case__lead">It may have been renamed. All the work is listed on the home page.</p>
        <Link to="/#work" className="btn btn--primary">See all projects</Link>
      </section>
    );
  }
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="wrap case">
      <Link to="/#work" className="case__back">Back to all work</Link>
      <header className="case__head">
        <p className="sheet__no">Sheet 02.{pad(idx + 1)}</p>
        <h1 className="case__title">{p.title}</h1>
        <p className="case__lead">{p.summary}</p>
        <dl className="case__fields">
          <div><dt>Client</dt><dd>{p.client}</dd></div>
          <div><dt>My part</dt><dd>{p.role}</dd></div>
          <div><dt>Sector</dt><dd>{p.sector}</dd></div>
          <div><dt>Year</dt><dd>{p.year}</dd></div>
          {p.result && <div><dt>Result</dt><dd>{p.result}</dd></div>}
        </dl>
      </header>

      {p.note && <p className="case__note">{p.note}</p>}

      {p.images[0] && (
        <figure className="case__view">
          <img src={p.images[0].src} width={p.images[0].w} height={p.images[0].h} alt={p.images[0].alt} fetchPriority="high" />
          <figcaption><b>View 1.</b> {p.images[0].alt}</figcaption>
        </figure>
      )}

      <ol className="case__notes">
        {p.sections.map((s) => (
          <li key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>

      {p.images.slice(1).map((im, i) => (
        <figure key={im.src} className="case__view">
          <img src={im.src} width={im.w} height={im.h} alt={im.alt} loading="lazy" />
          <figcaption><b>View {i + 2}.</b> {im.alt}</figcaption>
        </figure>
      ))}

      <nav className="case__next" aria-label="Next project">
        <p>Next sheet</p>
        <Link to={`/projects/${next.slug}`}>{next.title}</Link>
      </nav>
    </article>
  );
}
