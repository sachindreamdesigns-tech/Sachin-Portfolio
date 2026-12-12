import { projects, results } from "../data.js";
import { Link } from "../router.jsx";
import { Count } from "./ui.jsx";

const find = (slug) => projects.find((p) => p.slug === slug);
const CLIENTS = ["investigation-ai", "football-simulation-game", "care", "hotel"].map(find);
const initials = (s) => s.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

function ClientCard({ p }) {
  const who = p.client === "External client" ? `${p.sector} client` : p.client;
  return (
    <li className="qcard" data-appear>
      <p className="qcard__body">{p.summary}</p>
      <Link to={`/projects/${p.slug}`} className="qcard__who">
        <span className="qcard__av" aria-hidden="true">{initials(who)}</span>
        <span><b>{who}</b><small>{p.title}</small></span>
      </Link>
    </li>
  );
}

function StatCard({ r, accent }) {
  return (
    <li className={`qcard qcard--stat ${accent ? "qcard--accent" : ""}`} data-appear>
      <p className="qcard__body">{r.line}</p>
      <p className="qcard__fig"><Count value={r.value} prefix={r.prefix} suffix={r.suffix} className="qcard__num" /><span>{r.label}</span></p>
    </li>
  );
}

// In the template's place for client quotes: the clients themselves and two measured results.
export default function Results() {
  return (
    <section className="block" aria-labelledby="results-title">
      <div className="wrap">
        <header className="head">
          <h2 id="results-title" className="h2" data-appear>Clients and results</h2>
          <p className="lead" data-appear>Some of the teams I've designed for, and what changed once the work shipped.</p>
        </header>
        <ul className="qgrid">
          <ClientCard p={CLIENTS[0]} />
          <ClientCard p={CLIENTS[1]} />
          <StatCard r={results[0]} />
          <StatCard r={results[1]} accent />
          <ClientCard p={CLIENTS[2]} />
          <ClientCard p={CLIENTS[3]} />
        </ul>
      </div>
    </section>
  );
}
