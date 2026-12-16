import { Link } from "@tanstack/react-router";
import { H2, Lead } from "@/components/heading";
import { Tag } from "@/components/tag";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { block, cardTitle, wrap } from "@/lib/classes";

const LAB_CARDS = [
  { tab: "xray", tag: "Design to code", title: "A design file with its React underneath", body: "Move a lens over a screen from the design file to see the code that ships it.", cover: "</>" },
  { tab: "audit", tag: "Pharma UX", title: "An audit trail you can try", body: "In pharma software you can't overwrite a number. Change one and see what gets recorded.", cover: "ALCOA+" },
];

// The template's "insights" row, filled with the working demos from my lab.
export function LabTeaser() {
  return (
    <section aria-labelledby="lab-title" className={block}>
      <div className={wrap}>
        <header className="mb-12">
          <H2 id="lab-title" data-appear>
            From the lab
          </H2>
          <Lead data-appear>Small working pieces from my day-to-day. They're real code, so open them and play.</Lead>
        </header>
        <ul className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-8 to-760:grid-cols-1">
          {LAB_CARDS.map((c, i) => (
            <li key={c.tab} data-appear>
              <Link to="/lab" hash={c.tab} data-cursor="view" className="group grid gap-3">
                <span aria-hidden="true" className={cn("grid aspect-[1.4] place-items-center overflow-hidden rounded-card text-white", i ? "bg-ink" : "bg-accent")}>
                  <span className="font-display text-[length:clamp(3rem,7vw,6rem)] leading-none font-medium tracking-[-0.05em] [transition:transform_700ms_var(--ease-out)] group-hover:[transform:scale(1.08)_rotate(-3deg)]">
                    {c.cover}
                  </span>
                </span>
                <span className="mt-2 flex items-center gap-3 text-sm text-muted">
                  <Tag>{c.tag}</Tag>
                  <span>Interactive</span>
                </span>
                <span className={cn(cardTitle, "[transition:color_250ms] group-hover:text-accent")}>
                  {c.title}
                </span>
                <span className="text-sm text-muted">{c.body}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-16 flex justify-center" data-appear>
          <Button asChild>
            <Link to="/lab">Open the lab</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
