import { useEffect, useState } from "react";
import { Link } from "../router.jsx";
import { profile, projects } from "../data.js";
import { reducedMotion } from "../motion.jsx";
import { Arrow, Fit, Label, Parallax, Roll } from "./ui.jsx";

const lead = projects.find((p) => p.slug === "finance");

// The entrance plays once per page load, not on every return from a case study.
let entered = false;

export default function Hero() {
  const [enter] = useState(() => !entered && !reducedMotion());
  useEffect(() => { entered = true; }, []);

  return (
    <>
      <section id="top" className={`hero ${enter ? "is-entering" : ""}`} aria-labelledby="hero-title">
        <Fit as="h1" text="Sachin M" id="hero-title" className="hero__name" />
        <Link to={`/projects/${lead.slug}`} className="hero__media" aria-label={`${lead.title}, case study`}>
          <Parallax range={120}>
            <img src={lead.images[0].src} width={lead.images[0].w} height={lead.images[0].h} alt="" fetchPriority="high" />
          </Parallax>
          <span className="hero__cap">{lead.title} ▪ {lead.year}</span>
        </Link>
      </section>

      <section className="intro" aria-label="Introduction">
        <div className="intro__a">
          <Label>Intro</Label>
          <p>I’m Sachin M, a product designer and frontend developer in Bengaluru. I design products for pharma, fintech and enterprise teams, and then I build them in React.</p>
        </div>
        <figure className="intro__photo">
          <Parallax range={70}>
            <img src={profile.photo} width="800" height="1067" alt="Sachin M outdoors in Bengaluru, in aviator sunglasses, looking off to the side." loading="lazy" />
          </Parallax>
        </figure>
        <div className="intro__b">
          <p>Five years designing regulated pharma, fintech and enterprise software, from user research to production code. Now at Strides Pharma, and open to roles in the UAE, the Netherlands and Luxembourg, or remote.</p>
          <Link to="/#about" className="pill"><Roll text="About me" /><Arrow /></Link>
        </div>
      </section>
    </>
  );
}
