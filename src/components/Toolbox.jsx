import { useEffect, useRef } from "react";
import { toolbox } from "../data.js";
import { MOTION } from "../anim.js";

// A small physics box: the bubbles fall in when the section comes into view, bump into each
// other, and can be picked up and thrown. It sleeps when everything has settled or the section
// is off screen. With reduced motion the bubbles are laid out already settled and stay still.
const GRAVITY = 2400;   // px/s²
const BOUNCE = 0.42;    // floor and ceiling
const WALL = 0.55;      // side walls
const HIT = 0.5;        // bubble on bubble
const STEP = 1 / 120;
const MAX_SPEED = 2600;

export default function Toolbox() {
  const arena = useRef(null);
  const els = useRef([]);

  useEffect(() => {
    const box = arena.current;
    const still = !matchMedia(MOTION).matches;
    let W = 0, H = 0, raf = 0, last = 0, calm = 0, seen = false, dropped = false;
    const B = toolbox.map((t, i) => ({ el: els.current[i], d: t.size, r: 0, x: 0, y: 0, vx: 0, vy: 0, a: 0, drag: null }));

    const measure = () => {
      W = box.clientWidth; H = box.clientHeight;
      const s = Math.min(1, Math.max(0.5, Math.sqrt((W * H) / (1120 * 560))));
      for (const b of B) { b.r = (b.d * s) / 2; b.el.style.setProperty("--d", `${b.r * 2}px`); }
    };
    const render = () => { for (const b of B) b.el.style.transform = `translate3d(${b.x - b.r}px,${b.y - b.r}px,0) rotate(${b.a}rad)`; };

    // Spread across the width with a golden-ratio scatter, so it looks loose but never random.
    const place = (above) => B.forEach((b, i) => {
      b.x = b.r + ((i * 0.618034 + 0.2) % 1) * Math.max(1, W - 2 * b.r);
      b.y = above ? -b.r - 30 - i * 90 : b.r + ((i * 0.381966) % 1) * Math.max(1, H - 2 * b.r);
      b.vx = b.vy = 0;
    });

    const keepIn = (b, inside) => {
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * WALL; }
      if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * WALL; }
      if (b.y > H - b.r) {
        b.y = H - b.r; b.vy = -Math.abs(b.vy) * BOUNCE;
        if (Math.abs(b.vy) < 60) b.vy = 0;
        b.vx *= 0.96; // rolling friction
      }
      if (inside && b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy) * BOUNCE; }
    };

    const step = (dt) => {
      for (const b of B) {
        if (b.drag) { b.vx *= 0.85; b.vy *= 0.85; continue; }
        b.vy += GRAVITY * dt;
        b.vx *= 0.999; b.vy *= 0.999;
        b.x += b.vx * dt; b.y += b.vy * dt;
        b.inside ||= b.y - b.r >= 0;
        keepIn(b, b.inside);
      }
      // Push overlapping bubbles apart and trade momentum. Heavier = bigger; a held bubble
      // doesn't give way, so you can shove the others around with it.
      for (let k = 0; k < 4; k++) {
        for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
          const p = B[i], q = B[j];
          const dx = q.x - p.x, dy = q.y - p.y, min = p.r + q.r, d2 = dx * dx + dy * dy;
          if (d2 >= min * min || d2 === 0) continue;
          const d = Math.sqrt(d2), nx = dx / d, ny = dy / d;
          const ip = p.drag ? 0 : 1 / (p.r * p.r), iq = q.drag ? 0 : 1 / (q.r * q.r), sum = ip + iq;
          if (!sum) continue;
          const push = (min - d) / sum;
          p.x -= nx * push * ip; p.y -= ny * push * ip;
          q.x += nx * push * iq; q.y += ny * push * iq;
          const vn = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
          if (vn < 0) {
            const jn = (-(1 + HIT) * vn) / sum;
            p.vx -= jn * ip * nx; p.vy -= jn * ip * ny;
            q.vx += jn * iq * nx; q.vy += jn * iq * ny;
          }
        }
        for (const b of B) if (!b.drag) keepIn(b, b.inside);
      }
      for (const b of B) b.a += (b.vx * dt) / b.r; // roll as they move
    };

    if (still) {
      // Settle once, out of sight, then show the result.
      measure(); place(false);
      B.forEach((b) => { b.inside = true; });
      for (let i = 0; i < 1400; i++) step(STEP);
      B.forEach((b) => { b.a = 0; });
      render();
      const ro = new ResizeObserver(() => { measure(); place(false); for (let i = 0; i < 1400; i++) step(STEP); B.forEach((b) => { b.a = 0; }); render(); });
      ro.observe(box);
      return () => ro.disconnect();
    }

    const loop = (now) => {
      let acc = Math.min(0.05, (now - last) / 1000);
      last = now;
      while (acc > 0) { step(Math.min(STEP, acc)); acc -= STEP; }
      render();
      const fast = B.some((b) => b.drag || !b.inside || Math.hypot(b.vx, b.vy) > 8);
      calm = fast ? 0 : calm + 1;
      raf = calm > 60 ? 0 : requestAnimationFrame(loop);
    };
    const wake = () => {
      calm = 0;
      if (!raf && seen && dropped) { last = performance.now(); raf = requestAnimationFrame(loop); }
    };
    const sleep = () => { cancelAnimationFrame(raf); raf = 0; };

    measure(); place(true); render();

    // Pick up and throw.
    const local = (e) => { const r = box.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const off = B.map((b) => {
      const down = (e) => {
        if (e.button > 0) return;
        e.preventDefault();
        b.el.setPointerCapture(e.pointerId);
        const p = local(e);
        b.drag = { ox: p.x - b.x, oy: p.y - b.y, t: performance.now() };
        b.vx = b.vy = 0; b.inside = true;
        b.el.classList.add("is-drag");
        wake();
      };
      const move = (e) => {
        if (!b.drag) return;
        const p = local(e), now = performance.now(), dt = Math.max(8, now - b.drag.t) / 1000;
        const x = Math.min(W - b.r, Math.max(b.r, p.x - b.drag.ox)), y = Math.min(H - b.r, Math.max(b.r, p.y - b.drag.oy));
        b.vx = b.vx * 0.4 + ((x - b.x) / dt) * 0.6; b.vy = b.vy * 0.4 + ((y - b.y) / dt) * 0.6;
        b.x = x; b.y = y; b.drag.t = now;
      };
      const up = () => {
        if (!b.drag) return;
        b.drag = null;
        const v = Math.hypot(b.vx, b.vy);
        if (v > MAX_SPEED) { b.vx *= MAX_SPEED / v; b.vy *= MAX_SPEED / v; }
        b.el.classList.remove("is-drag");
        wake();
      };
      b.el.addEventListener("pointerdown", down);
      b.el.addEventListener("pointermove", move);
      b.el.addEventListener("pointerup", up);
      b.el.addEventListener("pointercancel", up);
      return () => {
        b.el.removeEventListener("pointerdown", down);
        b.el.removeEventListener("pointermove", move);
        b.el.removeEventListener("pointerup", up);
        b.el.removeEventListener("pointercancel", up);
      };
    });

    // Drop them in the first time the box is well in view; pause whenever it leaves.
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { dropped = true; wake(); } else sleep();
    }, { threshold: 0.35 });
    io.observe(box);

    const ro = new ResizeObserver(() => {
      const w = W;
      measure();
      if (w && w !== W) B.forEach((b) => { b.x = Math.min(W - b.r, Math.max(b.r, (b.x / w) * W)); });
      wake();
    });
    ro.observe(box);

    return () => { sleep(); io.disconnect(); ro.disconnect(); off.forEach((f) => f()); };
  }, []);

  return (
    <section id="toolbox" className="tbx" aria-labelledby="toolbox-title">
      <div className="wrap">
        <header className="tbx__head">
          <h2 id="toolbox-title" className="h2" data-appear>What I bring to a project</h2>
          <p className="tbx__hint" data-appear><i aria-hidden="true" /> Toolbox. Pick one up and throw it.</p>
        </header>
        <ul className="sr-only">{toolbox.map((t) => <li key={t.name}>{t.name}</li>)}</ul>
        <div className="tbx__arena" ref={arena} aria-hidden="true">
          {toolbox.map((t, i) => (
            <span key={t.name} ref={(el) => { els.current[i] = el; }} className={`bub bub--${t.look}`}>{t.name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
