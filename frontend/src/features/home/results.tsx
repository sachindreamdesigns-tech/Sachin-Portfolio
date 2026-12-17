import { Link } from "@tanstack/react-router";
import { Count } from "@/components/count";
import { H2, Lead } from "@/components/heading";
import { findProject } from "@/content/featured";
import { results } from "@/content/home";
import type { Project, Result } from "@/content/types";
import { cn } from "@/lib/cn";
import { block, wrap } from "@/lib/classes";

const CLIENTS = ["investigation-ai", "football-simulation-game", "care", "hotel"].map(findProject);
const initials = (s: string) =>
  s
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

const card = "flex min-h-[240px] flex-col justify-between gap-8 rounded-card bg-surface p-8";

function ClientCard({ p }: { p: Project }) {
  const who = p.client === "External client" ? `${p.sector} client` : p.client;
  return (
    <li className={card} data-appear>
      <p className="text-[0.95rem]">{p.summary}</p>
      <Link to="/projects/$slug" params={{ slug: p.slug }} className="group flex items-center gap-3">
        <span aria-hidden="true" className="grid size-12 flex-none place-items-center rounded-full bg-accent font-display text-[1.1rem] leading-none font-medium text-white">
          {initials(who)}
        </span>
        <span>
          <b className="block font-semibold group-hover:text-accent">{who}</b>
          <small className="block text-sm text-muted">{p.title}</small>
        </span>
      </Link>
    </li>
  );
}

function StatCard({ r, accent }: { r: Result; accent?: boolean }) {
  return (
    <li className={cn(card, "bg-ink text-white", accent && "bg-accent")} data-appear>
      <p className="text-[0.95rem]">{r.line}</p>
      <p className="grid">
        <Count value={r.value} prefix={r.prefix} suffix={r.suffix} className="font-display text-[length:clamp(3.5rem,6vw,5rem)] leading-none font-medium tracking-[-0.05em]" />
        <span className="text-sm">{r.label}</span>
      </p>
    </li>
  );
}

// In the template's place for client quotes: the clients themselves and two measured results.
export function Results() {
  const [first, second] = results as [Result, Result];
  const [a, b, c, d] = CLIENTS as [Project, Project, Project, Project];
  return (
    <section aria-labelledby="results-title" className={block}>
      <div className={wrap}>
        <header className="mb-12">
          <H2 id="results-title" data-appear>
            Clients and results
          </H2>
          <Lead data-appear>Some of the teams I've designed for, and what changed once the work shipped.</Lead>
        </header>
        <ul className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-4 to-860:grid-cols-1">
          <ClientCard p={a} />
          <ClientCard p={b} />
          <StatCard r={first} />
          <StatCard r={second} accent />
          <ClientCard p={c} />
          <ClientCard p={d} />
        </ul>
      </div>
    </section>
  );
}
