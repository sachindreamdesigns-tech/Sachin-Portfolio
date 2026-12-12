import { useEffect, useRef, useState } from "react";
import { Link } from "../router.jsx";
import { projects } from "../data.js";
import { gsap, MOTION, ScrollTrigger, useGSAP } from "../anim.js";
import { Fit } from "./ui.jsx";

// Each screenshot carries a view-transition name, so it grows into the case study's hero image.
const shotName = (slug) => ({ viewTransitionName: `shot-${slug}` });

// Title colour per project, picked from its screenshot so the title sits in the picture.
const TINT = {
  finance: "#f1eeff",
  "real-estate": "#151515",
  care: "#2a1717",
  "football-simulation-game": "#0d1650",
  hotel: "#eafff4",
  gaming: "#f6e8ff",
};

function Tile({ p, wide }) {
  const shot = p.images[0];
  return (
    <li className={`tile ${wide ? "tile--wide" : ""} ${shot ? "" : "tile--nda"}`} style={{ "--tint": TINT[p.slug] ?? "var(--text)" }}>
      <Link to={`/projects/${p.slug}`} className="tile__link">
        {shot
          ? <img className="tile__img" src={shot.src} width={shot.w} height={shot.h} alt="" loading="lazy" style={shotName(p.slug)} />
          : <span className="tile__hatch" aria-hidden="true" />}
        <span className="tile__bar">
          <h3 className="tile__title">{p.title}</h3>
          <span className="tile__meta">{p.year} ▪ {p.sector}{shot ? "" : " ▪ Under NDA"}</span>
        </span>
      </Link>
    </li>
  );
}

export default function Work() {
  const [all, setAll] = useState(false);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const root = useRef(null);

  // Each tile opens out from an inset frame as it scrolls in, and its picture settles from a zoom.
  // Scrubbed, so the motion follows the scroll exactly; re-run when "View all" adds tiles.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.utils.toArray(".tile__link", root.current).forEach((link) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: link, start: "top bottom", end: "top 35%", scrub: true } });
        tl.fromTo(link, { clipPath: "inset(14% 7% 0% 7%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" })
          .fromTo(link.querySelector(".tile__img, .tile__hatch"), { scale: 1.3 }, { scale: 1, ease: "none" }, 0)
          .from(link.querySelector(".tile__title"), { yPercent: 60, autoAlpha: 0, ease: "power2.out" }, 0.2);
      });
    });
    return () => mm.revert();
  }, { dependencies: [all], scope: root, revertOnUpdate: true });

  useEffect(() => { ScrollTrigger.refresh(); }, [all]);

  return (
    <section id="work" ref={root} className="section work" aria-labelledby="work-title">
      <div className="wrap">
        <Fit text="Selected work" id="work-title" />
        <ul className="tiles" id="tiles">
          {featured.map((p, i) => <Tile key={p.slug} p={p} wide={i === 0 || i === 3} />)}
          {all && rest.map((p) => <Tile key={p.slug} p={p} />)}
        </ul>
        <button type="button" className="tiles__all" aria-expanded={all} aria-controls="tiles" onClick={() => setAll(!all)}>
          <span>{all ? "Show fewer projects" : `View all ${projects.length} projects`}</span>
        </button>
      </div>
    </section>
  );
}
