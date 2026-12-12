import { Link } from "../router.jsx";
import { projects } from "../data.js";
import { usePageTitle } from "./Home.jsx";
import { MoreProjects } from "./ProjectsPage.jsx";
import { Tag } from "../components/ui.jsx";

export default function ProjectDetail({ slug }) {
  const idx = projects.findIndex((p) => p.slug === slug);
  const p = projects[idx];
  usePageTitle(p ? p.title : "Project not found");

  if (!p) {
    return (
      <section className="page-head wrap">
        <h1 className="h1">Not found</h1>
        <p className="lead">There's no project at this address. It may have been renamed.</p>
        <Link to="/projects" className="btn-o">See all projects</Link>
      </section>
    );
  }

  const [hero, ...rest] = p.images;
  const others = [...projects.slice(idx + 1), ...projects.slice(0, idx)].slice(0, 6);
  const meta = [["Year", p.year], ["Industry", p.sector], ["Client", p.client], ["My part", p.role], p.result && ["Result", p.result]].filter(Boolean);

  return (
    <>
      <article className="case wrap">
        <header className="case__head">
          <div data-appear><Tag>{p.sector}</Tag></div>
          <h1 className="h1" data-appear>{p.title}</h1>
          <p className="lead" data-appear>{p.summary}</p>
          <dl className="case__meta" data-appear>
            {meta.map(([k, v]) => <div key={k}><dt>{k} :</dt><dd>{v}</dd></div>)}
          </dl>
        </header>
        {hero
          ? <img className="case__hero" src={hero.src} width={hero.w} height={hero.h} alt={hero.alt} fetchPriority="high" style={{ viewTransitionName: `shot-${p.slug}` }} />
          : <p className="case__nda" data-appear><b>Under NDA.</b> {p.note}</p>}
        {p.sections.map((s, i) => (
          <section key={s.heading} className="case__sec" data-appear>
            <h2>{s.heading} :</h2>
            <p>{s.body}</p>
            {rest[i] && <figure className="case__img"><img src={rest[i].src} width={rest[i].w} height={rest[i].h} alt={rest[i].alt} loading="lazy" /></figure>}
          </section>
        ))}
      </article>
      <MoreProjects items={others} />
    </>
  );
}
