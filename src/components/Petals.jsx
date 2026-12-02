import React, { useEffect, useRef } from "react";
import { reduced } from "./motion.jsx";

// Sakura petals. They fall from the top (dir="down") or drift up from the bottom (dir="up").
// `level` is a number or a ref holding 0..1: how many petals are in the air.
const COLORS = ["#f7c6d1", "#f2a9ba", "#fbdde4", "#eeb3c3", "#f7c6d1", "#f2a9ba", "#fbdde4", "#eeb3c3", "#f7c6d1", "#f2a9ba", "#fbdde4", "#d9a441"]; // the last one: a rare gold fleck
export default function Petals({ level = 0.4, dir = "down", className = "" }) {
  const cv = useRef(null);
  useEffect(() => {
    if (reduced()) return;
    const c = cv.current, ctx = c.getContext("2d");
    let W = 0, H = 0, raf, visible = false;
    const size = () => { const r = c.parentElement.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; c.width = W * d; c.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    size();
    const ro = new ResizeObserver(size); ro.observe(c.parentElement);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(c);
    const lv = () => Math.max(0, Math.min(1, typeof level === "number" ? level : level.current || 0));
    const ps = [];
    const spawn = (anywhere) => {
      const s = 5 + Math.random() * 7, up = dir === "up";
      ps.push({
        x: Math.random() * W, y: anywhere ? Math.random() * H : up ? H + 20 : -20, s,
        vx: (Math.random() - 0.3) * 0.6, vy: (up ? -1 : 1) * (0.5 + Math.random() * 0.9) * (s / 9),
        rot: Math.random() * 6.28, spin: (Math.random() - 0.5) * 0.04, flip: Math.random() * 6.28, fs: 0.02 + Math.random() * 0.04,
        ph: Math.random() * 6.28, col: COLORS[(Math.random() * COLORS.length) | 0],
      });
    };
    let acc = 0;
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const L = lv(), t = now / 1000;
      acc += L * 0.22;
      while (acc > 1 && ps.length < 12 + 70 * L) { spawn(false); acc -= 1; }
      ctx.clearRect(0, 0, W, H);
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.vx += Math.sin(t * 0.9 + p.ph) * 0.012;
        p.x += p.vx; p.y += p.vy; p.rot += p.spin; p.flip += p.fs;
        if (p.y > H + 30 || p.y < -30 || p.x < -30 || p.x > W + 30) { ps.splice(i, 1); continue; }
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(Math.cos(p.flip), 1);
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = p.col;
        const s = p.s;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.95, -s * 0.55, s * 0.7, s * 0.75, 0, s);
        ctx.bezierCurveTo(-s * 0.7, s * 0.75, -s * 0.95, -s * 0.55, 0, -s);
        ctx.fill();
        // the little notch at the tip of a cherry petal
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath(); ctx.moveTo(-s * 0.18, -s * 1.02); ctx.lineTo(0, -s * 0.72); ctx.lineTo(s * 0.18, -s * 1.02); ctx.fill();
        ctx.restore();
      }
    };
    for (let i = 0; i < 12 * lv(); i++) spawn(true);
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [level, dir]);
  return <canvas ref={cv} className={`petals ${className}`} aria-hidden="true" />;
}
