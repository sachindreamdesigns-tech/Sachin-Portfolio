import { useId, useRef, useState } from "react";
import { FaHand } from "react-icons/fa6";
import { PiCaretDown, PiCheckCircle } from "react-icons/pi";
import { gsap, MOTION, useGSAP } from "../anim.js";

// Link text that slides up to a second copy on hover.
export function RollText({ text }) {
  return (
    <span className="rt">
      <span className="rt__a">{text}</span>
      <span className="rt__b" aria-hidden="true">{text}</span>
    </span>
  );
}

// A number that counts up from zero the first time it scrolls into view.
// Screen readers and reduced motion get the final value straight away.
export function Count({ value, prefix = "", suffix = "", className = "" }) {
  const ref = useRef(null);
  useGSAP(() => {
    const el = ref.current;
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const n = { v: 0 };
      el.textContent = `${prefix}0${suffix}`;
      gsap.to(n, {
        v: value, duration: 2, ease: "power2.out",
        onUpdate: () => { el.textContent = `${prefix}${Math.round(n.v)}${suffix}`; },
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
      return () => { el.textContent = `${prefix}${value}${suffix}`; };
    });
    return () => mm.revert();
  }, { dependencies: [value] });
  return (
    <span className={className}>
      <span className="sr-only">{prefix}{value}{suffix}</span>
      <span ref={ref} aria-hidden="true">{prefix}{value}{suffix}</span>
    </span>
  );
}

// Rows that open one at a time. The open row turns the accent colour and its panel grows to fit.
export function Accordion({ items, className = "", numberStyle = "inline" }) {
  const [open, setOpen] = useState(-1);
  const base = useId();
  return (
    <div className={`acc acc--${numberStyle} ${className}`}>
      {items.map((it, i) => {
        const on = open === i;
        return (
          <div className={`acc__item ${on ? "is-open" : ""}`} key={it.title}>
            <h3 className="acc__head">
              <button type="button" aria-expanded={on} aria-controls={`${base}-${i}`} id={`${base}-h${i}`} onClick={() => setOpen(on ? -1 : i)}>
                {numberStyle === "split"
                  ? <><span className="acc__n">{i + 1}.</span><span className="acc__t">{it.title}</span></>
                  : <span className="acc__t">{i + 1}. {it.title}</span>}
                <PiCaretDown className="chev" size={22} aria-hidden="true" />
              </button>
            </h3>
            <div className="acc__panel" id={`${base}-${i}`} role="region" aria-labelledby={`${base}-h${i}`} inert={!on}>
              <div className="acc__inner">{it.body}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CheckList({ items }) {
  return (
    <ul className="checks">
      {items.map((t) => <li key={t}><PiCheckCircle className="check" size={20} aria-hidden="true" />{t}</li>)}
    </ul>
  );
}

// The round accent badge that turns over between "Hi" and a waving hand.
export function HiBubble({ className = "" }) {
  return (
    <span className={`hi ${className}`} aria-hidden="true">
      <span className="hi__in">
        <span className="hi__face">Hi</span>
        <span className="hi__face hi__face--back"><FaHand aria-hidden="true" /></span>
      </span>
    </span>
  );
}

export const Tag = ({ children, solid }) => <span className={`tag ${solid ? "tag--solid" : ""}`}>{children}</span>;
