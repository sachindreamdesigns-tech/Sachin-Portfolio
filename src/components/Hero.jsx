import { useEffect, useRef, useState } from "react";
import { Link } from "../router.jsx";
import { profile, projects } from "../data.js";
import { gsap, MOTION, SplitText, useGSAP } from "../anim.js";
import { Arrow, Fit, Label, Parallax, Roll, useMagnet } from "./ui.jsx";

const lead = projects.find((p) => p.slug === "finance");

// The entrance plays once per page load, not on every return from a case study.
let entered = false;

export default function Hero() {
  const [enter] = useState(() => !entered);
  useEffect(() => { entered = true; }, []);
  const hero = useRef(null);
  const intro = useRef(null);
  const pill = useRef(null);
  useMagnet(pill);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      // One master timeline for the entrance, so every overlap is set relative to the others.
      if (enter) {
        const tl = gsap.timeline();
        tl.from(".hero__name .char", { yPercent: 115, rotate: 8, duration: 1.3, stagger: 0.05 })
          .from(document.querySelector(".nav"), { yPercent: -100, duration: 0.9 }, 0.25)
          .fromTo(".hero__media", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" }, 0.35)
          .from(".hero__media img", { scale: 1.35, duration: 2, ease: "expo.out" }, "<0.2")
          .from(".hero__cap", { autoAlpha: 0, y: 12, duration: 0.6 }, "-=1.1");
      }
      // Scrolling away: the name sinks slowly behind the picture.
      gsap.to(".hero__name .fit__in", {
        yPercent: 45, ease: "none",
        scrollTrigger: { trigger: hero.current, start: "top top", end: "bottom top", scrub: true },
      });
    });
    return () => mm.revert();
  }, { scope: hero });

  // The intro reads itself in: each word brightens as it passes the middle of the screen.
  useGSAP(() => {
    const splits = [...intro.current.querySelectorAll(".intro__a p, .intro__b p")].map((p) => SplitText.create(p, { type: "words" }));
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      splits.forEach((sp) => gsap.fromTo(sp.words, { opacity: 0.16 }, {
        opacity: 1, ease: "none", stagger: 0.1,
        scrollTrigger: { trigger: sp.elements[0], start: "top 82%", end: "bottom 48%", scrub: true },
      }));
      gsap.fromTo(".intro__photo", { clipPath: "inset(18% 18% 18% 18%)" }, {
        clipPath: "inset(0% 0% 0% 0%)", ease: "none",
        scrollTrigger: { trigger: ".intro__photo", start: "top bottom", end: "center 55%", scrub: true },
      });
    });
    return () => { mm.revert(); splits.forEach((sp) => sp.revert()); };
  }, { scope: intro });

  return (
    <>
      <section id="top" ref={hero} className="hero" aria-labelledby="hero-title">
        <Fit as="h1" text="Sachin M" id="hero-title" className="hero__name" reveal={enter ? "none" : "scroll"} />
        <Link to={`/projects/${lead.slug}`} className="hero__media" aria-label={`${lead.title}, case study`}>
          <Parallax range={120}>
            <img src={lead.images[0].src} width={lead.images[0].w} height={lead.images[0].h} alt="" fetchPriority="high" />
          </Parallax>
          <span className="hero__cap">{lead.title} ▪ {lead.year}</span>
        </Link>
      </section>

      <section className="intro" ref={intro} aria-label="Introduction">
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
          <Link to="/#about" className="pill" ref={pill}><Roll text="About me" /><Arrow /></Link>
        </div>
      </section>
    </>
  );
}
