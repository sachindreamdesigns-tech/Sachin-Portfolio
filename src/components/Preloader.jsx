import React, { useEffect, useRef, useState } from "react";
import { reduced } from "./motion.jsx";

const ease = (t) => 1 - Math.pow(1 - t, 3);
const pad = (n, l = 2) => String(n).padStart(l, "0");

// Counts to 100 with a film-style timecode. Any key or click skips it.
export default function Preloader({ onDone }) {
  const [n, setN] = useState(0);
  const [ms, setMs] = useState(0);
  const [out, setOut] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("loading");
    const t0 = performance.now(), dur = 2000;
    let raf;
    const finish = () => {
      if (done.current) return;
      done.current = true;
      setN(100); setOut(true);
      setTimeout(() => { root.classList.remove("loading"); onDone(); }, 950);
    };
    const tick = (now) => {
      const k = Math.min((now - t0) / dur, 1);
      setN(Math.round(ease(k) * 100)); setMs(now - t0);
      if (k < 1) raf = requestAnimationFrame(tick); else setTimeout(finish, 250);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("keydown", finish);
    window.addEventListener("pointerdown", finish);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("keydown", finish); window.removeEventListener("pointerdown", finish); root.classList.remove("loading"); };
  }, []);

  const f = Math.floor((ms / 1000) * 24) % 24;
  const s = Math.floor(ms / 1000);
  return (
    <div className={`pre ${out ? "is-out" : ""}`} style={{ "--n": n / 100 }} role="status" aria-label={`Loading ${n}%`}>
      <div className="pre__top"><span>SACHIN M</span><span>00:00:{pad(s)}:{pad(f)}</span></div>
      <svg className="pre__art" viewBox="0 0 200 140" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <rect key={i} x={30 + i * 14} y={20 + i * 14} width="110" height="70" rx="8" pathLength="1" style={{ "--d": i }} />
        ))}
      </svg>
      <div className="pre__count"><b>{pad(n, 3)}</b><span>%</span></div>
      <div className="pre__bar"><i /></div>
      <div className="pre__bot"><span>Press any key to skip</span><span>Product designer &amp; developer</span></div>
    </div>
  );
}
