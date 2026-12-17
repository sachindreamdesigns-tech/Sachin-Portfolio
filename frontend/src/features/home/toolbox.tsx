import { useEffect, useRef } from "react";
import { H2 } from "@/components/heading";
import { toolbox } from "@/content/home";
import type { Bubble } from "@/content/types";
import { cn } from "@/lib/cn";
import { wrap } from "@/lib/classes";
import { MOTION } from "@/lib/motion";
import { runToolbox } from "./toolbox-physics";

const LOOKS: Record<Bubble["look"], string> = {
  fill: "bg-ink text-white",
  light: "bg-white text-ink",
  lime: "bg-fw-lime text-lime-ink",
  ring: "border-2 border-white text-white",
};

export function Toolbox() {
  const arena = useRef<HTMLDivElement>(null);
  const els = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const box = arena.current;
    if (!box) return;
    return runToolbox(box, els.current, toolbox.map((t) => t.size), !matchMedia(MOTION).matches);
  }, []);

  return (
    <section id="toolbox" aria-labelledby="toolbox-title" className="mt-section overflow-hidden bg-accent pt-section text-white">
      <div className={wrap}>
        <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <H2 id="toolbox-title" className="max-w-[12em] text-white" data-appear>
            What I bring to a project
          </H2>
          <p className="flex items-center gap-2 text-sm" data-appear>
            <i aria-hidden="true" className="size-2 rounded-full bg-fw-lime" /> Toolbox. Pick one up and throw it.
          </p>
        </header>
        <ul className="sr-only">
          {toolbox.map((t) => (
            <li key={t.name}>{t.name}</li>
          ))}
        </ul>
        <div ref={arena} aria-hidden="true" className="relative mt-8 h-[clamp(440px,46vw,600px)]">
          {toolbox.map((t, i) => (
            <span
              key={t.name}
              ref={(el) => {
                if (el) els.current[i] = el;
              }}
              className={cn(
                "absolute top-0 left-0 grid h-[var(--d,120px)] w-[var(--d,120px)] cursor-grab touch-none place-items-center rounded-full p-[calc(var(--d,120px)*0.12)] text-center select-none will-change-transform",
                "font-sans text-[length:max(12px,calc(var(--d,120px)*0.105))] leading-[1.1] font-semibold tracking-[-0.01em] [transform:translate3d(0,-200%,0)]",
                "data-drag:z-2 data-drag:cursor-grabbing motion-reduce:cursor-default",
                LOOKS[t.look],
              )}
            >
              {t.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
