import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { Project } from "@/content/site";

/** The framed screen. Shares its view-transition name with the case-study hero, so it morphs between them. */
export function Frame({
  project,
  sizes,
  priority = false,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
}) {
  const shot = project.shots[0];
  return (
    <ViewTransition name={`work-${project.slug}`} share="morph" default="none">
      {shot ? (
        <span className="frame">
          <Image
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt={shot.alt}
            sizes={sizes}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            quality={82}
          />
        </span>
      ) : (
        <span className="frame frame--empty grid place-items-center p-6">
          {/* The museum's notice for absent work, on label paper inside the empty frame */}
          <span className="tombstone w-full max-w-[30ch] text-center">
            <span className="block font-semibold">Temporarily off view.</span>
            {project.note}
          </span>
        </span>
      )}
    </ViewTransition>
  );
}

/** A hung work: the frame under its picture light, linking to the case study. */
export function HungWork({
  project,
  sizes,
  priority,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="work-link relative block"
      data-hang
    >
      <span className="sr-only">{project.title}, view the case. </span>
      <span className="light" aria-hidden />
      <Frame project={project} sizes={sizes} priority={priority} />
    </Link>
  );
}

/** The museum label: title, year, medium, client, result. Same order in every room. */
export function Tombstone({ project, linked = true }: { project: Project; linked?: boolean }) {
  return (
    <div className="tombstone w-full max-w-[300px]" data-label>
      <p className="text-body font-semibold leading-snug tracking-[-0.01em]">{project.title}</p>
      <p className="tnum">{project.year}</p>
      <p className="mt-1 text-ink-soft">
        {project.role}. {project.client}.
      </p>
      {project.metric && (
        <p className="tnum mt-1 font-medium">
          {project.metric.value} {project.metric.label}
        </p>
      )}
      {linked && (
        <Link href={`/work/${project.slug}`} className="u-link mt-3 inline-block font-medium" tabIndex={-1}>
          View the case
        </Link>
      )}
    </div>
  );
}
