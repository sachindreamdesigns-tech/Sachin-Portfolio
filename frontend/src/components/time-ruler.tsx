import { useRef } from "react";
import { experience } from "@/content/career";
import { cn } from "@/lib/cn";
import { monoLabel } from "@/lib/classes";
import { gsap, MOTION, useGSAP } from "@/lib/motion";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Months since year 0, from "Aug 2021".
function monthOf(label: string) {
  const [m = "", y = ""] = label.split(" ");
  return Number(y) * 12 + MONTHS.indexOf(m);
}

// Periods read "Aug 2021 – Dec 2023" or "Dec 2025 – now". A job counts its whole last month,
// trimmed where the next one starts, so handovers don't overlap. Oldest first.
export function careerSpans() {
  const today = new Date();
  const now = today.getFullYear() * 12 + today.getMonth() + 1;
  const jobs = [...experience].reverse().map((job) => {
    const [from = "", to = "now"] = job.period.split(" – ");
    const current = to === "now";
    return { job, current, start: monthOf(from), end: current ? now : monthOf(to) + 1 };
  });
  const spans = jobs.map((s, i) => ({ ...s, end: Math.min(s.end, jobs[i + 1]?.start ?? now) }));
  return { spans, first: spans[0]?.start ?? now, now };
}

// The career drawn to scale, with a tick every January. It repeats what the list next to it says,
// so screen readers skip it.
export function TimeRuler({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const { spans, first, now } = careerSpans();
  const at = (month: number) => ((month - first) / (now - first)) * 100;
  const years: number[] = [];
  for (let y = Math.floor(first / 12) + 1; y * 12 < now; y++) years.push(y);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap.from("[data-bar]", {
          scaleX: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.2,
          scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden="true" className={cn("relative h-12", className)}>
      <span className="absolute inset-x-0 top-[3px] h-px bg-current/20" />
      {years.map((y) => (
        <span key={y} className="absolute top-0 grid -translate-x-1/2 justify-items-center gap-3" style={{ left: `${at(y * 12)}%` }}>
          <span className="h-3.5 w-px bg-current/30" />
          <span className={cn(monoLabel, "opacity-60 tabular-nums")}>{y}</span>
        </span>
      ))}
      {spans.map((s) => (
        <span
          key={s.job.company}
          data-bar
          className={cn("absolute top-0 h-[7px] origin-left rounded-full", s.current ? "bg-accent" : "bg-current/50")}
          style={{ left: `${at(s.start)}%`, width: `calc(${at(s.end) - at(s.start)}% - 4px)` }}
        />
      ))}
    </div>
  );
}
