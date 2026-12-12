import { useEffect, useRef, useState } from "react";
import { Link } from "../router.jsx";
import { Blueprint } from "./Kanasu.jsx";
import { profile, hero, projects } from "../data.js";
import { reducedMotion, useFrame } from "../motion.jsx";

// The pile of prints: the Kanasu drawing on top, real project screens underneath.
const PRINTS = [
  { id: "kanasu", title: "Kanasu", note: "ಕನಸು means dream in Kannada. The view from my bench, drawn by me." },
  ...["finance", "football-simulation-game", "care", "hotel", "gaming"].map((slug) => {
    const p = projects.find((x) => x.slug === slug);
    return { id: slug, title: p.title, note: p.sector, img: p.images[0], to: `/projects/${slug}` };
  }),
];
// Each print keeps its own tilt, so the pile looks dropped by hand rather than stacked by a machine.
const TILT = [-2, 3.5, -4, 5, -6.5, 2.5];
const pad = (n) => String(n).padStart(2, "0");

// The entrance plays once per visit; after that the hero is simply there.
function useFirstVisit() {
  const [first] = useState(() => {
    try { return !sessionStorage.getItem("plotted"); } catch { return true; }
  });
  useEffect(() => {
    try { sessionStorage.setItem("plotted", "1"); } catch {}
  }, []);
  return first;
}

const istFormat = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });

// Local time in Bengaluru, so someone in Dubai or Amsterdam can see if it's a good time to write.
function LocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  return <span>Bengaluru, <time dateTime={now.toISOString()}>{istFormat.format(now)}</time> IST</span>;
}

const NAME = "Sachin M";
// The entrance plays on every page load (not on each return from a case study); the drawing only plots on the first.
let entered = false;

// Pointer effects: each letter of the name thins as the pointer passes over it (Archivo's weight axis),
// and the pile leans towards the pointer. Both ease towards their target every frame, then stop.
function usePointerFx(hero, letters, pile) {
  useEffect(() => {
    if (reducedMotion() || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = hero.current;
    const target = { x: -1, y: -1, on: false };
    const w = letters.current.map(() => 850);
    const tilt = { x: 0, y: 0 };
    let raf = 0;

    const frame = () => {
      raf = 0;
      let moving = false;
      letters.current.forEach((l, i) => {
        if (!l) return;
        const r = l.getBoundingClientRect();
        const d = target.on && target.y > r.top - r.height && target.y < r.bottom + r.height
          ? (target.x - (r.left + r.width / 2)) / (r.width * 1.1) : 9;
        const goal = 850 - 620 * Math.exp(-d * d);
        w[i] += (goal - w[i]) * 0.16;
        if (Math.abs(goal - w[i]) > 1) moving = true;
        l.style.fontWeight = Math.round(w[i]);
      });
      const p = pile.current?.getBoundingClientRect();
      if (p) {
        const gx = target.on ? ((target.x - p.left) / p.width - 0.5) * 16 : 0;
        const gy = target.on ? ((target.y - p.top) / p.height - 0.5) * -12 : 0;
        tilt.x += (gx - tilt.x) * 0.1;
        tilt.y += (gy - tilt.y) * 0.1;
        if (Math.abs(gx - tilt.x) + Math.abs(gy - tilt.y) > 0.05) moving = true;
        pile.current.style.setProperty("--ry", `${tilt.x.toFixed(2)}deg`);
        pile.current.style.setProperty("--rx", `${tilt.y.toFixed(2)}deg`);
      }
      if (moving) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const move = (e) => { target.x = e.clientX; target.y = e.clientY; target.on = true; kick(); };
    const leave = () => { target.on = false; kick(); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [hero, letters, pile]);
}

function Stack({ pileRef }) {
  const [order, setOrder] = useState(() => PRINTS.map((_, i) => i));
  const [leaving, setLeaving] = useState(null);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const top = PRINTS[order[0]];

  // The top print slides off to the right, then tucks in at the back of the pile.
  const next = () => {
    if (leaving !== null) return;
    const toBack = () => setOrder((o) => [...o.slice(1), o[0]]);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return toBack();
    setLeaving(order[0]);
    timer.current = setTimeout(() => { toBack(); setLeaving(null); }, 260);
  };

  return (
    <div className="stack">
      <button type="button" ref={pileRef} className="stack__pile" onClick={next} aria-label="Show the next print" aria-describedby="stack-now">
        {PRINTS.map((p, i) => {
          const depth = order.indexOf(i);
          return (
            <span
              key={p.id} aria-hidden="true"
              className={`print field-paper ${leaving === i ? "is-leaving" : ""}`}
              style={{ "--d": depth, "--t": `${TILT[i]}deg`, zIndex: PRINTS.length - depth }}
            >
              {p.img
                ? <img src={p.img.src} width={p.img.w} height={p.img.h} alt="" loading={depth < 2 ? "eager" : "lazy"} />
                : <span className="print__drawing"><Blueprint /></span>}
              <span className="print__cap"><b>{p.title}</b><span>{p.img ? p.note : "Drawing"}</span></span>
            </span>
          );
        })}
      </button>
      <p className="stack__bar" id="stack-now" aria-live="polite">
        <span className="num">{pad(order[0] + 1)} / {pad(PRINTS.length)}</span>
        {top.to
          ? <Link to={top.to} className="stack__open">Read the case study: {top.title}</Link>
          : <span className="stack__note">{top.note}</span>}
      </p>
    </div>
  );
}

export default function Hero() {
  const first = useFirstVisit();
  const [enter] = useState(() => !entered && !reducedMotion());
  useEffect(() => { entered = true; }, []);
  const ref = useRef(null);
  const letters = useRef([]);
  const pile = useRef(null);
  usePointerFx(ref, letters, pile);

  // How far the hero has scrolled away (0 to 1): the pile fans out and the name sinks behind it.
  useFrame(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    const p = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight));
    el.style.setProperty("--hp", p.toFixed(3));
  });

  return (
    <section id="top" ref={ref} className={`hero field-ink ${enter ? "is-entering" : ""} ${first ? "is-plotting" : ""}`} aria-labelledby="hero-title">
      <div className="wrap hero__inner">
        <p className="hero__strip">
          <span>{profile.title}</span>
          <LocalTime />
        </p>
        <h1 id="hero-title" className="hero__name">
          <span className="sr-only">{NAME}</span>
          <span className="hero__letters" aria-hidden="true">
            {[...NAME].map((c, i) => (
              <span key={i} ref={(n) => { letters.current[i] = n; }} style={{ "--i": i }}>{c === " " ? "\u00a0" : c}</span>
            ))}
          </span>
        </h1>
        <div className="hero__body">
          <div className="hero__intro">
            <p className="hero__line">{hero.headline}</p>
            <p className="hero__sub">{hero.sub}</p>
            <div className="hero__actions">
              <Link to="/#work" className="btn btn--cta">See the work</Link>
              <a href={profile.resume} download="Sachin_M_Resume.pdf" className="btn">Download resume (PDF)</a>
            </div>
            <dl className="hero__facts">
              <div><dt>Now at</dt><dd>Strides Pharma, {profile.location}</dd></div>
              <div><dt>Open to</dt><dd>{profile.relocation}</dd></div>
            </dl>
          </div>
          <Stack pileRef={pile} />
        </div>
      </div>
    </section>
  );
}
