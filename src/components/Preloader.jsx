import React, { useEffect, useRef, useState } from "react";
import Logo from "./Logo.jsx";
import Petals from "./Petals.jsx";
import { reduced } from "./motion.jsx";

// Opening: petals drift down while the Fusion Mark plays once: the S draws like a pen-tool
// stroke, its anchor points appear, a blade slashes it apart, it snaps back, and it flies to the nav.
export default function Preloader({ onDone }) {
  const [phase, setPhase] = useState("wait"); // wait → stamp → out
  const wrap = useRef(null);
  const flown = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("loading");
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    const fly = () => {
      if (flown.current) return;
      flown.current = true;
      timers.forEach(clearTimeout);
      setPhase("out");
      const target = document.querySelector(".nav__logo .logo")?.getBoundingClientRect();
      const from = wrap.current.getBoundingClientRect();
      const done = () => { root.classList.remove("loading"); onDone(); };
      if (!target || reduced()) return setTimeout(done, 450);
      const a = wrap.current.animate(
        [{ transform: "translate(0,0) scale(1)" }, { transform: `translate(${target.left + target.width / 2 - (from.left + from.width / 2)}px, ${target.top + target.height / 2 - (from.top + from.height / 2)}px) scale(${target.width / from.width})` }],
        { duration: 800, delay: 120, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" }
      );
      a.onfinish = done;
    };
    at(reduced() ? 0 : 450, () => setPhase("stamp"));
    at(reduced() ? 700 : 450 + 2950, fly); // the S draws, the blade slashes, the halves snap back: then it flies
    const skip = () => fly();
    addEventListener("keydown", skip); addEventListener("pointerdown", skip);
    return () => { timers.forEach(clearTimeout); removeEventListener("keydown", skip); removeEventListener("pointerdown", skip); root.classList.remove("loading"); };
  }, []);

  return (
    <div className={`pre pre--${phase}`} role="status" aria-label="Loading">
      <Petals level={0.5} dir="down" />
      <div className="pre__mark">
        <div ref={wrap} className="pre__logo">{phase !== "wait" && <Logo variant="full" title="" />}</div>
      </div>
      <p className="pre__skip">Press any key to skip</p>
    </div>
  );
}
