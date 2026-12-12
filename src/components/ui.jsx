import { useLayoutEffect, useRef } from "react";
import { reducedMotion, useFrame } from "../motion.jsx";

// A display heading set as large as the line allows: the text is measured once at 100px,
// then scaled so it fills the width of its container exactly. It rises out of its baseline when it comes into view.
export function Fit({ as: Tag = "h2", text, id, className = "" }) {
  const box = useRef(null);
  const inner = useRef(null);
  useLayoutEffect(() => {
    const fit = () => {
      const el = inner.current;
      if (!el || !box.current) return;
      el.style.fontSize = "100px";
      const w = el.scrollWidth;
      if (w) el.style.fontSize = `${((100 * box.current.clientWidth) / w) * 0.995}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(() => fit());
    ro.observe(box.current);
    return () => ro.disconnect();
  }, [text]);
  return (
    <Tag id={id} ref={box} className={`fit ${className}`} data-reveal>
      <span ref={inner} className="fit__in"><span className="fit__line">{text}</span></span>
    </Tag>
  );
}

// A label whose letters roll up to a second copy on hover, one after another.
export function Roll({ text }) {
  return (
    <span className="roll">
      <span className="sr-only">{text}</span>
      <span className="roll__in" aria-hidden="true">
        {[...text].map((c, i) => {
          const ch = c === " " ? " " : c;
          return <span key={i} style={{ "--i": i }} data-c={ch}>{ch}</span>;
        })}
      </span>
    </span>
  );
}

export const Label = ({ children, as: Tag = "p", id }) => <Tag id={id} className="label">[ {children} ]</Tag>;

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
      <path d="M3 9 9 3M4 3h5v5" />
    </svg>
  );
}

// The image inside a frame drifts against the scroll: it moves slower than the page.
export function Parallax({ range = 90, className = "", children }) {
  const ref = useRef(null);
  useFrame(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    const r = el.parentElement.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) return;
    const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
    el.style.setProperty("--py", `${((p - 0.5) * range).toFixed(1)}px`);
  });
  return <div ref={ref} className={`par ${className}`}>{children}</div>;
}
