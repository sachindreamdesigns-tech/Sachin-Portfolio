import { useState } from "react";
import { kindWords } from "@/content/home";
import { cn } from "@/lib/cn";
import { block, wrap } from "@/lib/classes";

// Quotes pinned on a photo of me at the office, like review comments. One card is open at a time;
// the first starts open. Each pin sits at x/y percent of the picture, and its card opens on the
// side with more room. On phones the open card gets its own space below the pins.
export function Words() {
  const [open, setOpen] = useState(0);
  return (
    <section id="words" aria-labelledby="words-title" className={block}>
      <div className="relative min-h-[min(92svh,860px)] overflow-hidden bg-night text-white to-700:min-h-[900px]">
        <img
          src="/about/team.webp"
          width="1600"
          height="900"
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-[30%_40%] to-700:object-[32%_50%]"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(20_20_26/0.35),rgb(20_20_26/0.8))]" />

        <ul className="absolute inset-0 z-2 to-700:top-[250px] to-700:bottom-[420px]">
          {kindWords.map((w, i) => {
            const on = open === i;
            const left = w.x > 55;
            const pos = { "--x": `${w.x}%`, "--y": `${w.y}%` };
            return (
              <li key={w.name}>
                <button
                  type="button"
                  style={pos}
                  aria-expanded={on}
                  aria-controls={`word-${i}`}
                  onClick={() => setOpen(i)}
                  className={cn(
                    "absolute top-(--y) left-(--x) z-4 size-[52px] origin-bottom-left cursor-pointer rounded-[50%_50%_50%_4px] border-0 p-0 font-sans text-sm leading-none font-semibold shadow-[0_8px_24px_rgb(0_0_0/0.3)] [translate:0_-100%]",
                    "[transition:scale_300ms_var(--ease-out),background-color_300ms_var(--ease-out),color_300ms_var(--ease-out)] hover:[scale:1.1]",
                    on ? "bg-white text-accent" : "bg-accent text-white",
                  )}
                >
                  <span aria-hidden="true">{w.initials}</span>
                  <span className="sr-only">Quote from {w.name}</span>
                </button>
                <figure
                  id={`word-${i}`}
                  style={pos}
                  inert={!on}
                  className={cn(
                    "absolute top-[calc(var(--y)-52px)] z-3 w-[min(360px,72vw)] bg-white px-[22px] py-5 text-ink shadow-[0_18px_40px_rgb(0_0_0/0.3)]",
                    "[transition:opacity_350ms_var(--ease-out),translate_350ms_var(--ease-out),scale_350ms_var(--ease-out)]",
                    left
                      ? "right-[calc(100%-var(--x)+12px)] origin-top-right rounded-[16px_4px_16px_16px]"
                      : "left-[calc(var(--x)+64px)] origin-top-left rounded-[4px_16px_16px_16px]",
                    on ? "pointer-events-auto opacity-100 [scale:1] [translate:0_0]" : "pointer-events-none opacity-0 [scale:0.96] [translate:0_8px]",
                    "to-700:top-[calc(100%+16px)] to-700:right-4 to-700:left-4 to-700:w-auto to-700:origin-top to-700:rounded-[16px]",
                  )}
                >
                  <p className="mb-3 font-sans text-sm leading-[1.35] font-semibold text-accent">{w.tag}</p>
                  <blockquote className="text-lg leading-[1.45]">
                    <p>“{w.quote}”</p>
                  </blockquote>
                  <figcaption className="mt-4 grid text-sm">
                    <b>{w.name}</b>
                    <span className="text-[#6f6f6f]">{w.role}</span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>

        <header className="pointer-events-none absolute inset-x-0 bottom-16 z-1 to-700:top-12 to-700:bottom-auto">
          <div className={wrap}>
            <p className="flex items-center gap-2 text-sm" data-appear>
              <i aria-hidden="true" className="size-2 rounded-full bg-accent" /> Kind words, pinned up at the office
            </p>
            <h2
              id="words-title"
              className="mt-3 max-w-[11em] font-display text-[length:clamp(3rem,8vw,7rem)] leading-[0.95] font-medium tracking-[-0.05em] text-white uppercase"
              data-appear
            >
              From the people I've designed with
            </h2>
          </div>
        </header>
      </div>
    </section>
  );
}
