import { Link } from "../router.jsx";
import { projects } from "../data.js";
import { usePageTitle } from "./Home.jsx";
import { FEATURED, Stack } from "../components/Featured.jsx";
import { Tag } from "../components/ui.jsx";

// A smaller card for the "More projects" grid. Projects under NDA get a plain panel instead of a screenshot.
export function MiniCard({ p }) {
  const im = p.images[0];
  return (
    <li data-appear>
      <Link to={`/projects/${p.slug}`} className="mini" data-cursor="view">
        <span className="mini__img">
          {im ? <img src={im.src} width={im.w} height={im.h} alt="" loading="lazy" /> : <span className="mini__nda">Under NDA</span>}
        </span>
        <Tag>{p.sector}</Tag>
        <span className="mini__title">{p.title}</span>
        <span className="mini__body">{p.summary}</span>
      </Link>
    </li>
  );
}

export function MoreProjects({ items, title = "More projects" }) {
  return (
    <section className="block" aria-labelledby="more-title">
      <div className="wrap">
        <h2 id="more-title" className="h2 ruled" data-appear>{title}</h2>
        <ul className="minis">{items.map((p) => <MiniCard key={p.slug} p={p} />)}</ul>
      </div>
    </section>
  );
}

export default function ProjectsPage() {
  usePageTitle("Projects");
  const stacked = FEATURED.slice(0, 4);
  const rest = projects.filter((p) => !stacked.includes(p));
  return (
    <>
      <section className="page-head wrap" aria-labelledby="projects-title">
        <h1 id="projects-title" className="h1" data-appear>Featured projects</h1>
        <p className="lead narrow" data-appear>Products I've designed for fintech, sport, real estate and healthcare teams, from the first interview to the shipped interface.</p>
        <Stack items={stacked} />
      </section>
      <MoreProjects items={rest} />
    </>
  );
}
