import React, { useEffect, useRef, useState } from "react";
import Logo from "./Logo.jsx";

// Opening sequence: the S draws itself as a thin outline, fills in solid,
// then flies to the corner of the nav. Any key or click skips ahead.
export default function Preloader({ onDone }) {
  const [state, setState] = useState("hidden");
  const [out, setOut] = useState(false);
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
      setState("final");
      const target = document.querySelector(".nav__logo .logo")?.getBoundingClientRect();
      const from = wrap.current.getBoundingClientRect();
      const done = () => { root.classList.remove("loading"); onDone(); };
      if (!target) return setTimeout(done, 400);
      setOut(true); // overlay background fades while the mark travels
      const dx = target.left + target.width / 2 - (from.left + from.width / 2);
      const dy = target.top + target.height / 2 - (from.top + from.height / 2);
      const k = target.width / from.width;
      const a = wrap.current.animate(
        [{ transform: "translate(0,0) scale(1)" }, { transform: `translate(${dx}px, ${dy}px) scale(${k})` }],
        { duration: 1000, delay: 250, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" }
      );
      a.onfinish = done;
    };

    at(350, () => setState("draw"));    // thin line draws
    at(2000, () => setState("final"));  // swells into the solid mark
    at(3300, fly);                      // settles into the nav
    window.addEventListener("keydown", fly);
    window.addEventListener("pointerdown", fly);
    return () => { timers.forEach(clearTimeout); window.removeEventListener("keydown", fly); window.removeEventListener("pointerdown", fly); root.classList.remove("loading"); };
  }, []);

  return (
    <div className={`pre ${out ? "is-out" : ""}`} role="status" aria-label="Loading">
      <div ref={wrap} className="pre__logo"><Logo state={state} title="" /></div>
      <p className="pre__skip">Press any key to skip</p>
    </div>
  );
}
