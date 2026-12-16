import { useRef } from "react";
import { services } from "../data.js";
import { gsap, MOTION, ScrollTrigger, useGSAP } from "../anim.js";
import { Accordion, CheckList } from "./ui.jsx";

// "What I can do". On the home page every service is open, and scrolling writes it in: the
// title fills from faint to full colour, its rule draws across and the skills slide in.
// The About page keeps the accordion.
export default function Services({ id = "services", variant = "list" }) {
  const root = useRef(null);

  useGSAP(() => {
    if (variant !== "list") return;
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.utils.toArray(".svc", root.current).forEach((row) => {
        const st = { trigger: row, start: "top 88%", end: "top 52%", scrub: 0.5 };
        gsap.fromTo(row.querySelector(".svc__t"), { backgroundPositionX: "100%" }, { backgroundPositionX: "0%", ease: "none", scrollTrigger: st });
        gsap.fromTo(row.querySelector(".svc__rule"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: st });
        gsap.fromTo(row.querySelectorAll(".svc__items li"), { opacity: 0, x: -14 }, {
          opacity: 1, x: 0, duration: 0.5, stagger: 0.06, ease: "power2.out",
          scrollTrigger: { trigger: row, start: "top 70%", toggleActions: "play none none reverse" },
        });
        // The row in the reading line gets an accent number.
        ScrollTrigger.create({ trigger: row, start: "top 60%", end: "bottom 40%", toggleClass: { targets: row, className: "is-on" } });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section id={id} className={`block services services--${variant}`} ref={root} aria-labelledby={`${id}-title`}>
      <div className={`wrap ${variant === "list" ? "half" : "side"}`}>
        <h2 id={`${id}-title`} className="h2" data-appear>What I can do for you</h2>
        <p className="lead" data-appear>As a product designer who also writes the code, I take a product from research to the React that ships it.</p>
        {variant === "list" ? (
          <ol className="svcs">
            {services.map((s, i) => (
              <li className="svc" key={s.title}>
                <span className="svc__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="svc__t">{s.title}</h3>
                <ul className="svc__items">{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
                <span className="svc__rule" aria-hidden="true" />
              </li>
            ))}
          </ol>
        ) : (
          <div data-appear>
            <Accordion items={services.map((s) => ({ title: s.title, body: <CheckList items={s.items} /> }))} />
          </div>
        )}
      </div>
    </section>
  );
}

