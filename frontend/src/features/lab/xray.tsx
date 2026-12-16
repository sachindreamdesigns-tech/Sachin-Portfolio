import { useEffect, useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

// Detail A: a product screen as it looks in the design file. Wherever the lens goes,
// you see the React that ships it. The lens follows the pointer, or the arrow keys.
type Token = [kind: "t" | "c" | "a" | "p" | "s" | "k" | "m" | "x", text: string] | ["n"] | ["i"];
const CODE: Token[] = [
  ["t", "<"], ["c", "Card"], ["a", " status"], ["p", "="], ["s", '"review"'], ["t", ">"], ["n"],
  ["i"], ["t", "<"], ["c", "Header"], ["a", " id"], ["p", "="], ["s", '"DV-2041"'], ["t", " />"], ["n"],
  ["i"], ["t", "<"], ["c", "Progress"], ["a", " value"], ["p", "={"], ["k", "0.68"], ["p", "}"], ["t", " />"], ["n"],
  ["i"], ["t", "<"], ["c", "Field"], ["a", " label"], ["p", "="], ["s", '"Root cause"'], ["t", " />"], ["n"],
  ["i"], ["t", "<"], ["c", "Field"], ["a", " label"], ["p", "="], ["s", '"CAPA owner"'], ["t", " />"], ["n"],
  ["i"], ["m", "{/* every edit is signed */}"], ["n"],
  ["i"], ["t", "<"], ["c", "Button"], ["a", " variant"], ["p", "="], ["s", '"primary"'], ["n"],
  ["i"], ["i"], ["a", "onClick"], ["p", "={"], ["k", "signAndSubmit"], ["p", "}"], ["t", ">"], ["n"],
  ["i"], ["i"], ["x", "Sign and submit"], ["n"],
  ["i"], ["t", "</"], ["c", "Button"], ["t", ">"], ["n"],
  ["t", "</"], ["c", "Card"], ["t", ">"],
];

const accentCode = "text-[color-mix(in_oklch,var(--mark)_70%,var(--on-text))]";
const STYLE = { t: "opacity-70", p: "opacity-70", c: "font-bold", s: accentCode, k: accentCode, m: "italic opacity-60", a: "", x: "" };

function Code() {
  const lines: ReactNode[][] = [[]];
  CODE.forEach((tok, i) => {
    const line = lines[lines.length - 1] as ReactNode[];
    if (tok[0] === "n") lines.push([]);
    else if (tok[0] === "i") line.push(<span key={i} className="inline-block w-[2ch]" />);
    else
      line.push(
        <span key={i} className={STYLE[tok[0]]}>
          {tok[1]}
        </span>,
      );
  });
  return (
    <pre className="m-0 flex h-full flex-col justify-between font-mono text-[length:clamp(0.75rem,0.55rem+0.75vw,1.15rem)] leading-[1.4] font-normal whitespace-pre">
      {lines.map((l, i) => (
        <span key={i} className="block">
          {l}
        </span>
      ))}
    </pre>
  );
}

const clamp = (v: number) => Math.min(0.95, Math.max(0.05, v));
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const caption = "block text-sm text-muted [font-stretch:75%]";
const STEPS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

export function Xray() {
  const box = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0.3, y: 0.5 });
  const timers = useRef<number[]>([]);

  const place = ({ x, y }: { x: number; y: number }) => {
    pos.current = { x: clamp(x), y: clamp(y) };
    box.current?.style.setProperty("--x", `${(pos.current.x * 100).toFixed(2)}%`);
    box.current?.style.setProperty("--y", `${(pos.current.y * 100).toFixed(2)}%`);
  };

  // The first time it scrolls into view, the lens sweeps across the card once, to show it can be moved.
  // Any pointer or key input stops the sweep.
  const stopDemo = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    delete box.current?.dataset.demo;
  };
  useEffect(() => {
    const el = box.current;
    place(pos.current);
    if (!el || reducedMotion()) return;
    const path = [[0.72, 0.28], [0.62, 0.78], [0.3, 0.5]] as const;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        el.dataset.demo = "";
        path.forEach(([x, y], i) => timers.current.push(window.setTimeout(() => place({ x, y }), 300 + i * 950)));
        timers.current.push(window.setTimeout(stopDemo, 300 + path.length * 950));
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stopDemo();
    };
  }, []);

  const onPointer = (e: PointerEvent) => {
    if (timers.current.length) stopDemo();
    const b = (box.current as HTMLDivElement).getBoundingClientRect();
    place({ x: (e.clientX - b.left) / b.width, y: (e.clientY - b.top) / b.height });
  };

  const onKey = (e: KeyboardEvent) => {
    if (timers.current.length) stopDemo();
    const d = STEPS[e.key];
    if (!d) return;
    e.preventDefault();
    const step = e.shiftKey ? 0.15 : 0.05;
    place({ x: pos.current.x + d[0] * step, y: pos.current.y + d[1] * step });
  };

  return (
    <figure className="grid gap-3">
      <div
        ref={box}
        tabIndex={0}
        onPointerMove={onPointer}
        onKeyDown={onKey}
        role="img"
        aria-label="A deviation investigation card in the design file. A round lens shows the React code that builds whatever it is over. Use the arrow keys to move it."
        className={cn(
          "group relative aspect-[5/4] touch-pan-y overflow-hidden rounded-ui bg-surface [--r:clamp(64px,9vw,104px)] [--x:30%] [--y:50%]",
          "[transition:--x_160ms_var(--ease-out),--y_160ms_var(--ease-out)] data-demo:[transition:--x_900ms_cubic-bezier(0.65,0,0.35,1),--y_900ms_cubic-bezier(0.65,0,0.35,1)]",
        )}
      >
        <div aria-hidden="true" className="absolute inset-0 grid content-start gap-4 p-[clamp(16px,3vw,32px)]">
          <p className="text-sm text-muted [font-stretch:75%]">Investigation, frame 12</p>
          <div className="grid gap-3 border border-border bg-bg p-6">
            <div className="flex items-start justify-between">
              <div>
                <small className={caption}>Deviation</small>
                <b className="text-lg tabular-nums">DV-2041</b>
              </div>
              <span className="rounded-ui border border-border px-2 py-[2px] text-sm">In review</span>
            </div>
            <div className="h-1.5 bg-line">
              <i className="block h-full w-[68%] bg-text" />
            </div>
            <p className="-mt-2 flex justify-between text-sm text-muted tabular-nums">
              <span>Investigation</span>
              <span>68%</span>
            </p>
            <div className="border border-border px-3 py-2">
              <small className={caption}>Root cause</small>
              <span>Seal integrity, line 4</span>
            </div>
            <div className="border border-border px-3 py-2">
              <small className={caption}>CAPA owner</small>
              <span>R. Menon</span>
            </div>
            <div className="grid gap-1">
              <span className="grid min-h-11 place-items-center bg-text font-semibold text-on-text">Sign and submit</span>
              <span className="justify-self-center text-sm text-mark [font-stretch:75%]">Button, primary: 100% × 44</span>
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-text px-[clamp(24px,4vw,48px)] pt-[calc(clamp(16px,3vw,32px)+2.6em)] pb-[clamp(24px,4vw,48px)] text-on-text [clip-path:circle(var(--r)_at_var(--x)_var(--y))]"
        >
          <Code />
        </div>
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-(--y) left-(--x) h-[calc(var(--r)*2)] w-[calc(var(--r)*2)] -translate-1/2 rounded-full border-2 border-mark [transition:scale_220ms_var(--ease-out)] group-hover:[scale:1.06] group-focus-visible:[scale:1.06]",
            "after:absolute after:right-[-6px] after:bottom-[2px] after:grid after:size-[26px] after:place-items-center after:rounded-full after:border-2 after:border-mark after:bg-bg after:text-[0.8rem] after:font-bold after:text-mark after:content-['A']",
          )}
        />
      </div>
      <figcaption>
        <b>Detail A.</b> Move the pointer over the screen, or focus it and use the arrow keys. The card is an illustration based on my pharma work, not a real record.
      </figcaption>
    </figure>
  );
}
