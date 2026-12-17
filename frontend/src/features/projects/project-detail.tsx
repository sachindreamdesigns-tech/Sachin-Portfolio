import { Link } from "@tanstack/react-router";
import { H1, Lead } from "@/components/heading";
import { Tag } from "@/components/tag";
import { Button } from "@/components/ui/button";
import { projects } from "@/content/projects";
import { cn } from "@/lib/cn";
import { pageHead, wrap } from "@/lib/classes";
import { usePageTitle } from "@/lib/use-page-title";
import { MoreProjects } from "./more-projects";

export function ProjectDetail({ slug }: { slug: string }) {
  const idx = projects.findIndex((p) => p.slug === slug);
  const p = projects[idx];
  usePageTitle(p ? p.title : "Project not found");

  if (!p) {
    return (
      <section className={cn(pageHead, wrap)}>
        <H1>Not found</H1>
        <Lead>There's no project at this address. It may have been renamed.</Lead>
        <Button asChild>
          <Link to="/projects">See all projects</Link>
        </Button>
      </section>
    );
  }

  const [hero, ...rest] = p.images;
  const others = [...projects.slice(idx + 1), ...projects.slice(0, idx)].slice(0, 6);
  const meta = [
    ["Year", p.year],
    ["Industry", p.sector],
    ["Client", p.client],
    ["My part", p.role],
    ...(p.result ? [["Result", p.result]] : []),
  ];

  return (
    <>
      <article className={wrap}>
        <header className={cn(pageHead, "grid justify-items-start gap-3")}>
          <div data-appear>
            <Tag>{p.sector}</Tag>
          </div>
          <H1 className="max-w-[12ch]" data-appear>
            {p.title}
          </H1>
          <Lead data-appear>{p.summary}</Lead>
          <dl className="mt-6 grid w-full grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-4" data-appear>
            {meta.map(([k, v]) => (
              <div key={k}>
                <dt className="text-muted">{k} :</dt>
                <dd className="font-semibold text-accent">{v}</dd>
              </div>
            ))}
          </dl>
        </header>
        {hero ? (
          <img
            src={hero.src}
            width={hero.w}
            height={hero.h}
            alt={hero.alt}
            fetchPriority="high"
            style={{ viewTransitionName: `shot-${p.slug}` }}
            className="mt-16 w-full rounded-card"
          />
        ) : (
          <p className="mt-12 rounded-card bg-surface p-8 text-lg" data-appear>
            <b>Under NDA.</b> {p.note}
          </p>
        )}
        {p.sections.map((s, i) => {
          const im = rest[i];
          return (
            <section key={s.heading} className="pt-24" data-appear>
              <h2 className="font-display text-[length:clamp(1.6rem,2.2vw,2rem)] leading-[1.3] font-medium tracking-[-0.02em] uppercase">{s.heading} :</h2>
              <p className="mt-3 max-w-[46em]">{s.body}</p>
              {im && (
                <figure>
                  <img src={im.src} width={im.w} height={im.h} alt={im.alt} loading="lazy" className="mt-12 w-full rounded-card" />
                </figure>
              )}
            </section>
          );
        })}
      </article>
      <MoreProjects items={others} />
    </>
  );
}
