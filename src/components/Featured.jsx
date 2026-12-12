import { useRef } from "react";
import { Link } from "../router.jsx";
import { projects } from "../data.js";
import { gsap, MOTION, useGSAP } from "../anim.js";
import { Tag } from "./ui.jsx";

export const FEATURED = ["finance", "football-simulation-game", "real-estate", "care"].map((s) => projects.find((p) => p.slug === s));

// Project cards that stack: each one sticks near the top of the screen and shrinks back
// as the next card slides up over it.
export function Stack({ items = FEATURED }) {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const cards = gsap.utils.toArray(".stack__card", root.current);
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card.firstElementChild, {
          scale: 0.8, ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 12%", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <ul className="stack" ref={root}>
      {items.map((p, i) => (
        <li className="stack__card" key={p.slug} style={{ "--i": i }}>
          <Link to={`/projects/${p.slug}`} className="pcard" data-cursor="view" style={{ viewTransitionName: `shot-${p.slug}` }}>
            <img src={p.images[0].src} width={p.images[0].w} height={p.images[0].h} alt="" loading={i ? "lazy" : undefined} />
            <span className="pcard__text">
              <Tag solid>{p.sector}</Tag>
              <span className="pcard__title">{p.title}</span>
              <span className="pcard__sum">{p.summary}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Featured() {
  return (
    <section id="work" className="block" aria-labelledby="work-title">
      <div className="wrap">
        <header className="head">
          <h2 id="work-title" className="h2" data-appear>Featured projects</h2>
          <p className="lead" data-appear>Products I've designed for fintech, sport, real estate and healthcare teams, from the first interview to the shipped interface.</p>
        </header>
        <Stack />
        <div className="center" data-appear><Link to="/projects" className="btn-o">Browse all projects</Link></div>
      </div>
    </section>
  );
}
