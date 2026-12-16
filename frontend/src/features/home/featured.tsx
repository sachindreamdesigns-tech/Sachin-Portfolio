import { useRef, type CSSProperties, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { PiArrowUpRightBold } from "react-icons/pi";
import { WORK, type CardTheme } from "@/content/featured";
import { cn } from "@/lib/cn";
import { wrap } from "@/lib/classes";
import { gsap, MOTION, useGSAP } from "@/lib/motion";

const fw = (name: string) => `var(--color-fw-${name})`;

// Each card's colours: --c fill, --ink text, --em the serif word, --badge and --badge-ink the round badge and button.
const THEMES: Record<CardTheme, CSSProperties> = {
  lime: { "--c": fw("lime"), "--ink": fw("ink"), "--em": fw("blue"), "--badge": fw("blue"), "--badge-ink": fw("lime") },
  orange: { "--c": fw("orange"), "--ink": fw("ink"), "--em": fw("ink"), "--badge": fw("ink"), "--badge-ink": fw("orange") },
  cream: { "--c": fw("cream"), "--ink": fw("ink"), "--em": fw("blue"), "--badge": fw("blue"), "--badge-ink": fw("cream") },
  navy: { "--c": fw("ink"), "--ink": fw("cream"), "--em": fw("lime"), "--badge": fw("lime"), "--badge-ink": fw("ink") },
  lilac: { "--c": fw("lilac"), "--ink": fw("ink"), "--em": fw("blue"), "--badge": fw("ink"), "--badge-ink": fw("lilac") },
};

const serif = "font-serif text-[1.04em] leading-none font-normal tracking-[-0.01em] italic";
const dm = "font-dm font-medium tracking-[0.08em]";
const n = (i: number) => String(i + 1).padStart(2, "0");
// One slot per card in the tab row, across the full width.
const slot = "left-[calc(var(--i)*(100%/var(--count)))] w-[calc(100%/var(--count)-12px)]";
const tabText = "flex items-center gap-2 overflow-hidden px-[14px] text-[1.05rem] tracking-[-0.03em] whitespace-nowrap rounded-t-[14px] to-900:gap-0 to-900:px-[10px] to-900:text-[0px]";
const num = cn(dm, "text-[0.7rem] leading-none opacity-75 to-900:text-[0.72rem]");

// The last word of the title is set in the italic serif.
function Title({ text }: { text: string }) {
  const i = text.lastIndexOf(" ");
  return (
    <>
      {text.slice(0, i)} <em className={cn(serif, "text-(--em)")}>{text.slice(i + 1)}</em>
    </>
  );
}

// A round badge whose ring of text turns slowly.
function Badge({ label }: { label: string }) {
  const id = `fw-ring-${label}`;
  return (
    <span
      aria-hidden="true"
      className="absolute top-[22px] left-[-46px] z-1 grid size-[100px] place-items-center rounded-full bg-(--badge) text-(--badge-ink) shadow-[0_10px_24px_-8px_rgb(12_14_43/0.5)] to-900:top-[-18px] to-900:right-[-14px] to-900:left-auto to-900:size-20"
    >
      <svg viewBox="0 0 100 100" className="size-full animate-spin [grid-area:1/1]">
        <defs>
          <path id={id} d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
        </defs>
        <text className={cn(dm, "fill-current text-[8.4px] leading-none tracking-[0.06em]")}>
          <textPath href={`#${id}`} textLength="236">
            SACHIN M ✦ PROJECT {label} ✦ CASE STUDY ✦
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 24 24" className="size-[34px] fill-current [grid-area:1/1]">
        <path d="M12 1c.6 6.2 4.8 10.4 11 11-6.2.6-10.4 4.8-11 11-.6-6.2-4.8-10.4-11-11C7.2 11.4 11.4 7.2 12 1Z" />
      </svg>
    </span>
  );
}

// Selected work as a deck of folder cards. Each card sticks under the nav and the next one
// slides over it; every card's tab lands in its own slot of the tab row, so the row fills up
// as you scroll. The covered card dims.
export function Featured() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);
        cards.slice(0, -1).forEach((card, i) => {
          gsap.fromTo(card.querySelector("[data-shade]"), { opacity: 0 }, {
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 40%", scrub: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // The empty tabs in the row are links too: they jump to their card.
  const go = (e: MouseEvent, slug: string) => {
    e.preventDefault();
    const el = document.getElementById(`fw-${slug}`);
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 40, behavior: matchMedia(MOTION).matches ? "smooth" : "auto" });
  };

  return (
    <section id="work" ref={root} aria-labelledby="work-title" className="mt-section bg-fw-blue pt-40 pb-24 font-brico text-white">
      <div className={wrap}>
        <header className="mb-16 grid grid-cols-[minmax(0,7fr)_minmax(0,4fr)] items-end gap-8 to-900:grid-cols-1">
          <div>
            <p className={cn(dm, "text-[0.8rem] leading-none uppercase opacity-85")} data-appear>
              ( Featured work )
            </p>
            <h2 id="work-title" className="mt-4 text-[length:clamp(2.75rem,5.2vw,4.75rem)] leading-[0.98] font-extrabold tracking-[-0.04em]" data-appear>
              Six products, from fintech to <em className={cn(serif, "text-fw-lime")}>football.</em>
            </h2>
          </div>
          <p className="max-w-[22em] text-lg leading-[1.45] text-fw-mist" data-appear>
            Designed from the first interview to the shipped interface, for teams in Dubai, the UK, Australia and India.
          </p>
        </header>

        <ol className="grid gap-[90px] to-900:gap-12" style={{ "--count": WORK.length }}>
          {WORK.map(({ p, tab, theme, slug }, i) => (
            <li key={slug} id={`fw-${slug}`} data-card className="sticky top-[calc(var(--nav-h)+12px)] pt-10" style={{ ...THEMES[theme], "--i": i }}>
              {i === 0 && (
                <ul aria-label="Jump to a project" className="absolute inset-x-0 top-0 h-10">
                  {WORK.map((w, k) => (
                    <li key={w.slug} className={cn(slot, "absolute bottom-[-1px] h-[34px]")} style={{ "--i": k }}>
                      <a
                        href={`#fw-${w.slug}`}
                        onClick={(e) => go(e, w.slug)}
                        className={cn(
                          tabText,
                          "h-full border-[1.5px] border-b-0 border-dashed border-[rgb(255_255_255/0.4)] bg-[rgb(255_255_255/0.06)] font-bold text-[rgb(255_255_255/0.55)]",
                          "[transition:background-color_250ms,color_250ms] hover:bg-[rgb(255_255_255/0.16)] hover:text-white",
                        )}
                      >
                        <span className={num}>{n(k)}</span> {w.tab}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              <span aria-hidden="true" className={cn(slot, tabText, "absolute top-0 z-1 h-[41px] bg-(--c) font-extrabold text-(--ink)")}>
                <span className={num}>{n(i)}</span> {tab}
              </span>
              <article
                className={cn(
                  "group/body relative grid h-[min(590px,calc(100svh-var(--nav-h)-12px-40px-24px))] min-h-[460px] grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-8 rounded-t-[14px] rounded-b-[30px] bg-(--c) py-8 pr-8 pl-12 text-(--ink) shadow-[0_-18px_40px_-12px_rgb(12_14_43/0.35)]",
                  "to-900:h-auto to-900:min-h-0 to-900:grid-cols-1 to-900:grid-rows-[minmax(0,1fr)_auto] to-900:p-6",
                  i === 0 && "rounded-tl-none",
                  i === WORK.length - 1 && "rounded-tr-none",
                )}
              >
                <div className="flex min-w-0 flex-col justify-end">
                  <p className={cn(dm, "mb-auto flex items-center gap-2 text-[0.72rem] leading-[1.3] uppercase to-900:mb-4")}>
                    <i className="size-1.5 rounded-full bg-(--em)" /> {p.year} ▪ {p.role}
                  </p>
                  <h3 className="text-[length:clamp(2.4rem,4.4vw,4.4rem)] leading-[0.98] font-extrabold tracking-[-0.045em]">
                    <Title text={p.title} />
                  </h3>
                  <p className="mt-4 max-w-[24em] text-[1.06rem] leading-[1.45]">{p.summary}</p>
                  <div className="mt-8 flex items-center justify-between gap-4 border-t border-[color-mix(in_srgb,var(--ink)_25%,transparent)] pt-6 to-900:flex-col to-900:items-start">
                    <p className={cn(dm, "text-[0.7rem] leading-[1.5] uppercase opacity-80")}>{[p.sector, p.client, p.result].filter(Boolean).join(" · ")}</p>
                    <Link
                      to="/projects/$slug"
                      params={{ slug }}
                      data-cursor="view"
                      className="group/btn inline-flex h-[50px] flex-none items-center gap-3 rounded-full bg-(--badge) pr-[6px] pl-[22px] font-semibold tracking-[-0.01em] whitespace-nowrap text-(--badge-ink) [transition:transform_300ms_var(--ease-out)] hover:[transform:translateY(-2px)] active:[transform:scale(0.97)]"
                    >
                      View case study
                      <span aria-hidden="true" className="grid size-[38px] place-items-center rounded-full bg-(--badge-ink) text-(--badge) [transition:transform_450ms_var(--ease-io)] group-hover/btn:[transform:rotate(45deg)]">
                        <PiArrowUpRightBold size={18} />
                      </span>
                    </Link>
                  </div>
                </div>
                <Link
                  to="/projects/$slug"
                  params={{ slug }}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="relative block min-w-0 to-900:order-first to-900:mx-2 to-900:h-[clamp(200px,42vw,320px)]"
                >
                  <span
                    className={cn(
                      "block h-full overflow-hidden rounded-[22px] shadow-[0_18px_40px_-16px_rgb(12_14_43/0.45)] [transition:rotate_700ms_var(--ease-out),scale_700ms_var(--ease-out)] group-hover/body:[rotate:0deg]",
                      i % 2 ? "[rotate:-2.4deg]" : "[rotate:2.4deg]",
                    )}
                    style={{ viewTransitionName: `shot-${slug}` }}
                  >
                    <img
                      src={p.images[0]?.src}
                      width={p.images[0]?.w}
                      height={p.images[0]?.h}
                      alt=""
                      loading={i ? "lazy" : undefined}
                      className="size-full object-cover [transition:scale_900ms_var(--ease-out)] group-hover/body:[scale:1.05]"
                    />
                  </span>
                  <Badge label={n(i)} />
                </Link>
                <span data-shade aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[rgb(12_14_43/0.28)] opacity-0" />
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
