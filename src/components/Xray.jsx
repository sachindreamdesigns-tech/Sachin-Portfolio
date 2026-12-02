import React, { useEffect, useRef } from "react";
import { reduced } from "./motion.jsx";

// "X-ray": a product screen as it looks in the design file. Wherever the lens goes,
// you see the React that ships it. Design and code, one object.
const CODE = [
  ["t", "<"], ["c", "Card"], ["a", " status"], ["p", "="], ["s", "\"review\""], ["t", ">"], ["n"],
  ["i"], ["t", "<"], ["c", "Header"], ["a", " id"], ["p", "="], ["s", "\"DV-2041\""], ["t", " />"], ["n"],
  ["i"], ["t", "<"], ["c", "Progress"], ["a", " value"], ["p", "={"], ["k", "0.68"], ["p", "}"], ["t", " />"], ["n"],
  ["i"], ["t", "<"], ["c", "Field"], ["a", " label"], ["p", "="], ["s", "\"Root cause\""], ["t", " />"], ["n"],
  ["i"], ["t", "<"], ["c", "Field"], ["a", " label"], ["p", "="], ["s", "\"CAPA owner\""], ["t", " />"], ["n"],
  ["i"], ["m", "{/* audit trail: every edit signed */}"], ["n"],
  ["i"], ["t", "<"], ["c", "Button"], ["a", " variant"], ["p", "="], ["s", "\"primary\""], ["n"],
  ["i"], ["i"], ["a", "onClick"], ["p", "={"], ["k", "signAndSubmit"], ["p", "}"], ["t", ">"], ["n"],
  ["i"], ["i"], ["x", "Sign & submit"], ["n"],
  ["i"], ["t", "</"], ["c", "Button"], ["t", ">"], ["n"],
  ["t", "</"], ["c", "Card"], ["t", ">"],
];

function Code() {
  const lines = [[]];
  CODE.forEach(([k, v], i) => {
    if (k === "n") lines.push([]);
    else if (k === "i") lines[lines.length - 1].push(<span key={i} className="xr__ind" />);
    else lines[lines.length - 1].push(<span key={i} className={`xr__${k}`}>{v}</span>);
  });
  return <pre className="xr__pre">{lines.map((l, i) => <span key={i} className="xr__ln"><b>{String(i + 1).padStart(2, "0")}</b>{l}</span>)}</pre>;
}

export default function Xray() {
  const box = useRef(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (reduced()) { el.style.setProperty("--r", "0px"); return; }
    let raf, x = 0.62, y = 0.55, tx = x, ty = y, inside = false, r = 0, tr = 110, last = 0;
    const move = (e) => {
      const b = el.getBoundingClientRect();
      inside = e.clientX > b.left && e.clientX < b.right && e.clientY > b.top && e.clientY < b.bottom;
      if (inside) { tx = (e.clientX - b.left) / b.width; ty = (e.clientY - b.top) / b.height; last = performance.now(); }
    };
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (!inside && now - last > 1200) { // idle: the lens wanders on its own
        const t = now / 1000;
        tx = 0.4 + 0.2 * Math.sin(t * 0.55); ty = 0.5 + 0.28 * Math.sin(t * 0.83 + 1);
      }
      tr = inside ? 130 : 96;
      x += (tx - x) * 0.12; y += (ty - y) * 0.12; r += (tr - r) * 0.1;
      el.style.setProperty("--x", `${(x * 100).toFixed(2)}%`);
      el.style.setProperty("--y", `${(y * 100).toFixed(2)}%`);
      el.style.setProperty("--r", `${r.toFixed(1)}px`);
    };
    addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", move); };
  }, []);

  return (
    <figure className="xr" ref={box} data-cursor="X-ray" aria-label="A product screen; a lens reveals the React code that builds it">
      <div className="xr__frame">
        {/* design layer */}
        <div className="xr__design" aria-hidden="true">
          <div className="xr__bar"><i /><i /><i /><span>Investigation · Frame 12</span></div>
          <div className="xr__card">
            <div className="xr__head"><div><small>Deviation</small><b>DV-2041</b></div><span className="xr__pill">In review</span></div>
            <div className="xr__prog"><i style={{ width: "68%" }} /></div>
            <p className="xr__progl"><span>Investigation</span><span>68%</span></p>
            <div className="xr__field"><small>Root cause</small><span>Seal integrity, line 4</span></div>
            <div className="xr__field"><small>CAPA owner</small><span><i className="xr__av" />R. Menon</span></div>
            <div className="xr__btnwrap">
              <span className="xr__btn">Sign &amp; submit</span>
              <span className="xr__sel"><i /><i /><i /><i /><em>Button / Primary · 100% × 44</em></span>
            </div>
            <span className="xr__red" style={{ top: "37%" }}><em>24</em></span>
          </div>
        </div>
        {/* code layer, seen through the lens */}
        <div className="xr__code" aria-hidden="true"><Code /></div>
        <span className="xr__lens" aria-hidden="true"><em>React</em></span>
      </div>
      <figcaption className="xr__cap"><span>Design</span><i /> <span>Hover to x-ray it</span><i /><span>Code</span></figcaption>
    </figure>
  );
}
