import Link from "next/link";
import { projects } from "@/content/site";
import { HungWork, Tombstone } from "./Exhibit";
import { TitleWallMotion } from "./TitleWallMotion";

/** First viewport: the title wall on the left, room 1 bleeding in from the right. */
export function TitleWall() {
  const first = projects[0];
  return (
    <section aria-labelledby="title" className="relative">
      <div className="flex min-h-svh flex-col lg:flex-row">
        {/* The title wall */}
        <div id="top" data-plan className="relative flex flex-col justify-end bg-wall pb-[calc(clamp(28px,5vh,56px)+5vh)] pt-28 lg:w-[60%] lg:pt-0">
          <div className="px-[var(--margin)]">
            <h1 id="title" className="text-display font-semibold text-ink lg:text-display-beside">
              <span className="mask"><span className="block" data-load="line">Designed</span></span>
              <span className="mask"><span className="block" data-load="line">and built.</span></span>
            </h1>
            <p className="mt-10 max-w-[34ch] text-lead" data-load>
              I&rsquo;m <strong className="font-semibold">Sachin M</strong>, a product designer who builds what he
              designs in React. Five years across regulated pharma, fintech and enterprise.
            </p>
            <p className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-meta text-ink-soft" data-load>
              <Link href={`/work/${first.slug}`} className="btn btn--ink">
                Read the first case
              </Link>
              <span>Eight works on show</span>
              <span>Open to roles in the UAE, NL, LU or remote</span>
            </p>
          </div>
        </div>

        {/* Room 1, seen through the doorway */}
        <div
          id={`room-${first.slug}`}
          data-plan
          className="relative flex flex-col justify-center overflow-hidden px-[var(--margin)] pb-[calc(clamp(28px,5vh,56px)+48px)] pt-16 text-wall-text lg:w-[40%] lg:pt-24"
          style={{ background: first.wall }}
          data-load="room"
        >
          <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-black/25 to-transparent lg:block" />
          <div className="relative mx-auto w-full max-w-[560px]">
            <HungWork project={first} sizes="(min-width: 1024px) 34vw, 88vw" priority />
            <div className="mt-10 flex items-end justify-between gap-6" data-load>
              <Tombstone project={first} />
              <p className="tnum text-right text-wall-text-soft">
                <span className="block text-room font-semibold text-wall-text">1</span>
                Room
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="floor absolute inset-x-0 bottom-0" aria-hidden />
      <TitleWallMotion />
    </section>
  );
}
