import { H2, Lead } from "@/components/heading";
import { Tag } from "@/components/tag";
import { TimeRuler } from "@/components/time-ruler";
import { experience } from "@/content/career";
import { cn } from "@/lib/cn";
import { block, monoLabel, side, sideBody, sideLead, sideTitle, wrap } from "@/lib/classes";

// Newest first, with everything each role involved: what I did and what I worked on.
export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className={cn(block, "scroll-mt-[calc(32px-var(--spacing-section))]")}>
      <div className={cn(wrap, side)}>
        <H2 id="journey-title" className={sideTitle} data-appear>
          My journey in design
        </H2>
        <Lead className={sideLead} data-appear>
          Five years across consultancy, agency and in-house teams, from leading designers at Cognizant to designing and building pharma tools at Strides.
        </Lead>
        <div className={sideBody}>
          <TimeRuler className="text-text" />
          <ol className="mt-6">
            {experience.map((job, i) => (
              <li key={job.company} className="grid gap-5 border-t border-line py-8" data-appear>
                <div>
                  <p className={cn(monoLabel, "tabular-nums", i ? "text-muted" : "text-accent")}>{job.period}</p>
                  <h3 className="mt-2 font-display text-[length:clamp(1.75rem,2.8vw,2.5rem)] leading-none font-medium tracking-[-0.04em] uppercase">{job.company}</h3>
                  <p className="mt-2 font-medium text-accent">{job.role}</p>
                </div>
                <ul className="grid max-w-[38em] list-disc gap-2 pl-5 marker:text-accent">
                  {job.points.map((point) => (
                    <li key={point.slice(0, 24)}>{point}</li>
                  ))}
                </ul>
                <div>
                  <p className={cn(monoLabel, "text-muted")}>Worked on</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {job.projects.map((project) => (
                      <li key={project}>
                        <Tag>{project}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
