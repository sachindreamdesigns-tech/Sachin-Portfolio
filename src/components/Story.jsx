import React, { useEffect, useRef, useState } from "react";
import { Link } from "../router.jsx";
import Scene from "./Scene.jsx";
import Logo from "./Logo.jsx";
import { HeroTitle, Magnetic, reduced } from "./motion.jsx";
import { profile, hero, about } from "../data.js";

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const COVER = 0.05;      // 0 → 0.05: name + logo
const HERO_END = 0.18;   // → 0.18: the headline, then the four steps
const SPAN = (1 - HERO_END) / 4;

// Your own content, told as four steps.
const STEPS = [
  { mode: "WIREFRAME", title: about.values[0].title, body: about.values[0].body },
  { mode: "DESIGN", title: "Design with real parts", body: "Systems, flows and components that already know how they'll be built." },
  { mode: "BUILD", title: about.values[1].title, body: about.values[1].body },
  { mode: "SHIP", title: about.values[2].title, body: about.values[2].body },
];
const RING = "Product designer & developer · Bengaluru · ";

// Opens on your name and logo. Scrolling brings in the headline, then the pinned 3D story.
export default function Story() {
  const ref = useRef(null);
  const coverRef = useRef(null);
  const p = useRef(0);
  const hud = useRef(null);
  const [stage, setStage] = useState(-2); // -2 cover, -1 headline, 0..3 steps
  const [ready, setReady] = useState(() => !document.documentElement.classList.contains("loading"));
  const still = reduced();

  // Wait for the preloader to finish before the name slides in.
  useEffect(() => {
    const root = document.documentElement;
    const mo = new MutationObserver(() => setReady(!root.classList.contains("loading")));
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    if (still) return;
    const on = () => {
      const r = ref.current.getBoundingClientRect();
      const v = clamp(-r.top / (r.height - window.innerHeight));
      p.current = v;
      ref.current.style.setProperty("--p", v.toFixed(4));
      const s = v < COVER ? -2 : v < HERO_END ? -1 : Math.min(STEPS.length - 1, Math.floor((v - HERO_END) / SPAN));
      setStage((prev) => (prev === s ? prev : s));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [still]);

  // The logo drifts a little toward the cursor.
  useEffect(() => {
    if (still || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e) => {
      const el = coverRef.current;
      if (!el) return;
      el.style.setProperty("--mx", ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
      el.style.setProperty("--my", ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [still]);

  const jump = (i) => {
    const r = ref.current;
    const top = window.scrollY + r.getBoundingClientRect().top;
    window.scrollTo({ top: top + (HERO_END + SPAN * (i + 0.5)) * (r.offsetHeight - window.innerHeight), behavior: "smooth" });
  };
  const onFrame = ({ yaw, pitch }) => {
    if (hud.current) hud.current.textContent = `YAW ${yaw}°  PITCH ${pitch}°  LAYERS 05`;
  };
  const onCover = stage === -2;

  return (
    <section id="top" ref={ref} className={`story ${still ? "story--still" : ""}`}>
      <div className="story__stick">
        <Scene progress={p} onFrame={onFrame} still={still} />

        {/* 1 · name and logo */}
        <div ref={coverRef} className={`cover ${onCover ? "" : "is-gone"}`} aria-hidden={!onCover && !still}>
          <div className="cover__logo">
            <svg className="cover__ring" viewBox="0 0 200 200" aria-hidden="true">
              <defs><path id="ring" d="M100,100 m-86,0 a86,86 0 1,1 172,0 a86,86 0 1,1 -172,0" /></defs>
              <text><textPath href="#ring" textLength="533" lengthAdjust="spacing">{RING}</textPath></text>
            </svg>
            <Logo show={still || (ready && onCover)} />
          </div>
          <HeroTitle lines={["Sachin M"]} show={still || (ready && onCover)} className="cover__name" />
          <p className="cover__role label">{profile.title}</p>
        </div>

        {/* 2 · the headline */}
        <div className={`story__hero wrap ${stage === -1 || still ? "is-on" : ""}`}>
          <p className="label hero__eyebrow">{profile.title} · {profile.location.split(",")[0]}</p>
          <HeroTitle lines={["I design products", "and ship them", "in React."]} show={still || stage === -1} />
          <div className="hero__foot">
            <p className="hero__sub">{hero.sub}</p>
            <div className="hero__cta">
              <Magnetic><Link to="/#work" className="btn btn--round" data-cursor="Go">See work <i aria-hidden="true">↓</i></Link></Magnetic>
            </div>
          </div>
        </div>

        <p className={`story__cue label ${onCover ? "" : "is-gone"}`}><span /> Scroll for details</p>

        {/* 3 · four steps */}
        {STEPS.map((s, i) => (
          <div key={s.title} className={`step ${stage === i ? "is-on" : stage > i ? "is-past" : ""}`} aria-hidden={stage !== i}>
            <p className="step__n"><b>{String(i + 1).padStart(2, "0")}</b> / {String(STEPS.length).padStart(2, "0")}</p>
            <h2 className="step__t">{s.title}</h2>
            <p className="step__b">{s.body}</p>
            <p className="step__m label">Mode · {s.mode}</p>
          </div>
        ))}

        <nav className="rail" aria-label="Story steps">
          {STEPS.map((s, i) => (
            <button key={s.title} type="button" className={stage === i ? "is-on" : ""} onClick={() => jump(i)} aria-label={`Step ${i + 1}: ${s.title}`} data-cursor="Go"><i /></button>
          ))}
        </nav>
        <p className="story__hud" ref={hud}>YAW 0.0°  PITCH 0.0°  LAYERS 05</p>
        <div className="story__bar" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}
