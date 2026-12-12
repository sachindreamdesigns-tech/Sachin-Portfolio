import { useId, useRef, useState } from "react";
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
                <Chevron />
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
      {items.map((t) => <li key={t}><CheckCircle />{t}</li>)}
    </ul>
  );
}

// The round accent badge that turns over between "Hi" and a waving hand.
export function HiBubble({ className = "" }) {
  return (
    <span className={`hi ${className}`} aria-hidden="true">
      <span className="hi__in">
        <span className="hi__face">Hi</span>
        <span className="hi__face hi__face--back"><Hand /></span>
      </span>
    </span>
  );
}

export const Tag = ({ children, solid }) => <span className={`tag ${solid ? "tag--solid" : ""}`}>{children}</span>;

/* ---------- Icons ---------- */
const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };

export const Chevron = () => (
  <svg className="chev" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...S}><path d="m6 15 6-6 6 6" /></svg>
);
export const CheckCircle = () => (
  <svg className="check" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...S}><circle cx="12" cy="12" r="9" /><path d="m8.5 12.2 2.4 2.4 4.8-5" /></svg>
);
export const ArrowUpRight = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...S} strokeWidth="2"><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const Hand = () => (
  <svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true" fill="currentColor">
    <path d="M19 9a3 3 0 0 1 6 0v13h1V7a3 3 0 0 1 6 0v15h1V11a3 3 0 0 1 6 0v19c0 8.3-6 14-14 14-5.2 0-8.6-2.2-11.4-6.3L7.4 28.6a3.1 3.1 0 0 1 4.8-3.9L16 29V13a3 3 0 0 1 3-3v12h0z" />
  </svg>
);

export const LinkedIn = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.64V21h-4V9.75Z" /></svg>
);
export const Behance = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor"><path d="M8.2 11.4c.9-.4 1.5-1.2 1.5-2.4C9.7 6.8 8 6 6 6H1v12h5.2c2.1 0 4.1-1 4.1-3.4 0-1.5-.7-2.7-2.1-3.2ZM3.3 8h2.2c.9 0 1.7.2 1.7 1.2 0 .9-.6 1.3-1.5 1.3H3.3V8Zm2.4 8H3.3v-3.3H5.8c1 0 1.7.4 1.7 1.6 0 1.2-.8 1.7-1.8 1.7ZM17.6 9c-2.8 0-4.6 2-4.6 4.6 0 2.7 1.7 4.6 4.6 4.6 2.2 0 3.6-1 4.3-3.1h-2.2c-.3.8-1.2 1.2-2 1.2-1.5 0-2.2-.8-2.2-2.2H22c.2-2.8-1.3-5.1-4.4-5.1Zm-2.1 3.6c.1-1.1.8-1.8 2-1.8 1.1 0 1.7.7 1.8 1.8h-3.8ZM15 6.5h5.1V8H15z" /></svg>
);
export const GitHub = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.1-1.46-1.1-1.46-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" /></svg>
);
