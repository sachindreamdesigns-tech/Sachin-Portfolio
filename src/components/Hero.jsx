import { useEffect, useRef, useState } from "react";
import { Link } from "../router.jsx";
import { Blueprint } from "./Kanasu.jsx";
import { profile, hero, projects } from "../data.js";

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

function Stack() {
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
      <button type="button" className="stack__pile" onClick={next} aria-label="Show the next print" aria-describedby="stack-now">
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
  return (
    <section id="top" className={`hero field-ink ${first ? "is-plotting" : ""}`} aria-labelledby="hero-title">
      <div className="wrap hero__inner">
        <p className="hero__strip">
          <span>{profile.title}</span>
          <LocalTime />
        </p>
        <h1 id="hero-title" className="hero__name"><span>Sachin M</span></h1>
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
          <Stack />
        </div>
      </div>
    </section>
  );
}
