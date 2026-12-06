import { Link } from "../router.jsx";
import Section from "./Section.jsx";
import { projects } from "../data.js";

// "+35% task completion" -> the figure and what it measures, so the figure can be set large.
function splitResult(result) {
  const m = result?.match(/^([+-]?\d+%)\s+(.+)$/);
  return m ? { value: m[1], label: m[2] } : null;
}

// Each screenshot carries a view-transition name, so it grows into the case study's hero image.
const shotName = (slug) => ({ viewTransitionName: `shot-${slug}` });

function Feature({ p, i }) {
  const shot = p.images[0];
  const r = splitResult(p.result);
  const to = `/projects/${p.slug}`;
  return (
    <li className={`feat ${i % 2 ? "feat--flip" : ""}`}>
      <Link to={to} className="feat__shot" tabIndex={-1} aria-hidden="true">
        <img src={shot.src} width={shot.w} height={shot.h} alt="" loading="lazy" style={shotName(p.slug)} />
      </Link>
      <div className="feat__text">
        <p className="feat__meta">{p.sector}, {p.year}</p>
        <h3 className="feat__title"><Link to={to}>{p.title}</Link></h3>
        {r && <p className="feat__result"><b className="num">{r.value}</b> {r.label}</p>}
        <p className="feat__sum">{p.summary}</p>
        <dl className="feat__facts">
          <div><dt>Client</dt><dd>{p.client}</dd></div>
          <div><dt>My part</dt><dd>{p.role}</dd></div>
        </dl>
      </div>
    </li>
  );
}

function Card({ p }) {
  const shot = p.images[0];
  return (
    <li className="card">
      {shot
        ? <img className="card__shot" src={shot.src} width={shot.w} height={shot.h} alt="" loading="lazy" style={shotName(p.slug)} />
        : <div className="card__shot card__nda"><span>Under NDA</span></div>}
      <p className="card__meta">{p.sector}, {p.year}</p>
      <h4 className="card__title"><Link to={`/projects/${p.slug}`}>{p.title}</Link></h4>
      <p className="card__sum">{p.summary}</p>
    </li>
  );
}

export default function Work() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <Section id="work" note={`${projects.length} projects since 2024. Two are internal pharma tools under NDA, so they're described rather than shown.`}>
      <ol className="feats">
        {featured.map((p, i) => <Feature key={p.slug} p={p} i={i} />)}
      </ol>
      <h3 className="more__title">More work</h3>
      <ul className="more">
        {rest.map((p) => <Card key={p.slug} p={p} />)}
      </ul>
    </Section>
  );
}
