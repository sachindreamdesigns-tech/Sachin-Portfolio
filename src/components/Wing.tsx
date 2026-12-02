import { projects } from "@/content/site";
import { HungWork, Tombstone } from "./Exhibit";
import { WingMotion } from "./WingMotion";

/** Rooms 2 to 8. Each room is one painted wall with one work hung on it. */
export function Wing() {
  const rooms = projects.slice(1);
  return (
    <div id="work" className="relative text-wall-text" data-wing style={{ background: rooms[0].wall }}>
      {/* The wall paint. Scroll scrubs its colour from room to room; without motion each room keeps its own wall. */}
      <div aria-hidden className="pointer-events-none sticky top-0 -mb-[100svh] h-svh" data-canvas />
      <h2 className="sr-only">The work</h2>
      {rooms.map((p, i) => {
        const n = i + 2;
        const flip = i % 2 === 0; // alternate the hanging side, room to room
        return (
          <section
            key={p.slug}
            id={`room-${p.slug}`}
            data-plan
            data-room={p.wall}
            aria-labelledby={`room-${p.slug}-title`}
            className="relative flex items-center py-[clamp(72px,12vh,170px)] lg:min-h-svh"
            style={{ background: p.wall }}
          >
            <div className="wrap grid w-full grid-cols-1 items-end gap-x-6 gap-y-10 lg:grid-cols-12">
              <div className={`relative lg:row-start-1 ${flip ? "lg:col-span-7 lg:col-start-1" : "lg:col-span-7 lg:col-start-6"}`}>
                <HungWork project={p} sizes="(min-width: 1024px) 54vw, 92vw" />
              </div>
              <div
                className={`flex flex-col gap-8 lg:row-start-1 ${flip ? "lg:col-span-4 lg:col-start-9" : "lg:col-span-4 lg:col-start-1"}`}
              >
                <p className="tnum flex items-baseline gap-3 text-wall-text-soft">
                  <span className="text-room font-semibold text-wall-text">{n}</span>
                  <span className="text-meta">
                    Room {n}
                    <br />
                    {p.industry}
                  </span>
                </p>
                <h3 id={`room-${p.slug}-title`} className="sr-only">
                  Room {n}: {p.title}
                </h3>
                <p className="max-w-[30ch] text-lead text-wall-text">{p.summary}</p>
                <Tombstone project={p} />
              </div>
            </div>
          </section>
        );
      })}
      <WingMotion />
    </div>
  );
}
