import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Tag } from "@/components/tag";
import type { Project } from "@/content/types";
import { gsap, MOTION, useGSAP } from "@/lib/motion";

// Project cards that stick under the nav; each one shrinks back as the next slides over it.
export function Stack({ items }: { items: Project[] }) {
  const root = useRef<HTMLUListElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]", root.current);
        cards.slice(0, -1).forEach((card, i) => {
          gsap.to(card.firstElementChild, {
            scale: 0.8,
            ease: "none",
            scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 12%", scrub: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <ul ref={root} className="mt-12 grid gap-16">
      {items.map((p, i) => (
        <li key={p.slug} data-stack-card className="sticky top-[calc(var(--nav-h)+12px)] print:static">
          <Link
            to="/projects/$slug"
            params={{ slug: p.slug }}
            data-cursor="view"
            style={{ viewTransitionName: `shot-${p.slug}` }}
            className="group relative grid h-[min(747px,calc(100svh-var(--nav-h)-40px))] origin-[50%_0] place-items-center overflow-hidden rounded-card bg-photo text-white after:absolute after:inset-0 after:bg-[linear-gradient(rgb(0_0_0/0.25),rgb(0_0_0/0.55))]"
          >
            <img
              src={p.images[0]?.src}
              width={p.images[0]?.w}
              height={p.images[0]?.h}
              alt=""
              loading={i ? "lazy" : undefined}
              className="absolute inset-0 size-full object-cover [transition:scale_900ms_var(--ease-out)] group-hover:[scale:1.04]"
            />
            <span className="relative z-1 grid max-w-[44rem] justify-items-center gap-3 p-6 text-center">
              <Tag solid>{p.sector}</Tag>
              <span className="font-display text-[length:clamp(2.25rem,4.2vw,3.75rem)] leading-[1.1] font-medium tracking-[-0.05em] uppercase">{p.title}</span>
              <span className="max-w-[36em] text-sm opacity-90">{p.summary}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
