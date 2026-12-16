import { useRef } from "react";
import { Link } from "../router.jsx";
import { about, experience, facts, intro, profile } from "../data.js";
import { gsap, MOTION, useGSAP } from "../anim.js";
import { heroPortrait } from "../portraits.js";
import { Count, HiBubble } from "./ui.jsx";
import { Socials } from "./Footer.jsx";
import Services from "./Services.jsx";

// The back of the card: my work-from-home desk.
const back = { src: "/about/desk.webp", w: 335, h: 597 };
const WIDE = "(min-width: 1000px)";

// The opening of the home page: hero, services and about me share one photo card.
// The card stays on screen while these three scroll past: it slides to the right,
// turns over to show my desk during "What I can do", and turns back, tilted, for "About me".
export default function Stage() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Page load: the card swings up flat, the words fade in either side, and the badge pops.
    mm.add(MOTION, () => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".flip__intro", { rotateX: 38, y: 90, scale: 0.86, autoAlpha: 0, duration: 1.4 })
        .from(".hero__name, .hero__word, .hero__line", { autoAlpha: 0, y: 30, duration: 1.1, stagger: 0.08 }, 0.35)
        .from(".stage .hi", { scale: 0, rotate: -40, duration: 0.9, ease: "back.out(1.8)" }, 0.75);
    });

    // Scroll: only on wide screens, where the card has its own column to move into.
    mm.add(`${MOTION} and ${WIDE}`, () => {
      const toSide = () => Math.min(window.innerWidth - 40, 1120) * 0.31;
      const s = { transformPerspective: 1400 };
      const A = { ...s, rotateY: 0, rotateZ: 0, scale: 1 };
      const B = { ...s, rotateY: 162, rotateZ: 7, scale: 0.86 };
      const C = { ...s, rotateY: 340, rotateZ: -4, scale: 0.92 };

      gsap.fromTo(".flip", { x: 0 }, {
        x: toSide, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom 15%", scrub: 0.6, invalidateOnRefresh: true },
      });
      gsap.fromTo(".flip__inner", A, {
        ...B, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom 15%", scrub: 0.6 },
      });
      gsap.fromTo(".flip__inner", B, {
        ...C, ease: "none", immediateRender: false,
        scrollTrigger: { trigger: "#about-me", start: "top bottom", end: "top 25%", scrub: 0.6 },
      });
      gsap.to(".stage .hi", { autoAlpha: 0, scale: 0.6, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "30% top", scrub: true } });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <div className="stage" ref={root}>
      <div className="stage__track" aria-hidden="true"><div className="stage__pin">
        <div className="flip">
          <div className="flip__intro">
            <div className="flip__inner">
              <img className="flip__face" src={heroPortrait.src} alt="" width={heroPortrait.w} height={heroPortrait.h} fetchPriority="high" />
              <img className="flip__face flip__face--back" src={back.src} alt="" width={back.w} height={back.h} />
            </div>
          </div>
          <HiBubble />
        </div>
      </div></div>

      <section id="top" className="hero" aria-labelledby="hero-title">
        <div className="wrap hero__grid">
          <h1 id="hero-title" className="hero__title">
            <span className="hero__left">
              <span className="hero__name">{profile.name}</span>
              <span className="hero__word">{intro.first}</span>
            </span>
            <span className="hero__right">
              <span className="hero__word">{intro.second}</span>
            </span>
          </h1>
          <p className="hero__line">{intro.line}</p>
        </div>
      </section>

      <Services />

      <section id="about-me" className="block aboutme" aria-labelledby="about-me-title">
        <div className="wrap"><div className="aboutme__grid">
          <h2 id="about-me-title" className="h2" data-appear>About me</h2>
          <p className="lead" data-appear>{about.intro.split(". ").slice(0, 2).join(". ")}.</p>
          <dl className="stats" data-appear>
            {facts.slice(0, 3).map((f) => {
              const n = parseInt(f.value, 10);
              const suffix = f.value.replace(String(n), "");
              return (
                <div key={f.label}>
                  <dt>{f.label[0].toUpperCase() + f.label.slice(1)}</dt>
                  <dd><Count value={n} suffix={suffix} /></dd>
                </div>
              );
            })}
          </dl>
          <div className="ladder" data-appear>
            <p className="ladder__label">Where I've worked</p>
            <ol>
              {experience.map((e) => (
                <li key={e.company}>
                  <span className="ladder__when">{e.period}</span>
                  <b>{e.company}</b>
                  <span>{e.role}</span>
                </li>
              ))}
            </ol>
          </div>
          <dl className="reach" data-appear>
            <div><dt>Email :</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
            <div><dt>Based in :</dt><dd>{profile.location}</dd></div>
          </dl>
          <div data-appear><Socials /></div>
          <div data-appear><Link to="/about" className="btn-o">My story</Link></div>
        </div></div>
      </section>
    </div>
  );
}
