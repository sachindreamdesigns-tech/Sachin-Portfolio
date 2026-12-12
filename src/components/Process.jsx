import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { processStops } from "../data.js";
import { gsap, MOTION } from "../anim.js";

// One wavy line through five stops. The line is drawn in a 1360 × 300 box and the stops,
// labels and dot are laid over it in percentages, so everything scales together.
const W = 1360, H = 300;
const D = "M60,90 C215,90 215,222 370,222 C525,222 525,90 680,90 C835,90 835,222 990,222 C1145,222 1145,90 1300,90";
const STOPS = [[60, 90], [370, 222], [680, 90], [990, 222], [1300, 90]];
const pct = ([x, y]) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

export default function Process() {
  const path = useRef(null);
  const box = useRef(null);
  const [len, setLen] = useState(1);
  const [t, setT] = useState(0.25); // position along the line, 0–1; starts on stop 02 as in the template
  const [drag, setDrag] = useState(false);
  const tween = useRef(null);
  const samples = useRef([]);
  const n = processStops.length;
  const active = Math.round(t * (n - 1));
  const s = processStops[active];

  useLayoutEffect(() => {
    const p = path.current;
    const L = p.getTotalLength();
    setLen(L);
    // Points along the line, used to find the nearest spot to the pointer while dragging.
    samples.current = Array.from({ length: 241 }, (_, i) => { const q = p.getPointAtLength((L * i) / 240); return [q.x, q.y, i / 240]; });
  }, []);

  const pointAt = (v) => {
    const p = path.current;
    if (!p) return STOPS[1];
    const q = p.getPointAtLength(len * v);
    return [q.x, q.y];
  };

  const goTo = (v) => {
    tween.current?.kill();
    if (!matchMedia(MOTION).matches) return setT(v);
    const o = { v: t };
    tween.current = gsap.to(o, { v, duration: 0.8, ease: "power3.inOut", onUpdate: () => setT(o.v) });
  };
  const snap = (v) => goTo(Math.round(v * (n - 1)) / (n - 1));

  // Drag: follow the nearest point on the line, then settle on the closest stop.
  const nearest = (e) => {
    const r = box.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W, y = ((e.clientY - r.top) / r.height) * H;
    let best = 0, bd = Infinity;
    for (const [px, py, v] of samples.current) { const d = (px - x) ** 2 + (py - y) ** 2; if (d < bd) { bd = d; best = v; } }
    return best;
  };
  const onDown = (e) => { e.preventDefault(); tween.current?.kill(); setDrag(true); e.currentTarget.setPointerCapture(e.pointerId); };
  const onMove = (e) => { if (drag) setT(nearest(e)); };
  const onUp = () => { if (!drag) return; setDrag(false); snap(t); };

  const onKey = (e) => {
    const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, Home: -n, End: n }[e.key];
    if (d === undefined) return;
    e.preventDefault();
    goTo(Math.min(n - 1, Math.max(0, active + d)) / (n - 1));
  };

  useEffect(() => () => tween.current?.kill(), []);

  const dot = pointAt(t);
  const num = String(active + 1).padStart(2, "0");

  return (
    <section id="process" className="block proc" aria-labelledby="process-title">
      <div className="wrap">
        <header className="proc__head">
          <h2 id="process-title" className="h2" data-appear>How a project runs</h2>
          <p className="lead" data-appear>The same route for every project, so you always know where we are. Drag the dot along the line.</p>
        </header>

        <div className="proc__track" ref={box} data-appear onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
          <svg viewBox={`0 0 ${W} ${H}`} className="proc__svg" aria-hidden="true">
            <path ref={path} d={D} className="proc__base" />
            <path d={D} className="proc__done" style={{ strokeDasharray: len, strokeDashoffset: len * (1 - t) }} />
          </svg>
          {STOPS.map((p, i) => (
            <button
              key={i} type="button" className={`proc__stop ${i <= active ? "is-past" : ""} ${i === active ? "is-on" : ""} ${p[1] > 150 ? "is-low" : ""}`}
              style={pct(p)} onClick={() => goTo(i / (n - 1))} aria-label={`Stop ${i + 1}: ${processStops[i].title}`} aria-pressed={i === active}
            >
              <span className="proc__label">{String(i + 1).padStart(2, "0")} {processStops[i].short}</span>
            </button>
          ))}
          <span
            className={`proc__dot ${drag ? "is-drag" : ""}`} style={pct(dot)} onPointerDown={onDown} onKeyDown={onKey}
            role="slider" tabIndex={0} aria-label="Process stop" aria-valuemin={1} aria-valuemax={n} aria-valuenow={active + 1} aria-valuetext={`${num} ${s.title}`}
          >Me</span>
        </div>

        <div className="proc__panel" key={active} aria-live="polite">
          <p className="proc__num" aria-hidden="true">{num}</p>
          <div className="proc__name">
            <p className="proc__step">Stop {num} ▪ {s.label}</p>
            <h3>{s.title}</h3>
          </div>
          <div className="proc__about">
            <p>{s.body}</p>
            <ul className="chips">{s.tags.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
