import Image from "next/image";
import { experience, alsoStudied, certifications, skills, profile } from "@/content/site";

/** The career as a museum chronology: years on the left, what happened on the right. */
export function Chronology() {
  return (
    <section id="chronology" data-plan aria-labelledby="chronology-title" className="relative bg-label py-[clamp(96px,16vh,180px)]">
      <div className="wrap">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="chronology-title" className="text-heading font-semibold">
              Chronology
            </h2>
            <p className="mt-6 max-w-[46ch] text-lead text-ink-soft">
              Engineer first, then design lead, then a designer who ships the code. Each move made the work more exact.
            </p>
          </div>
          <figure className="lg:col-span-3 lg:col-start-10">
            <span className="frame block max-w-[260px]">
              <Image
                src={profile.photo.src}
                width={profile.photo.width}
                height={profile.photo.height}
                alt="Portrait of Sachin M"
                sizes="260px"
              />
            </span>
            <figcaption className="mt-3 text-meta text-ink-soft">Sachin M, Bengaluru</figcaption>
          </figure>
        </div>

        <ol className="mt-20 border-t-[1.5px] border-ink">
          {experience.map((s) => (
            <li key={s.company} className="grid gap-4 border-b border-ink/15 py-10 lg:grid-cols-12">
              <p className="tnum text-room font-semibold lg:col-span-3">{s.start}</p>
              <div className="lg:col-span-8 lg:col-start-5">
                <h3 className="text-title font-semibold">{s.company}</h3>
                <p className="mt-1 text-ink-soft">
                  {s.role}, {s.period}
                </p>
                <ul className="mt-5 grid max-w-[66ch] gap-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-ink">
                      {p}
                    </li>
                  ))}
                </ul>
                {s.projects.length > 0 && (
                  <p className="mt-5 max-w-[66ch] text-meta text-ink-soft">Worked on: {s.projects.join(", ")}.</p>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g) => (
            <div key={g.group}>
              <h3 className="font-semibold">{g.group}</h3>
              <p className="mt-2 text-meta text-ink-soft">{g.items}</p>
            </div>
          ))}
          <div>
            <h3 className="font-semibold">Certifications</h3>
            <p className="mt-2 text-meta text-ink-soft">{certifications.join(", ")}</p>
          </div>
          <div>
            <h3 className="font-semibold">Also studied</h3>
            {alsoStudied.map((e) => (
              <p key={e.title} className="mt-2 text-meta text-ink-soft">
                {e.title}, {e.school}, {e.year}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
