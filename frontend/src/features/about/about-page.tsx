import { PiCube } from "react-icons/pi";
import { SiClaude, SiFigma, SiFramer, SiReact } from "react-icons/si";
import { H1, H2, Lead } from "@/components/heading";
import { Socials } from "@/components/socials";
import { certifications, education, experience, process, stack } from "@/content/career";
import { aboutPortrait } from "@/content/portraits";
import { about, profile } from "@/content/profile";
import { findProject } from "@/content/featured";
import type { Image, Tool } from "@/content/types";
import { Contact } from "@/features/contact/contact";
import { ServicesAccordion } from "@/features/services/services";
import { cn } from "@/lib/cn";
import { block, monoLabel, pageHead, side, sideBody, sideLead, sideTitle, wrap } from "@/lib/classes";
import { usePageTitle } from "@/lib/use-page-title";

const desk = findProject("care").images[0] as Image;

// Simple Icons has no Spline mark, so it gets a plain cube.
const LOGOS: Record<Tool["name"], typeof SiFigma> = { Figma: SiFigma, React: SiReact, Framer: SiFramer, Claude: SiClaude, Spline: PiCube };

const BENTO = ["bg-ink text-white", "col-[2/4] bg-accent text-white", "col-[1/3] row-[2]"];
const bentoCard = "flex min-h-[290px] flex-col justify-between gap-8 rounded-card bg-surface p-8 to-760:min-h-[220px] to-760:[grid-column:auto] to-760:[grid-row:auto]";

function Rows({ items, className }: { items: { title: string; where: string; period: string }[]; className?: string }) {
  return (
    <ul className={cn("mt-8", className)}>
      {items.map((r) => (
        <li key={r.title + r.where} className="flex items-center justify-between gap-4 border-b border-line py-4" data-appear>
          <h3 className="font-display text-[length:clamp(1.3rem,1.9vw,1.625rem)] leading-[1.2] font-medium tracking-[-0.02em] uppercase">{r.title}</h3>
          <p className="grid text-right text-sm">
            <b className="text-accent">{r.where}</b>
            <span className={cn(monoLabel, "text-muted")}>{r.period}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

export function AboutPage() {
  usePageTitle("About");
  return (
    <>
      <section aria-labelledby="about-title" className={cn(pageHead, wrap, "grid grid-cols-[minmax(0,1fr)_var(--cw)] items-start gap-16 to-760:grid-cols-1")}>
        <div>
          <H1 id="about-title" data-appear>
            About me
          </H1>
          <p className="mt-4 font-display text-[length:clamp(1.5rem,2.2vw,2rem)] leading-[1.3] tracking-[-0.02em] text-text uppercase" data-appear>
            {profile.name}
          </p>
          <Lead data-appear>{about.intro}</Lead>
          {about.paragraphs.map((t) => (
            <Lead key={t.slice(0, 20)} data-appear>
              {t}
            </Lead>
          ))}
          <div data-appear>
            <Socials className="mt-8" />
          </div>
        </div>
        <img src={aboutPortrait.src} width={aboutPortrait.w} height={aboutPortrait.h} alt={aboutPortrait.alt} className="aspect-[340/476] w-full rounded-card object-cover" data-appear />
      </section>

      <ServicesAccordion />

      <section aria-labelledby="journey-title" className={block}>
        <div className={cn(wrap, side)}>
          <H2 id="journey-title" className={sideTitle} data-appear>
            My journey in design
          </H2>
          <Lead className={sideLead} data-appear>
            Five years across consultancy, agency and in-house teams, from leading designers at Cognizant to designing and building pharma tools at Strides.
          </Lead>
          <Rows className={sideBody} items={experience.map((e) => ({ title: e.role, where: e.company, period: e.period }))} />
        </div>
      </section>

      <section aria-labelledby="edu-title" className={block}>
        <div className={cn(wrap, side)}>
          <H2 id="edu-title" className={sideTitle} data-appear>
            Education
          </H2>
          <div className={sideBody}>
            <Rows items={education.map((e) => ({ title: e.title, where: e.school, period: e.period }))} />
            <Lead className="mt-8 text-base" data-appear>
              <b>Certifications:</b> {certifications.join(", ")}.
            </Lead>
          </div>
        </div>
      </section>

      <section aria-labelledby="stack-title" className={block}>
        <div className={cn(wrap, side)}>
          <H2 id="stack-title" className={sideTitle} data-appear>
            My tech stack
          </H2>
          <Lead className={sideLead} data-appear>
            The tools I reach for every week, from the first frame to the shipped component.
          </Lead>
          <ul className={sideBody}>
            {stack.map((t) => {
              const Logo = LOGOS[t.name];
              return (
                <li key={t.name} className="grid grid-cols-[44px_1fr] items-center gap-4 border-b border-line py-4" data-appear>
                  <span aria-hidden="true" className="grid size-11 place-items-center rounded-ui bg-surface text-text">
                    <Logo size={22} />
                  </span>
                  <span>
                    <b className="block">{t.name}</b>
                    <small className="block text-sm text-muted">{t.body}</small>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="how-title" className={block}>
        <div className={wrap}>
          <header className="mb-12">
            <H2 id="how-title" data-appear>
              How I work
            </H2>
            <Lead data-appear>Research, design and code, done by the same person, so nothing gets lost between them.</Lead>
          </header>
          <ol className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-4 to-760:grid-cols-1">
            {process.map((p, i) => (
              <li key={p.title} className={cn(bentoCard, BENTO[i])} data-appear>
                <span className="font-display text-[length:clamp(2.75rem,4vw,3.75rem)] leading-none font-medium tracking-[-0.05em]">{String(i + 1).padStart(2, "0")}.</span>
                <h3 className="mb-2 font-display text-[length:clamp(1.5rem,2vw,1.75rem)] leading-[1.2] font-medium tracking-[-0.02em] uppercase">{p.title}</h3>
                <p className="text-sm">{p.body}</p>
              </li>
            ))}
            <li className={cn(bentoCard, "col-[3] row-[2] overflow-hidden p-0")} data-appear aria-hidden="true">
              <img src={desk.src} width={desk.w} height={desk.h} alt="" loading="lazy" className="size-full object-cover" />
            </li>
          </ol>
        </div>
      </section>

      <Contact />
    </>
  );
}
