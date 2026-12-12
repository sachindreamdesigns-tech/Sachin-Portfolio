import { useLayoutEffect, useRef } from "react";
import { gsap, MOTION, SplitText, useGSAP } from "../anim.js";

// A display heading set as large as the line allows: the text is measured once at 100px,
// then scaled so it fills the width of its container exactly.
// Its letters rise out of a mask one after another when it scrolls into view (reveal="scroll"),
// or wait for the caller's own timeline (reveal="none": the hero).
export function Fit({ as: Tag = "h2", text, id, className = "", reveal = "scroll" }) {
  const box = useRef(null);
  const inner = useRef(null);
  const line = useRef(null);

  useGSAP(() => {
    const split = SplitText.create(line.current, { type: "chars", mask: "chars", charsClass: "char" });
    if (reveal !== "scroll") return () => split.revert();
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.from(split.chars, {
        yPercent: 110, rotate: 6, duration: 1.1, stagger: { each: 0.03 },
        scrollTrigger: { trigger: box.current, start: "top 88%", once: true },
      });
    });
    return () => { mm.revert(); split.revert(); };
  }, { dependencies: [text], scope: box });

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
    <Tag id={id} ref={box} className={`fit ${className}`}>
      <span ref={inner} className="fit__in"><span ref={line} className="fit__line">{text}</span></span>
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

// The image inside a frame drifts against the scroll: it moves slower than the page (scrubbed, so linear).
export function Parallax({ range = 90, className = "", children }) {
  const ref = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.fromTo(ref.current, { y: -range / 2 }, {
        y: range / 2, ease: "none",
        scrollTrigger: { trigger: ref.current.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
    return () => mm.revert();
  }, { scope: ref });
  return <div ref={ref} className={`par ${className}`}>{children}</div>;
}

// Magnetic pull: the element leans a little towards the pointer, and springs back when it leaves.
export function useMagnet(ref, strength = 0.25) {
  useGSAP(() => {
    const el = ref.current;
    if (!el || !matchMedia(`${MOTION} and (hover: hover) and (pointer: fine)`).matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * strength);
      y((e.clientY - r.top - r.height / 2) * strength);
    };
    const leave = () => { x(0); y(0); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, { scope: ref });
}
