import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/content/site";
import { Frame, Tombstone } from "@/components/Exhibit";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Room not found" };
  return { title: p.title, description: p.summary };
}

/** Walking up to a work: the hung screen grows into this page's hero. */
export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const p = projects[index];
  if (!p) notFound();
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="text-wall-text" style={{ background: p.wall }}>
      <article>
        <header className="wrap pb-16 pt-[calc(var(--nav-h)+64px)]">
          <Link href={`/#room-${p.slug}`} className="u-link text-wall-text-soft">
            Back to room {index + 1}
          </Link>
          <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
            <h1 className="text-heading font-semibold lg:col-span-8">{p.title}</h1>
            <p className="tnum text-wall-text-soft lg:col-span-3 lg:col-start-10 lg:text-right">
              Room {index + 1}
              <br />
              {p.industry}
            </p>
          </div>
        </header>

        <div className="wrap">
          <div className="relative">
            <span className="light" aria-hidden />
            <Frame project={p} sizes="(min-width: 1600px) 1488px, 94vw" priority />
          </div>
        </div>

        <div className="wrap grid gap-12 py-[clamp(64px,10vh,120px)] lg:grid-cols-12">
          <p className="text-lead text-wall-text lg:col-span-6">{p.summary}</p>
          <div className="lg:col-span-4 lg:col-start-9">
            <Tombstone project={p} linked={false} />
          </div>
        </div>

        <div className="bg-label text-ink">
          <div className="wrap py-[clamp(64px,10vh,120px)]">
            {p.note && <p className="mb-12 max-w-[60ch] text-lead text-ink-soft">{p.note}</p>}
            {p.sections.map((s) => (
              <section key={s.heading} className="grid gap-4 border-t-[1.5px] border-ink py-10 lg:grid-cols-12">
                <h2 className="text-title font-semibold lg:col-span-4">{s.heading}</h2>
                <p className="max-w-[64ch] text-lead lg:col-span-7 lg:col-start-6">{s.body}</p>
              </section>
            ))}
          </div>
        </div>

        {p.shots.length > 1 && (
          <div className="wrap grid gap-[clamp(48px,8vh,96px)] py-[clamp(64px,10vh,120px)]">
            {p.shots.slice(1).map((s) => (
              <span key={s.src} className="frame">
                <Image src={s.src} width={s.width} height={s.height} alt={s.alt} sizes="(min-width: 1600px) 1488px, 94vw" quality={82} />
              </span>
            ))}
          </div>
        )}
      </article>

      <nav aria-label="Next room" className="bg-wall text-ink">
        <Link href={`/work/${next.slug}`} className="group wrap flex flex-col gap-4 py-[clamp(80px,14vh,160px)]">
          <span className="text-meta text-ink-soft">Next room</span>
          <span className="flex items-center gap-6">
            <span aria-hidden className="h-[0.9em] w-6 shrink-0 text-heading" style={{ background: next.wall }} />
            <span className="text-heading font-semibold transition-transform duration-300 ease-out group-hover:translate-x-2">
              {next.title}
            </span>
          </span>
        </Link>
        <div className="floor" aria-hidden />
      </nav>
    </main>
  );
}
