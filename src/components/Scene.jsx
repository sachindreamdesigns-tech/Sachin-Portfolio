import React, { useEffect, useRef } from "react";

// A small hand-rolled 3D scene (no libraries). Layers of an interface float in space.
// Scroll progress p (0 → 1) takes them from wireframe → designed → built → shipped.
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const PANELS = [
  { w: 3.4, h: 2.2, kind: "dash", pos: [-0.9, 0.5, -1.0] },
  { w: 2.1, h: 3.2, kind: "mobile", pos: [2.2, -0.2, 0.9] },
  { w: 3.0, h: 2.0, kind: "form", pos: [-2.3, -0.9, 1.4] },
  { w: 2.4, h: 2.4, kind: "chart", pos: [1.0, 1.1, -2.4] },
  { w: 3.4, h: 1.3, kind: "code", pos: [0.2, -1.8, 0.2] },
];
const TOKENS = [
  { t: "<Button variant=\"primary\" />", at: [-3.2, 1.9, 1.6] },
  { t: "--radius: 14px;", at: [2.9, 1.5, -0.4] },
  { t: "const [open, setOpen] = useState(false)", at: [-3.6, -2.3, -0.6] },
  { t: "gap: var(--space-4);", at: [2.6, -2.2, 1.9] },
  { t: "aria-label=\"Close\"", at: [0.4, 2.6, 1.2] },
];

// Shapes inside a panel, in panel-local units (origin top-left).
function shapes(k, w, h) {
  const s = [];
  const bar = (x, y, ww, hh, accent) => s.push({ x, y, w: ww, h: hh, accent });
  const dot = (x, y, r, accent) => s.push({ x, y, r, accent });
  if (k === "dash") {
    bar(0.15, 0.15, w - 0.3, 0.28); dot(0.35, 0.29, 0.07);
    [0, 1, 2].forEach((i) => bar(0.15 + i * ((w - 0.3) / 3), 0.6, (w - 0.3) / 3 - 0.1, 0.6));
    [0.3, 0.55, 0.4, 0.8, 0.6, 0.95].forEach((v, i) => bar(0.2 + i * 0.5, h - 0.15 - v * 0.6, 0.3, v * 0.6, i === 5));
  } else if (k === "mobile") {
    bar(0.25, 0.2, w - 0.5, 0.18); dot(w / 2, 0.85, 0.28);
    bar(0.25, 1.35, w - 0.5, 0.14); bar(0.25, 1.6, (w - 0.5) * 0.7, 0.14);
    bar(0.25, h - 0.7, w - 0.5, 0.36, true);
  } else if (k === "form") {
    bar(0.2, 0.2, 1.2, 0.16);
    bar(0.2, 0.55, w - 0.4, 0.3); bar(0.2, 1.0, w - 0.4, 0.3);
    bar(w - 1.35, h - 0.5, 1.15, 0.3, true);
  } else if (k === "chart") {
    [0.5, 0.9, 0.65, 1.3, 1.0].forEach((v, i) => bar(0.25 + i * 0.4, h - 0.25 - v, 0.26, v, i === 3));
    bar(0.25, 0.25, 1.0, 0.14);
  } else if (k === "code") {
    [0.9, 2.1, 1.5].forEach((ww, i) => bar(0.25, 0.22 + i * 0.3, ww, 0.1, i === 1));
  }
  return s;
}

const hexToRgb = (hex) => {
  const h = hex.replace("#", "").trim();
  const f = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  return [parseInt(f.slice(0, 2), 16), parseInt(f.slice(2, 4), 16), parseInt(f.slice(4, 6), 16)];
};

