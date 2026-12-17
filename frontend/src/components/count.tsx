import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/motion";

interface CountProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

// A number that counts up from zero the first time it scrolls into view.
// Screen readers and reduced motion get the final value straight away.
export function Count({ value, prefix = "", suffix = "", className }: CountProps) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const n = { v: 0 };
        el.textContent = `${prefix}0${suffix}`;
        gsap.to(n, {
          v: value,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(n.v)}${suffix}`;
          },
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
        return () => {
          el.textContent = `${prefix}${value}${suffix}`;
        };
      });
      return () => mm.revert();
    },
    { dependencies: [value] },
  );
  return (
    <span className={className}>
      <span className="sr-only">
        {prefix}
        {value}
        {suffix}
      </span>
      <span ref={ref} aria-hidden="true">
        {prefix}
        {value}
        {suffix}
      </span>
    </span>
  );
}
