import { useRef } from "react";
import { reducedMotion, useFrame } from "../motion.jsx";

// One line of very large type that slides sideways as the page scrolls past it.
export default function Strip({ text }) {
  const box = useRef(null);
  const line = useRef(null);
  useFrame(() => {
    if (!box.current || reducedMotion()) return;
    const r = box.current.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = (innerHeight - r.top) / (innerHeight + r.height);
    line.current.style.setProperty("--sx", `${(-p * 45).toFixed(2)}%`);
  });
  return (
    <div className="strip" ref={box} aria-hidden="true">
      <p className="strip__line" ref={line}>{`${text} ▪ `.repeat(2)}</p>
    </div>
  );
}
