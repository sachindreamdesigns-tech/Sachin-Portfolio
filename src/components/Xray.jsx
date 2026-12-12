import { useEffect, useRef } from "react";
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Detail A: a product screen as it looks in the design file. Wherever the lens goes,
// you see the React that ships it. The lens follows the pointer, or the arrow keys.
const CODE = [
  ["t", "<"], ["c", "Card"], ["a", " status"], ["p", "="], ["s", "\"review\""], ["t", ">"], ["n"],
  ["i"], ["t", "<"], ["c", "Header"], ["a", " id"], ["p", "="], ["s", "\"DV-2041\""], ["t", " />"], ["n"],
  ["i"], ["t", "<"], ["c", "Progress"], ["a", " value"], ["p", "={"], ["k", "0.68"], ["p", "}"], ["t", " />"], ["n"],
  ["i"], ["t", "<"], ["c", "Field"], ["a", " label"], ["p", "="], ["s", "\"Root cause\""], ["t", " />"], ["n"],
  ["i"], ["t", "<"], ["c", "Field"], ["a", " label"], ["p", "="], ["s", "\"CAPA owner\""], ["t", " />"], ["n"],
  ["i"], ["m", "{/* every edit is signed */}"], ["n"],
  ["i"], ["t", "<"], ["c", "Button"], ["a", " variant"], ["p", "="], ["s", "\"primary\""], ["n"],
  ["i"], ["i"], ["a", "onClick"], ["p", "={"], ["k", "signAndSubmit"], ["p", "}"], ["t", ">"], ["n"],
  ["i"], ["i"], ["x", "Sign and submit"], ["n"],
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
  return <pre className="xr__pre">{lines.map((l, i) => <span key={i} className="xr__ln">{l}</span>)}</pre>;
}

const clamp = (v) => Math.min(0.95, Math.max(0.05, v));

export default function Xray() {
  const box = useRef(null);
  const pos = useRef({ x: 0.3, y: 0.5 });

  const place = ({ x, y }) => {
    pos.current = { x: clamp(x), y: clamp(y) };
    box.current.style.setProperty("--x", `${(pos.current.x * 100).toFixed(2)}%`);
    box.current.style.setProperty("--y", `${(pos.current.y * 100).toFixed(2)}%`);
  };

  useEffect(() => { place(pos.current); }, []);

  // The first time it scrolls into view, the lens sweeps across the card once, to show it can be moved.
  // Any pointer or key input stops the sweep.
  const timers = useRef([]);
  const stopDemo = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    box.current?.classList.remove("is-demo");
  };
  useEffect(() => {
    const el = box.current;
    if (reducedMotion() || !("IntersectionObserver" in window)) return;
    const path = [[0.72, 0.28], [0.62, 0.78], [0.3, 0.5]];
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      el.classList.add("is-demo");
      path.forEach((pt, i) => timers.current.push(setTimeout(() => place({ x: pt[0], y: pt[1] }), 300 + i * 950)));
      timers.current.push(setTimeout(stopDemo, 300 + path.length * 950));
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); stopDemo(); };
  }, []);

  const onPointer = (e) => {
    if (timers.current.length) stopDemo();
    const b = box.current.getBoundingClientRect();
    place({ x: (e.clientX - b.left) / b.width, y: (e.clientY - b.top) / b.height });
  };

  const onKey = (e) => {
    if (timers.current.length) stopDemo();
    const step = e.shiftKey ? 0.15 : 0.05;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!d) return;
    e.preventDefault();
    place({ x: pos.current.x + d[0], y: pos.current.y + d[1] });
  };

  return (
    <figure className="xr">
      <div
        className="xr__frame field-paper" ref={box} tabIndex={0} onPointerMove={onPointer} onKeyDown={onKey}
        role="img" aria-label="A deviation investigation card in the design file. A round lens shows the React code that builds whatever it is over. Use the arrow keys to move it."
      >
        <div className="xr__design" aria-hidden="true">
          <p className="xr__bar">Investigation, frame 12</p>
          <div className="xr__card">
            <div className="xr__head"><div><small>Deviation</small><b>DV-2041</b></div><span className="xr__pill">In review</span></div>
            <div className="xr__prog"><i /></div>
            <p className="xr__progl"><span>Investigation</span><span>68%</span></p>
            <div className="xr__field"><small>Root cause</small><span>Seal integrity, line 4</span></div>
            <div className="xr__field"><small>CAPA owner</small><span>R. Menon</span></div>
            <div className="xr__btnwrap">
              <span className="xr__btn">Sign and submit</span>
              <span className="xr__spec">Button, primary: 100% × 44</span>
            </div>
          </div>
        </div>
        <div className="xr__code" aria-hidden="true"><Code /></div>
        <span className="xr__lens" aria-hidden="true" />
      </div>
      <figcaption>
        <b>Detail A.</b> Move the pointer over the screen, or focus it and use the arrow keys. The card is an illustration based on my pharma work, not a real record.
      </figcaption>
    </figure>
  );
}
