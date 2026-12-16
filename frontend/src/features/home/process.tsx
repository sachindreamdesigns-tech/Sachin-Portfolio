import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { H2, Lead } from "@/components/heading";
import { processStops } from "@/content/home";
import type { ProcessStop } from "@/content/types";
import { cn } from "@/lib/cn";
import { block, monoLabel, wrap } from "@/lib/classes";
import { gsap, MOTION } from "@/lib/motion";

// One wavy line through five stops. The line is drawn in a 1360 × 300 box and the stops,
// labels and dot are laid over it in percentages, so everything scales together.
const W = 1360;
const H = 300;
const D = "M60,90 C215,90 215,222 370,222 C525,222 525,90 680,90 C835,90 835,222 990,222 C1145,222 1145,90 1300,90";
const STOPS: [number, number][] = [[60, 90], [370, 222], [680, 90], [990, 222], [1300, 90]];
const pct = ([x, y]: [number, number]) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });
const KEYS: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 };

export function Process() {
  const path = useRef<SVGPathElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [len, setLen] = useState(1);
  const [t, setT] = useState(0.25); // position along the line, 0–1; starts on stop 02 as in the template
  const [drag, setDrag] = useState(false);
  const tween = useRef<gsap.core.Tween | null>(null);
  // Points along the line: they place the dot, and find the nearest spot to the pointer while dragging.
  const [samples, setSamples] = useState<[number, number, number][]>([]);
  const n = processStops.length;
  const active = Math.round(t * (n - 1));
  const s = processStops[active] as ProcessStop;

  useLayoutEffect(() => {
    const p = path.current;
    if (!p) return;
    const L = p.getTotalLength();
    setLen(L);
    setSamples(
      Array.from({ length: 241 }, (_, i) => {
        const q = p.getPointAtLength((L * i) / 240);
        return [q.x, q.y, i / 240];
      }),
    );
  }, []);

  const pointAt = (v: number): [number, number] => {
    const k = v * 240;
    const a = samples[Math.floor(k)];
    const b = samples[Math.min(240, Math.ceil(k))];
    if (!a || !b) return STOPS[1] as [number, number];
    const f = k - Math.floor(k);
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  };

  const goTo = (v: number) => {
    tween.current?.kill();
    if (!matchMedia(MOTION).matches) return setT(v);
    const o = { v: t };
    tween.current = gsap.to(o, { v, duration: 0.8, ease: "power3.inOut", onUpdate: () => setT(o.v) });
  };
  const snap = (v: number) => goTo(Math.round(v * (n - 1)) / (n - 1));

  // Drag: follow the nearest point on the line, then settle on the closest stop.
  const nearest = (e: PointerEvent) => {
    const r = (box.current as HTMLDivElement).getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W;
    const y = ((e.clientY - r.top) / r.height) * H;
    let best = 0;
    let bd = Infinity;
    for (const [px, py, v] of samples) {
      const d = (px - x) ** 2 + (py - y) ** 2;
      if (d < bd) {
        bd = d;
        best = v;
      }
    }
    return best;
  };
  const onDown = (e: PointerEvent<HTMLSpanElement>) => {
    e.preventDefault();
    tween.current?.kill();
    setDrag(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (drag) setT(nearest(e));
  };
  const onUp = () => {
    if (!drag) return;
    setDrag(false);
    snap(t);
  };

  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "Home" ? -n : e.key === "End" ? n : KEYS[e.key];
    if (d === undefined) return;
    e.preventDefault();
    goTo(Math.min(n - 1, Math.max(0, active + d)) / (n - 1));
  };

  useEffect(() => () => void tween.current?.kill(), []);

  const dot = pointAt(t);
  const num = String(active + 1).padStart(2, "0");

  return (
    <section id="process" aria-labelledby="process-title" className={block}>
      <div className={wrap}>
        <header className="mb-16 grid grid-cols-[minmax(0,1fr)_minmax(0,28em)] items-end gap-8 to-860:grid-cols-1">
          <H2 id="process-title" data-appear>
            How a project runs
          </H2>
          <Lead className="m-0 [[data-lead]+&]:m-0" data-appear>
            The same route for every project, so you always know where we are. Drag the dot along the line.
          </Lead>
        </header>

        <div ref={box} data-appear onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} className="relative aspect-[1360/300] select-none">
          <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
            <path ref={path} d={D} className="fill-none stroke-border stroke-[2.5] [stroke-dasharray:3_9] [stroke-linecap:round]" />
            <path d={D} className="fill-none stroke-accent stroke-[3.5] [stroke-linecap:round]" style={{ strokeDasharray: len, strokeDashoffset: len * (1 - t) }} />
          </svg>
          {STOPS.map((p, i) => (
            <button
              key={i}
              type="button"
              style={pct(p)}
              onClick={() => goTo(i / (n - 1))}
              aria-label={`Stop ${i + 1}: ${processStops[i]?.title}`}
              aria-pressed={i === active}
              className={cn(
                "group absolute size-11 -translate-1/2 cursor-pointer border-0 bg-transparent p-0",
                "before:absolute before:inset-[13px] before:rounded-full before:border-2 before:border-accent before:bg-bg before:[transition:background-color_350ms_var(--ease-out),scale_350ms_var(--ease-out)] hover:before:[scale:1.3]",
                i <= active && "before:bg-accent",
              )}
            >
              <span
                className={cn(
                  monoLabel,
                  "absolute left-1/2 -translate-x-1/2 leading-none whitespace-nowrap [transition:color_300ms_var(--ease-out)] group-hover:text-text to-640:hidden",
                  p[1] > 150 ? "top-[calc(100%+16px)]" : "bottom-[calc(100%+16px)]",
                  i === active ? "text-text" : "text-muted",
                )}
              >
                {String(i + 1).padStart(2, "0")} {processStops[i]?.short}
              </span>
            </button>
          ))}
          <span
            role="slider"
            tabIndex={0}
            style={pct(dot)}
            onPointerDown={onDown}
            onKeyDown={onKey}
            aria-label="Process stop"
            aria-valuemin={1}
            aria-valuemax={n}
            aria-valuenow={active + 1}
            aria-valuetext={`${num} ${s.title}`}
            className={cn(
              "absolute z-2 grid size-16 -translate-1/2 touch-none place-items-center rounded-full bg-accent font-sans text-sm leading-none font-semibold text-white to-640:size-11 to-640:text-xs",
              "[transition:scale_300ms_var(--ease-out),box-shadow_300ms_var(--ease-out)]",
              drag ? "cursor-grabbing shadow-[0_0_0_14px_rgb(94_103_230/0.14)] [scale:1.12]" : "cursor-grab shadow-[0_0_0_7px_rgb(94_103_230/0.18)] hover:[scale:1.06]",
            )}
          >
            Me
          </span>
        </div>

        <div key={active} aria-live="polite" className="mt-16 grid grid-cols-[auto_minmax(0,1fr)_minmax(0,1.4fr)] items-start gap-12 border-t border-line pt-8 to-860:grid-cols-[auto_minmax(0,1fr)]">
          <p aria-hidden="true" className="animate-proc-in font-display text-[length:clamp(4rem,9vw,8rem)] leading-[0.82] font-medium tracking-[-0.05em] text-accent">
            {num}
          </p>
          <div className="[animation:proc-in_420ms_var(--ease-out)_40ms_both]">
            <p className="font-sans text-sm leading-[1.2] font-medium text-accent">
              Stop {num} ▪ {s.label}
            </p>
            <h3 className="mt-2 font-display text-2xl leading-[1.1] font-medium tracking-[-0.02em] uppercase">{s.title}</h3>
          </div>
          <div className="[animation:proc-in_420ms_var(--ease-out)_80ms_both] to-860:[grid-column:1/-1]">
            <p className="max-w-[34em] text-lg">{s.body}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.tags.map((g) => (
                <li key={g} className="rounded-full border border-border px-[14px] py-[6px] text-sm">
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
