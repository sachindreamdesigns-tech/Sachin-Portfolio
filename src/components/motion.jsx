import React, { useEffect, useRef, useState } from "react";

export const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = () => window.matchMedia("(pointer: fine)").matches;

// Fades and lifts its children in the first time they scroll into view.
export function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !("IntersectionObserver" in window)) return setOn(true);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect(); }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`rv ${on ? "in" : ""} ${className}`} style={{ "--d": `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

// "20+" counts up from 0 when it scrolls into view.
export function CountUp({ value }) {
  const m = String(value).match(/^(\D*)(\d+)(.*)$/);
  const target = m ? parseInt(m[2], 10) : 0;
  const [n, setN] = useState(reduced() || !m ? target : 0);
  const ref = useRef(null);
  useEffect(() => {
    if (!m || reduced()) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now(), dur = 1200;
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        setN(Math.round(target * (1 - Math.pow(1 - p, 4))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [target]);
  if (!m) return <>{value}</>;
  return <span ref={ref}>{m[1]}{n}{m[3]}</span>;
}

// Pulls its child gently toward the cursor when it gets close.
export function Magnetic({ children, strength = 0.3, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !finePointer()) return;
    let on = false;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const reach = Math.max(r.width, r.height) / 2 + 70;
      if (Math.hypot(dx, dy) < reach) { on = true; el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`; }
      else if (on) { on = false; el.style.transform = ""; }
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [strength]);
  return <span ref={ref} className={`magnetic ${className}`}>{children}</span>;
}

// A paragraph whose words light up one by one as you scroll through it.
export function ScrollText({ text, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const spans = el.querySelectorAll("span");
    if (reduced()) { spans.forEach((s) => (s.style.opacity = 1)); return; }
    let raf;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.82 - r.top) / (r.height + vh * 0.25)));
      const n = p * spans.length;
      spans.forEach((s, i) => { s.style.opacity = 0.4 + 0.6 * Math.min(1, Math.max(0, n - i)); });
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [text]);
  return <p ref={ref} className={className}>{text.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>;
}

// Headline that slides in word by word, then lifts letters near the cursor.
export function HeroTitle({ lines, show = true, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || reduced() || !finePointer()) return;
    const chars = [...root.querySelectorAll(".ch")];
    let raf, mx = -999, my = -999;
    const tick = () => {
      raf = 0;
      for (const c of chars) {
        const r = c.getBoundingClientRect();
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
        const k = Math.max(0, 1 - d / 170);
        c.style.setProperty("--k", (k * k).toFixed(3));
      }
    };
    const move = (e) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(tick); };
    const leave = () => { mx = my = -999; if (!raf) raf = requestAnimationFrame(tick); };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
  }, []);
  let n = 0;
  return (
    <h1 className={`hero__title ${className} ${show ? "is-in" : ""}`} ref={ref} aria-label={lines.join(" ")}>
      {lines.map((line, li) => (
        <span className="hero__line" key={li} aria-hidden="true">
          {line.split(" ").map((word, wi) => (
            <React.Fragment key={wi}>
              <span className="w">
                <span className="wi" style={{ "--n": n++ }}>
                  {[...word].map((c, ci) => <span className="ch" key={ci}>{c}</span>)}
                </span>
              </span>{" "}
            </React.Fragment>
          ))}
        </span>
      ))}
    </h1>
  );
}

// Small ring that follows the mouse, grows over links and can show a word.
export function Cursor() {
  const ring = useRef(null);
  const dot = useRef(null);
  const [label, setLabel] = useState("");
  useEffect(() => {
    if (!finePointer() || reduced()) return;
    document.documentElement.classList.add("has-cursor");
    let x = -100, y = -100, rx = x, ry = y, raf;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      dot.current.style.transform = `translate(${x}px, ${y}px)`;
      const t = e.target.closest?.("a, button, summary, [data-cursor]");
      ring.current.classList.toggle("is-hot", !!t);
      setLabel(e.target.closest?.("[data-cursor]")?.getAttribute("data-cursor") || "");
    };
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    const hide = () => ring.current?.classList.add("is-away");
    const show = () => ring.current?.classList.remove("is-away");
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", hide);
    document.addEventListener("pointerenter", show);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      document.removeEventListener("pointerenter", show);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);
  return (
    <>
      <div ref={ring} className={`cursor ${label ? "has-label" : ""}`} aria-hidden="true"><span><em>{label}</em></span></div>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}

// Click-to-copy with a clear "COPIED" confirmation.
export function CopyButton({ text, children }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); } catch {} t.remove();
    }
    setDone(true); setTimeout(() => setDone(false), 1800);
  };
  return (
    <button type="button" className={`copy ${done ? "is-done" : ""}`} onClick={copy} data-cursor={done ? "Copied" : "Copy"}>
      <span className="copy__text">{children}</span>
      <span className="copy__tag" aria-live="polite">{done ? "Copied ✓" : "Click to copy"}</span>
    </button>
  );
}

// An endless strip of words. Slows to a stop on hover.
export function Marquee({ items }) {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-label={items.join(", ")}>
      <div className="marquee__track" aria-hidden="true">
        {row.map((t, i) => <span key={i}>{t}<i>✦</i></span>)}
      </div>
    </div>
  );
}

// Hover any [data-scramble] element and its text decodes from random glyphs, left to right.
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>";
export function scramble(el) {
  if (!el || el.dataset.busy) return;
  const text = el.dataset.text ?? (el.dataset.text = el.textContent);
  el.dataset.busy = "1";
  let f = 0;
  const total = Math.min(28, 10 + text.length);
  const step = () => {
    const done = (f / total) * text.length;
    el.textContent = [...text].map((ch, i) => (ch === " " || i < done ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join("");
    if (++f <= total) requestAnimationFrame(step);
    else { el.textContent = text; delete el.dataset.busy; }
  };
  step();
}
export function useScrambleHover() {
  useEffect(() => {
    if (reduced() || !finePointer()) return; // touch taps would scramble labels mid-read
    const on = (e) => { const el = e.target.closest?.("[data-scramble]"); if (el && !el.contains(e.relatedTarget)) scramble(el); };
    document.addEventListener("pointerover", on);
    return () => document.removeEventListener("pointerover", on);
  }, []);
}

// A fill that enters from the side the pointer came in, and leaves toward the side it went out.
export const dirHover = {
  onPointerEnter: (e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.dataset.dir = e.clientY < r.top + r.height / 2 ? "top" : "bottom"; },
  onPointerLeave: (e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.dataset.dir = e.clientY < r.top + r.height / 2 ? "top" : "bottom"; },
};
