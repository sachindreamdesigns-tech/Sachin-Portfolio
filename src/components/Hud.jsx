import React, { useEffect, useState } from "react";
import { usePath } from "../router.jsx";

const SECTIONS = [
  { id: "top", name: "Prologue" }, { id: "about", name: "I Person" }, { id: "work", name: "II Work" },
  { id: "experience", name: "III Journey" }, { id: "lab", name: "IV Proof" }, { id: "contact", name: "Epilogue" },
];

// Small technical readouts pinned to the corners: a live clock, and where you are on the page.
export default function Hud() {
  const path = usePath();
  const home = path === "/";
  const [time, setTime] = useState("");
  const [pct, setPct] = useState(0);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setPct(h > 0 ? Math.round((window.scrollY / h) * 100) : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [path]);

  useEffect(() => {
    if (!home) return;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => e.isIntersecting && setIdx(SECTIONS.findIndex((s) => s.id === e.target.id)));
    }, { rootMargin: "-45% 0px -50% 0px" });
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [home, path]);

  const sec = home ? SECTIONS[Math.max(0, idx)] : { name: "Case study" };
  return (
    <div className="hud" aria-hidden="true">
      <div className="hud__l"><span className="hud__dot" />BLR · 12.97°N 77.59°E · {time} IST</div>
      <div className="hud__r">
        <span>{home ? `${String(Math.max(0, idx) + 1).padStart(2, "0")} / ${String(SECTIONS.length).padStart(2, "0")}` : "—"} {sec.name}</span>
        <span className="hud__bar"><i style={{ width: `${pct}%` }} /></span>
        <span>{String(pct).padStart(3, "0")}%</span>
      </div>
    </div>
  );
}
