import { Link } from "@tanstack/react-router";
import { H2 } from "@/components/heading";
import { careerSpans, TimeRuler } from "@/components/time-ruler";
import { cn } from "@/lib/cn";
import { monoLabel, wrap } from "@/lib/classes";

// Oldest first, left to right, so each column sits in the same order as its bar on the ruler.
export function ExperienceBand() {
  const { spans } = careerSpans();
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-ink py-[clamp(64px,8vw,104px)] text-white to-999:mt-section">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4" data-appear>
          <H2 id="experience-title" className="text-white">
            Where I've worked
          </H2>
          <Link
            to="/about"
            hash="journey"
            className={cn(monoLabel, "border-b border-white/40 pb-1 [transition:border-color_250ms_var(--ease-out)] hover:border-white")}
          >
            Full experience
          </Link>
        </div>
        <TimeRuler className="mt-12" />
        <ol className="mt-8 grid grid-cols-3 gap-x-8 gap-y-10 to-760:grid-cols-1">
          {spans.map(({ job, current }) => (
            <li key={job.company} className={cn("border-t-[3px] pt-5", current ? "border-accent" : "border-white/50")} data-appear>
              <p className={cn(monoLabel, "text-white/70 tabular-nums")}>{job.period}</p>
              <h3 className="mt-3 font-display text-[length:clamp(1.75rem,2.8vw,2.5rem)] leading-none font-medium tracking-[-0.04em] text-balance uppercase">
                {job.company}
              </h3>
              <p className="mt-3 text-white/80">{job.role}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
