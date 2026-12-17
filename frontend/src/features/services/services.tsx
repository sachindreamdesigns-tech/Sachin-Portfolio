import { useRef } from "react";
import { CheckList } from "@/components/check-list";
import { H2, Lead } from "@/components/heading";
import { NumberedAccordion } from "@/components/numbered-accordion";
import { services } from "@/content/home";
import { cn } from "@/lib/cn";
import { block, side, sideBody, sideLead, sideTitle, wrap } from "@/lib/classes";
import { gsap, MOTION, ScrollTrigger, useGSAP } from "@/lib/motion";

const LEAD = "As a product designer who also writes the code, I take a product from research to the React that ships it.";

// "What I can do" on the home page: every service is open, and scrolling writes it in. The title
// fills from faint to full colour, its rule draws across and the skills slide in.
export function ServicesList() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap.utils.toArray<HTMLElement>("[data-svc]", root.current).forEach((row) => {
          const st = { trigger: row, start: "top 88%", end: "top 52%", scrub: 0.5 };
          gsap.fromTo(row.querySelector("[data-svc-title]"), { backgroundPositionX: "100%" }, { backgroundPositionX: "0%", ease: "none", scrollTrigger: st });
          gsap.fromTo(row.querySelector("[data-svc-rule]"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: st });
          gsap.fromTo(
            row.querySelectorAll("[data-svc-items] li"),
            { opacity: 0, x: -14 },
            {
              opacity: 1,
              x: 0,
              duration: 0.5,
              stagger: 0.06,
              ease: "power2.out",
              scrollTrigger: { trigger: row, start: "top 70%", toggleActions: "play none none reverse" },
            },
          );
          // The row in the reading line gets an accent number.
          ScrollTrigger.create({ trigger: row, start: "top 60%", end: "bottom 40%", toggleClass: { targets: row, className: "is-on" } });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="services" ref={root} aria-labelledby="services-title" className="grid min-h-svh content-center py-16 to-999:min-h-0 print:min-h-0">
      <div className={wrap}>
        <H2 id="services-title" className="max-w-[600px]" data-appear>
          What I can do for you
        </H2>
        <Lead className="max-w-[470px] to-999:max-w-[40rem]" data-appear>
          {LEAD}
        </Lead>
        <ol className="mt-8 max-w-[560px]">
          {services.map((s, i) => (
            <li key={s.title} data-svc className="group relative grid grid-cols-[3.2rem_minmax(0,1fr)] gap-x-3 pt-4 pb-6">
              <span aria-hidden="true" className="row-[1] pt-[0.55em] font-mono text-xs leading-none font-medium tracking-[0.04em] text-muted uppercase [transition:color_300ms_var(--ease-out)] group-[.is-on]:text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                data-svc-title
                className="col-[2] bg-[linear-gradient(90deg,var(--text)_50%,color-mix(in_srgb,var(--text)_22%,transparent)_50%)] bg-[length:200%_100%] bg-clip-text font-display text-[length:clamp(2rem,3.2vw,2.75rem)] leading-[1.1] font-medium tracking-[-0.05em] text-transparent uppercase [transition:translate_350ms_var(--ease-out)] group-hover:[translate:6px_0]"
              >
                {s.title}
              </h3>
              <ul data-svc-items className="col-[2] mt-3 flex flex-wrap gap-2">
                {s.items.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-line px-3 py-[5px] text-sm text-muted [transition:border-color_250ms_var(--ease-out),color_250ms_var(--ease-out)] group-hover:border-accent group-hover:text-text"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <span data-svc-rule aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left bg-border" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// The About page keeps the services as an accordion.
export function ServicesAccordion() {
  return (
    <section id="what-i-do" aria-labelledby="what-i-do-title" className={block}>
      <div className={cn(wrap, side)}>
        <H2 id="what-i-do-title" className={sideTitle} data-appear>
          What I can do for you
        </H2>
        <Lead className={sideLead} data-appear>
          {LEAD}
        </Lead>
        <div className={sideBody} data-appear>
          <NumberedAccordion className="mt-12" items={services.map((s) => ({ title: s.title, body: <CheckList items={s.items} /> }))} />
        </div>
      </div>
    </section>
  );
}
