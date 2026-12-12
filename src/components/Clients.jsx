import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "../anim.js";
import { Label } from "./ui.jsx";

// Who I've designed for and with. Names are set in type: no logos are reproduced.
const CLIENTS = [
  { name: "Strides Pharma", meta: "Pharma ▪ 2025 – now" },
  { name: "Soccerverse", meta: "Gaming ▪ 2025" },
  { name: "Geekyants", meta: "Agency ▪ 2024 – 2025" },
  { name: "Fintech client, Dubai", meta: "Banking ▪ 2024" },
  { name: "Real estate client, Australia", meta: "Real estate ▪ 2024" },
  { name: "Cognizant", meta: "Enterprise ▪ 2021 – 2023" },
  { name: "Loblaw", meta: "Web platforms ▪ via Cognizant" },
  { name: "Etex", meta: "Website ▪ via Cognizant" },
];

export default function Clients() {
  const root = useRef(null);
  // The cells arrive one after another, left to right and row by row.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.from(".cell", {
        autoAlpha: 0, y: 50, duration: 1, stagger: { each: 0.07, grid: "auto", from: "start" },
        scrollTrigger: { trigger: ".cells", start: "top 80%", once: true },
      });
      gsap.from(".cell__name", {
        yPercent: 40, duration: 1.2, stagger: 0.07,
        scrollTrigger: { trigger: ".cells", start: "top 80%", once: true },
      });
    });
    return () => mm.revert();
  }, { scope: root });
  return (
    <section className="clients wrap" ref={root} aria-labelledby="clients-title">
      <Label as="h2" id="clients-title">Clients and teams ▪ 2021 – 2026</Label>
      <ul className="cells">
        {CLIENTS.map((c) => (
          <li key={c.name} className="cell">
            <span className="cell__name">{c.name}</span>
            <span className="cell__meta">{c.meta}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
