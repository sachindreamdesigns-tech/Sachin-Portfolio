import { Link } from "../router.jsx";
import { usePageTitle } from "./Home.jsx";
import { projects } from "../data.js";
import { Split } from "../motion.jsx";

// Shares its view-transition name with the same screenshot on the home page, so it grows into place.
const shotName = (slug) => ({ viewTransitionName: `shot-${slug}` });

function splitResult(result) {
  const m = result?.match(/^([+-]?\d+%)\s+(.+)$/);
  return m ? { value: m[1], label: m[2][0].toUpperCase() + m[2].slice(1) } : null;
}

export default function ProjectDetail({ slug }) {
  const idx = projects.findIndex((p) => p.slug === slug);
  const p = projects[idx];
  usePageTitle(p ? p.title : "Project not found");

  if (!p) {
    return (
      <section className="case__head field-ink">
        <div className="wrap">
          <h1 className="case__title">There's no project at this address.</h1>
          <p className="case__lead">It may have been renamed. All the work is on the home page.</p>
          <Link to="/#work" className="btn btn--cta">See all projects</Link>
        </div>
      </section>
    );
  }

  const next = projects[(idx + 1) % projects.length];
  const [hero, ...rest] = p.images;
  const r = splitResult(p.result);

  return (
    <article className="case">
      <header className={`case__head field-ink ${hero ? "has-shot" : ""}`}>
        <div className="wrap">
          <Link to="/#work" className="case__back">Back to all work</Link>
          <p className="case__meta">{p.sector}, {p.year}</p>
          <h1 className="case__title" data-reveal><Split text={p.title} /></h1>
          <p className="case__lead">{p.summary}</p>
          <dl className="case__facts">
            <div><dt>Client</dt><dd>{p.client}</dd></div>
            <div><dt>My part</dt><dd>{p.role}</dd></div>
            <div><dt>Year</dt><dd className="num">{p.year}</dd></div>
            {r && <div className="case__result" data-reveal><dt>{r.label}</dt><dd className="num">{r.value}</dd></div>}
          </dl>
        </div>
      </header>

      <div className="wrap case__body">
        {hero
          ? (
            <figure className="case__hero">
              <img src={hero.src} width={hero.w} height={hero.h} alt={hero.alt} fetchPriority="high" style={shotName(p.slug)} />
            </figure>
          )
          : <p className="case__nda"><b>Under NDA.</b> {p.note}</p>}

        <div className="case__notes">
          {p.sections.map((s) => (
            <section key={s.heading} className="case__note" data-reveal>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </section>
          ))}
        </div>

        {rest.map((im) => (
          <figure key={im.src} className="case__view">
            <img src={im.src} width={im.w} height={im.h} alt={im.alt} loading="lazy" />
            <figcaption>{im.alt}</figcaption>
          </figure>
        ))}
      </div>

      <nav className="case__next field-ink" aria-label="Next project">
        <Link to={`/projects/${next.slug}`} className="wrap case__next-link">
          <span className="case__next-label">Next project</span>
          <span className="case__next-title">{next.title}</span>
          {next.images[0]
            ? <img src={next.images[0].src} width={next.images[0].w} height={next.images[0].h} alt="" loading="lazy" style={shotName(next.slug)} />
            : <span className="case__next-nda">Under NDA</span>}
        </Link>
      </nav>
    </article>
  );
}
