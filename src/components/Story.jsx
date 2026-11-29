import React, { useEffect, useRef, useState } from "react";
import { Link } from "../router.jsx";
import Scene from "./Scene.jsx";
import { HeroTitle, Magnetic, reduced } from "./motion.jsx";
import { profile, hero, about } from "../data.js";

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const START = 0.1, SPAN = 0.225;

// Your own content, told as four steps.
const STEPS = [
  { mode: "WIREFRAME", title: about.values[0].title, body: about.values[0].body },
  { mode: "DESIGN", title: "Design with real parts", body: "Systems, flows and components that already know how they'll be built." },
  { mode: "BUILD", title: about.values[1].title, body: about.values[1].body },
  { mode: "SHIP", title: about.values[2].title, body: about.values[2].body },
];

// Hero + a pinned, scroll-driven 3D story. The scene builds as you scroll.
export default function Story() {
  const ref = useRef(null);
  const p = useRef(0);
  const hud = useRef(null);
  const [step, setStep] = useState(-1);
  const still = reduced();

  useEffect(() => {
    if (still) return;
    const on = () => {
      const r = ref.current.getBoundingClientRect();
      const v = clamp(-r.top / (r.height - window.innerHeight));
      p.current = v;
      ref.current.style.setProperty("--p", v.toFixed(4));
      const s = v < START ? -1 : Math.min(STEPS.length - 1, Math.floor((v - START) / SPAN));
      setStep((prev) => (prev === s ? prev : s));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [still]);

  const jump = (i) => {
    const r = ref.current;
    const top = window.scrollY + r.getBoundingClientRect().top;
    const total = r.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (START + SPAN * i + SPAN * 0.5) * total, behavior: "smooth" });
  };

  const onFrame = ({ yaw, pitch }) => {
    if (hud.current) hud.current.textContent = `YAW ${yaw}°  PITCH ${pitch}°  LAYERS 05`;
  };

  return (
    <section id="top" ref={ref} className={`story ${still ? "story--still" : ""}`}>
      <div className="story__stick">
        <Scene progress={p} onFrame={onFrame} still={still} />

        <div className={`story__hero wrap ${step >= 0 ? "is-gone" : ""}`}>
          <p className="label hero__eyebrow">{profile.title} · {profile.location.split(",")[0]}</p>
          <HeroTitle lines={["I design products", "and ship them", "in React."]} />
          <div className="hero__foot">
            <p className="hero__sub">{hero.sub}</p>
            <div className="hero__cta">
              <Magnetic><Link to="/#work" className="btn btn--round" data-cursor="Go">See work <i aria-hidden="true">↓</i></Link></Magnetic>
            </div>
          </div>
        </div>

        <p className={`story__cue label ${step >= 0 ? "is-gone" : ""}`}><span /> Scroll to build</p>

        {STEPS.map((s, i) => (
          <div key={s.title} className={`step ${step === i ? "is-on" : step > i ? "is-past" : ""}`} aria-hidden={step !== i}>
            <p className="step__n"><b>{String(i + 1).padStart(2, "0")}</b> / {String(STEPS.length).padStart(2, "0")}</p>
            <h2 className="step__t">{s.title}</h2>
            <p className="step__b">{s.body}</p>
            <p className="step__m label">Mode · {s.mode}</p>
          </div>
        ))}

        <nav className="rail" aria-label="Story steps">
          {STEPS.map((s, i) => (
            <button key={s.title} type="button" className={step === i ? "is-on" : ""} onClick={() => jump(i)} aria-label={`Step ${i + 1}: ${s.title}`} data-cursor="Go"><i /></button>
          ))}
        </nav>
        <p className="story__hud" ref={hud}>YAW 0.0°  PITCH 0.0°  LAYERS 05</p>
        <div className="story__bar" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}
