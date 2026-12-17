import { Link } from "@tanstack/react-router";
import { H2 } from "@/components/heading";
import { Tag } from "@/components/tag";
import type { Project } from "@/content/types";
import { cn } from "@/lib/cn";
import { block, cardTitle, wrap } from "@/lib/classes";

// A smaller card for the "More projects" grid. Projects under NDA get a plain panel instead of a screenshot.
function MiniCard({ p }: { p: Project }) {
  const im = p.images[0];
  return (
    <li data-appear>
      <Link to="/projects/$slug" params={{ slug: p.slug }} data-cursor="view" className="group grid justify-items-start gap-3">
        <span className="grid aspect-[1.5] w-full place-items-center overflow-hidden rounded-card bg-surface">
          {im ? (
            <img src={im.src} width={im.w} height={im.h} alt="" loading="lazy" className="size-full object-cover [transition:scale_800ms_var(--ease-out)] group-hover:[scale:1.05]" />
          ) : (
            <span className="font-display text-[1.6rem] leading-none font-medium tracking-[-0.02em] text-muted uppercase">Under NDA</span>
          )}
        </span>
        <Tag>{p.sector}</Tag>
        <span className={cn(cardTitle, "[transition:color_250ms] group-hover:text-accent")}>{p.title}</span>
        <span className="text-sm text-muted">{p.summary}</span>
      </Link>
    </li>
  );
}

export function MoreProjects({ items }: { items: Project[] }) {
  return (
    <section aria-labelledby="more-title" className={block}>
      <div className={wrap}>
        <H2 id="more-title" className="mb-12 flex items-center gap-6 after:h-px after:flex-1 after:bg-border" data-appear>
          More projects
        </H2>
        <ul className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-8 gap-y-16 to-760:grid-cols-1">
          {items.map((p) => (
            <MiniCard key={p.slug} p={p} />
          ))}
        </ul>
      </div>
    </section>
  );
}
