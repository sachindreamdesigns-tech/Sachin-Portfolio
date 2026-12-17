import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Count } from "@/components/count";
import { H2, Lead } from "@/components/heading";
import { HiBubble } from "@/components/hi-bubble";
import { Socials } from "@/components/socials";
import { Button } from "@/components/ui/button";
import { experience } from "@/content/career";
import { heroPortrait } from "@/content/portraits";
import { about, facts, intro, profile } from "@/content/profile";
import { ServicesList } from "@/features/services/services";
import { cn } from "@/lib/cn";
import { monoLabel, wrap } from "@/lib/classes";
import { gsap, MOTION, useGSAP } from "@/lib/motion";

// The back of the card: my work-from-home desk.
const back = { src: "/about/desk.webp", w: 335, h: 597 };
const WIDE = "(min-width: 1000px)";

const face = "absolute inset-0 size-full rounded-card object-cover [backface-visibility:hidden]";
const word = "font-display text-[length:clamp(3rem,5.6vw,5rem)] leading-[0.95] font-semibold tracking-[-0.05em] text-text uppercase to-999:text-[length:clamp(3.5rem,17vw,6rem)] to-999:leading-none";

// The opening of the home page: hero, services and about me share one photo card.
// The card stays on screen while these three scroll past: it slides to the right,
// turns over to show my desk during "What I can do", and turns back, tilted, for "About me".
export function Stage() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Page load: the card swings up flat, the words fade in either side, and the badge pops.
      mm.add(MOTION, () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from("[data-flip-intro]", { rotateX: 38, y: 90, scale: 0.86, autoAlpha: 0, duration: 1.4 })
          .from("[data-hero-text]", { autoAlpha: 0, y: 30, duration: 1.1, stagger: 0.08 }, 0.35)
          .from("[data-hi]", { scale: 0, rotate: -40, duration: 0.9, ease: "back.out(1.8)" }, 0.75);
      });

      // Scroll: only on wide screens, where the card has its own column to move into.
      mm.add(`${MOTION} and ${WIDE}`, () => {
        const toSide = () => Math.min(window.innerWidth - 40, 1120) * 0.31;
        const s = { transformPerspective: 1400 };
        const A = { ...s, rotateY: 0, rotateZ: 0, scale: 1 };
        const B = { ...s, rotateY: 162, rotateZ: 7, scale: 0.86 };
        const C = { ...s, rotateY: 340, rotateZ: -4, scale: 0.92 };

        gsap.fromTo("[data-flip]", { x: 0 }, {
          x: toSide,
          ease: "none",
          scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom 15%", scrub: 0.6, invalidateOnRefresh: true },
        });
        gsap.fromTo("[data-flip-inner]", A, {
          ...B,
          ease: "none",
          scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom 15%", scrub: 0.6 },
        });
        gsap.fromTo("[data-flip-inner]", B, {
          ...C,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { trigger: "#about-me", start: "top bottom", end: "top 25%", scrub: 0.6 },
        });
        gsap.to("[data-hi]", { autoAlpha: 0, scale: 0.6, ease: "none", scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "30% top", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      {/* The card rides in a layer as tall as the stage, so it stops when the stage ends. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-3 to-999:relative to-999:inset-auto">
        <div className="sticky top-0 grid h-svh place-items-center to-999:relative to-999:h-auto to-999:pt-[120px] print:hidden">
          <div data-flip className="relative aspect-[340/476] w-(--cw) [perspective:1400px] to-999:[--cw:min(62vw,300px)]">
            <div data-flip-intro className="absolute inset-0 [transform-style:preserve-3d]">
              <div data-flip-inner className="absolute inset-0 [transform-style:preserve-3d]">
                <img className={face} src={heroPortrait.src} alt="" width={heroPortrait.w} height={heroPortrait.h} fetchPriority="high" />
                <img className={cn(face, "[transform:rotateY(180deg)]")} src={back.src} alt="" width={back.w} height={back.h} />
              </div>
            </div>
            <HiBubble className="bottom-[calc(var(--cw)*-0.12)] left-[calc(var(--cw)*-0.12)]" />
          </div>
        </div>
      </div>

      <section id="top" data-hero aria-labelledby="hero-title" className="relative z-2">
        <div className={cn(wrap, "grid min-h-[max(100svh,640px)] content-center to-999:min-h-0 to-999:pt-12 print:min-h-0")}>
          <h1 id="hero-title" className="grid grid-cols-[1fr_var(--cw)_1fr] items-end gap-x-[clamp(16px,2.4vw,36px)] to-999:grid-cols-1 to-999:justify-items-center to-999:text-center">
            <span className="col-[1] grid justify-self-end to-999:justify-self-center to-999:justify-items-center">
              <span data-hero-text className="font-display text-[length:clamp(1.4rem,2.2vw,2rem)] leading-[1.3] font-normal tracking-[-0.02em] text-text uppercase">
                {profile.name}
              </span>
              <span data-hero-text className={word}>
                {intro.first}
              </span>
            </span>
            <span className="col-[3] grid justify-self-start to-999:col-[1] to-999:justify-self-center to-999:justify-items-center">
              <span data-hero-text className={word}>
                {intro.second}
              </span>
            </span>
          </h1>
          <p
            data-hero-text
            className="mt-2 w-[calc((100%-var(--cw))/2-clamp(16px,2.4vw,36px))] max-w-[25em] justify-self-end text-right text-lg to-999:w-auto to-999:justify-self-center to-999:text-center"
          >
            {intro.line}
          </p>
        </div>
      </section>

      <ServicesList />
      <AboutMe />
    </div>
  );
}

function AboutMe() {
  return (
    <section id="about-me" aria-labelledby="about-me-title" className="grid content-center py-24 to-999:pt-section to-999:pb-0">
      <div className={wrap}>
        {/* The card sits 31% of the column right of centre, so its left edge is at 81% minus half its width. */}
        <div className="grid max-w-[calc(81%-var(--cw)/2-32px)] grid-cols-[minmax(0,470px)_200px] justify-start gap-x-12 to-999:max-w-none to-999:grid-cols-[minmax(0,40rem)]">
          <H2 id="about-me-title" className="col-[1]" data-appear>
            About me
          </H2>
          <Lead className="col-[1]" data-appear>{about.intro.split(". ").slice(0, 2).join(". ")}.</Lead>
          <dl className="col-[1] mt-12 grid grid-cols-[repeat(3,auto)] justify-start gap-x-8 gap-y-6 to-480:grid-cols-[repeat(2,auto)]" data-appear>
            {facts.slice(0, 3).map((f) => {
              const n = parseInt(f.value, 10);
              const suffix = f.value.replace(String(n), "");
              return (
                <div key={f.label} className="flex flex-col-reverse">
                  <dt className={monoLabel}>{f.label.charAt(0).toUpperCase() + f.label.slice(1)}</dt>
                  <dd className="font-display text-[length:clamp(3rem,4.2vw,3.75rem)] leading-none font-medium tracking-[-0.05em] text-accent tabular-nums">
                    <Count value={n} suffix={suffix} />
                  </dd>
                </div>
              );
            })}
          </dl>
          <div className="col-[2] mt-3 self-start [grid-row:2/span_5] to-999:col-[1] to-999:mt-12 to-999:[grid-row:auto]" data-appear>
            <p className={cn(monoLabel, "text-muted")}>Where I've worked</p>
            <ol className="mt-3 border-l border-line">
              {experience.map((e) => (
                <li
                  key={e.company}
                  className="group relative grid gap-[2px] pb-6 pl-6 last:pb-0 before:absolute before:top-[0.45em] before:left-[-4px] before:size-[7px] before:rounded-full before:border before:border-border before:bg-bg first:before:border-accent first:before:bg-accent"
                >
                  <span className={cn(monoLabel, "text-muted tabular-nums group-first:text-accent")}>{e.period}</span>
                  <b>{e.company}</b>
                  <span className="text-sm">{e.role}</span>
                </li>
              ))}
            </ol>
          </div>
          <dl className="col-[1] mt-8 flex flex-wrap gap-x-12 gap-y-4" data-appear>
            <div>
              <dt className={monoLabel}>Email :</dt>
              <dd>
                <a href={`mailto:${profile.email}`} className="hover:text-accent">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className={monoLabel}>Based in :</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>
          <div className="col-[1]" data-appear>
            <Socials className="mt-8" />
          </div>
          <div className="col-[1]" data-appear>
            <Button asChild className="mt-8">
              <Link to="/about">My story</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