export default function Scene({ progress, onFrame, still = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const cv = canvasRef.current;
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, dpr = 1, raf, visible = true;
    let colors = {};
    const readColors = () => {
      const st = getComputedStyle(document.documentElement);
      const g = (n) => hexToRgb(st.getPropertyValue(n) || "#888");
      colors = { fg: g("--fg"), bg: g("--bg"), accent: g("--accent"), panel: document.documentElement.dataset.theme === "light" ? [255, 255, 255] : [24, 24, 27] };
    };
    readColors();
    const mo = new MutationObserver(readColors);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const size = () => {
      const r = cv.parentElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv.parentElement);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(cv);

    const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    const move = (e) => { ptr.tx = (e.clientX / window.innerWidth - 0.5) * 2; ptr.ty = (e.clientY / window.innerHeight - 0.5) * 2; };
    window.addEventListener("pointermove", move);

    const stars = Array.from({ length: 70 }, (_, i) => ({ x: Math.sin(i * 12.9) * 6, y: Math.cos(i * 7.3) * 3.4, z: Math.sin(i * 3.1) * 5, s: 0.4 + (i % 5) * 0.2 }));
    let dp = progress.current, last = 0, t0 = performance.now();

    const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const time = (now - t0) / 1000;
      dp += (progress.current - dp) * 0.08;
      ptr.x += (ptr.tx - ptr.x) * 0.05; ptr.y += (ptr.ty - ptr.y) * 0.05;
      const p = still ? 0.62 : dp;
      const lead = still ? 1 : ease(clamp((p - 0.03) / 0.1)); // cover → story: scene slides right and brightens

      const spread = ease(clamp((p - 0.12) / 0.3)) * (1 - 0.8 * ease(clamp((p - 0.8) / 0.18)));
      const fillA = ease(clamp((p - 0.3) / 0.3));
      const build = ease(clamp((p - 0.5) / 0.25));
      const ship = ease(clamp((p - 0.8) / 0.18));
      const yaw = 0.55 + Math.sin(time * 0.25) * 0.12 + ptr.x * 0.35 - p * 1.1;
      const pitch = -0.32 + ptr.y * 0.18 + p * 0.12;
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const D = 9.5, F = Math.min(W, H * 1.35) * (W > 800 ? 0.95 : 1.05);
      const cx0 = W * (W > 800 ? 0.5 + 0.14 * lead : 0.5), cy0 = H * (W > 800 ? 0.5 : 0.25);

      const proj = (x, y, z) => {
        const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
        const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
        const s = F / (D - z2);
        return { x: cx0 + x1 * s, y: cy0 + y2 * s, z: z2, s };
      };

      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = 0.3 + 0.7 * lead;

      // floor grid
      ctx.lineWidth = 1;
      for (let i = -6; i <= 6; i++) {
        const a = (0.1 - Math.abs(i) * 0.012) * (1 - fillA * 0.4);
        if (a <= 0) continue;
        ctx.strokeStyle = rgba(colors.fg, a);
        let p1 = proj(i, 2.7, -6), p2 = proj(i, 2.7, 6);
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
        p1 = proj(-6, 2.7, i); p2 = proj(6, 2.7, i);
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      }
      // drifting points
      stars.forEach((st, i) => {
        const q = proj(st.x, st.y + Math.sin(time * 0.4 + i) * 0.12, st.z);
        ctx.fillStyle = rgba(colors.fg, 0.28 * st.s);
        ctx.fillRect(q.x, q.y, 1.6, 1.6);
      });

      // panels, far → near
      const items = PANELS.map((pn, i) => {
        const stack = [0, 0, i * 0.22 - 0.44];
        const px = pn.pos[0] * spread, py = pn.pos[1] * spread, pz = lerp3(stack[2], pn.pos[2], spread);
        const z = pz + Math.sin(time * 0.6 + i * 1.7) * 0.08 * spread;
        const corners = [[0, 0], [pn.w, 0], [pn.w, pn.h], [0, pn.h]].map(([x, y]) => proj(px - pn.w / 2 + x, py - pn.h / 2 + y, z));
        return { pn, i, px, py, z, corners, depth: proj(px, py, z).z };
      }).sort((a, b) => a.depth - b.depth);

      items.forEach(({ pn, i, px, py, z, corners }) => {
        const poly = (pts) => { ctx.beginPath(); pts.forEach((q, k) => (k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); };
        const local = (x, y) => proj(px - pn.w / 2 + x, py - pn.h / 2 + y, z);
        poly(corners);
        if (fillA > 0.01) { ctx.fillStyle = rgba(colors.panel, fillA * 0.92); ctx.fill(); }
        ctx.lineWidth = 1 + ship;
        ctx.strokeStyle = ship > 0.05 ? rgba(colors.accent, 0.35 + ship * 0.6) : rgba(colors.fg, 0.4 + 0.3 * spread);
        ctx.stroke();

        shapes(pn.kind, pn.w, pn.h).forEach((sh) => {
          const accentOn = sh.accent && build > 0.02;
          if (sh.r) {
            const c = local(sh.x, sh.y); ctx.beginPath(); ctx.arc(c.x, c.y, sh.r * c.s, 0, 6.283);
          } else {
            poly([local(sh.x, sh.y), local(sh.x + sh.w, sh.y), local(sh.x + sh.w, sh.y + sh.h), local(sh.x, sh.y + sh.h)]);
          }
          if (accentOn) { ctx.fillStyle = rgba(colors.accent, 0.25 + 0.7 * build); ctx.fill(); }
          else if (fillA > 0.4) { ctx.fillStyle = rgba(colors.fg, 0.09 * fillA); ctx.fill(); }
          ctx.lineWidth = 1; ctx.strokeStyle = rgba(accentOn ? colors.accent : colors.fg, accentOn ? 0.9 : 0.35);
          ctx.stroke();
        });

        const lab = proj(px - pn.w / 2, py - pn.h / 2 - 0.12, z);
        ctx.font = "500 10px 'JetBrains Mono', monospace";
        ctx.fillStyle = rgba(colors.fg, 0.35 + 0.35 * spread);
        ctx.fillText(`FIG.0${i + 1}`, lab.x, lab.y);
      });

      // floating code tokens appear in the build phase
      if (build > 0.02) {
        ctx.font = "500 11px 'JetBrains Mono', monospace";
        TOKENS.forEach((tk, i) => {
          const q = proj(tk.at[0] * spread, tk.at[1] * spread, tk.at[2] + Math.sin(time * 0.5 + i) * 0.1);
          ctx.fillStyle = rgba(i % 2 ? colors.accent : colors.fg, build * 0.75 * (1 - ship * 0.7));
          ctx.fillText(tk.t, q.x, q.y);
        });
      }

      if (onFrame && now - last > 120) {
        last = now;
        onFrame({ yaw: (yaw * 57.3).toFixed(1), pitch: (pitch * 57.3).toFixed(1), p });
      }
    };
    if (still) { frame(performance.now()); cancelAnimationFrame(raf); } else raf = requestAnimationFrame(frame);

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mo.disconnect(); window.removeEventListener("pointermove", move); };
  }, [still]);

  return <canvas ref={canvasRef} className="scene" aria-hidden="true" />;
}

const lerp3 = (a, b, t) => a + (b - a) * t;
