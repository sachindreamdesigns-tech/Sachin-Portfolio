import React, { useEffect, useRef, useState } from "react";
import { Link } from "../router.jsx";
import { Blueprint } from "./Kanasu.jsx";
import Xray from "./Xray.jsx";
import { HeroTitle, Magnetic, reduced } from "./motion.jsx";
import { profile, hero } from "../data.js";

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const BUILD = { blueprint: 120, real: 900, name: 1500, done: 2200 }; // ms after the intro lands
const HERO = 0.3; // after this point the "what I do" screen takes over
const PHOTO = "/kanasu/day.webp"; // light mode shows it as is; dark mode grades it to blue hour
const PHOTO_SET = "/kanasu/day-1080.webp 1080w, /kanasu/day.webp 1920w";
const STAGE = { paper: "Drawing", blueprint: "Drawing", real: "Developing", name: "Developing", done: "Developing" };

// What you do, in one line each.
const WHAT = [
  { t: "Research", d: "Interviews, usability tests and heuristic reviews before pixels." },
  { t: "Product design", d: "Flows, interfaces and design systems for complex, regulated products." },
  { t: "Frontend", d: "I build the React myself, so it ships the way it was designed." },
];

// Prologue: the view from the bench. A blueprint draws itself, the picture develops over it,
// then it softens out of focus while my name rises to the centre.
export default function Story() {
  const ref = useRef(null);
  const count = useRef(null);
  const [stage, setStage] = useState(-2); // -2 name, -1 headline
  const [ready, setReady] = useState(() => !document.documentElement.classList.contains("loading"));
  const [phase, setPhase] = useState("paper"); // paper → blueprint → real → name → done
  const skip = useRef(null);
  const still = reduced();

  useEffect(() => {
    const root = document.documentElement;
    const mo = new MutationObserver(() => setReady(!root.classList.contains("loading")));
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (still) { setPhase("done"); return; }
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    let raf; const t0 = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / BUILD.name);
      if (count.current) count.current.textContent = String(Math.round(k * 100)).padStart(3, "0");
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    at(BUILD.blueprint, () => setPhase("blueprint"));
    at(BUILD.real, () => setPhase("real"));
    at(BUILD.name, () => setPhase("name"));
    at(BUILD.done, () => setPhase("done"));
    skip.current = () => { timers.forEach(clearTimeout); cancelAnimationFrame(raf); setPhase("done"); skip.current = null; };
    return () => { timers.forEach(clearTimeout); cancelAnimationFrame(raf); };
  }, [ready, still]);

  useEffect(() => {
    document.documentElement.classList.toggle("kz-paper", phase === "paper" || phase === "blueprint");
    return () => document.documentElement.classList.remove("kz-paper");
  }, [phase]);

  useEffect(() => {
    if (still) return;
    let raf, cur = 0, target = 0;
    const read = () => { const r = ref.current.getBoundingClientRect(); target = clamp(-r.top / (r.height - innerHeight)); };
    const draw = () => {
      raf = requestAnimationFrame(draw);
      cur += (target - cur) * 0.12;
      const p = cur;
      ref.current.style.setProperty("--out", ease(clamp((p - 0.04) / 0.24)).toFixed(4)); // name leaves, scene dims
      if (p > 0.01 && skip.current) skip.current();
      const s = p < HERO ? -2 : -1;
      setStage((prev) => (prev === s ? prev : s));
    };
    read(); cur = target; draw();
    addEventListener("scroll", read, { passive: true }); addEventListener("resize", read);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", read); removeEventListener("resize", read); };
  }, [still]);

  const onName = stage === -2;
  const named = phase === "name" || phase === "done";

  return (
    <section id="top" ref={ref} className={`story kz ph-${phase} ${still ? "story--still" : ""} ${["real", "name", "done"].includes(phase) ? "is-real" : ""} ${named ? "is-named" : ""} ${phase === "done" ? "is-done" : ""}`}>
      <div className="story__stick">
        <div className="kz__scene" aria-hidden="true">
          <div className="kz__bp"><Blueprint /></div>
          <div className="kz__real"><img className="kz__img" src={PHOTO} srcSet={PHOTO_SET} sizes="100vw" alt="" fetchPriority="high" /></div>
          <div className="kz__night" />
          <div className="kz__scrim" />
        </div>
        <div className="kz__title" aria-hidden="true">
          <b>Kanasu <span lang="kn">ಕನಸು</span></b>
          <span>The view from the bench</span>
          <span>Drawn by Sachin M</span>
        </div>
        <p className="kz__count label" aria-hidden="true"><span>{STAGE[phase]}</span><b ref={count}>000</b><span>%</span></p>

        {/* the name rises from the bottom to the centre */}
        <div className={`kz__name ${onName ? "" : "is-gone"}`}>
          <p className="kz__hello label">Hello, I'm</p>
          <p className="kz__sachin">Sachin</p>
          <p className="kz__role">{profile.title}</p>
          <p className="kz__sub">{hero.sub}</p>
        </div>
        <p className={`kz__cue label ${onName ? "" : "is-gone"}`}><span /> Scroll</p>

        {/* 3 · the headline */}
        <div className={`story__hero hx wrap ${stage === -1 || still ? "is-on" : ""}`}>
          <div className="hx__copy">
            <p className="label hx__eyebrow"><span className="hx__dot" />Open to work · Bengaluru → UAE, NL, LU, remote</p>
            <HeroTitle lines={["I design products", "and ship them", "in React."]} show={still || stage === -1} className="hx__title" />
            <p className="hx__sub">{hero.sub}</p>
            <ol className="hx__what">
              {WHAT.map((w, i) => (
                <li key={w.t} style={{ "--d": `${0.35 + i * 0.08}s` }}><b>{String(i + 1).padStart(2, "0")}</b><span><strong>{w.t}</strong>{w.d}</span></li>
              ))}
            </ol>
            <div className="hx__cta">
              <Magnetic><Link to="/#work" className="btn btn--round" data-cursor="Go">See work <i aria-hidden="true">↓</i></Link></Magnetic>
              <Link to="/#contact" className="hx__link"><span data-scramble>Let's talk</span> →</Link>
            </div>
          </div>
          <div className="hx__visual"><Xray /></div>
          <p className="hx__proof label">5 years at <b>Strides Pharma</b> · <b>Geekyants</b> · <b>Cognizant</b></p>
        </div>

        
      </div>
    </section>
  );
}
