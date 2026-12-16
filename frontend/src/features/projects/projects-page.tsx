import { H1, Lead } from "@/components/heading";
import { FEATURED } from "@/content/featured";
import { projects } from "@/content/projects";
import { cn } from "@/lib/cn";
import { pageHead, wrap } from "@/lib/classes";
import { usePageTitle } from "@/lib/use-page-title";
import { MoreProjects } from "./more-projects";
import { Stack } from "./stack";

const stacked = FEATURED.slice(0, 4);
const rest = projects.filter((p) => !stacked.includes(p));

export function ProjectsPage() {
  usePageTitle("Projects");
  return (
    <>
      <section aria-labelledby="projects-title" className={cn(pageHead, wrap)}>
        <H1 id="projects-title" data-appear>
          Featured projects
        </H1>
        <Lead className="max-w-[26em]" data-appear>
          Products I've designed for fintech, sport, real estate and healthcare teams, from the first interview to the shipped interface.
        </Lead>
        <Stack items={stacked} />
      </section>
      <MoreProjects items={rest} />
    </>
  );
}
