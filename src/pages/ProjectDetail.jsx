import { useRef } from "react";
import { Link } from "../router.jsx";
import { gsap, MOTION, useGSAP } from "../anim.js";
import { usePageTitle } from "./Home.jsx";
import { projects } from "../data.js";
import { Arrow, Fit, Label, Parallax, Roll } from "../components/ui.jsx";

// Shares its view-transition name with the same screenshot on the home page, so it grows into place.
const shotName = (slug) => ({ viewTransitionName: `shot-${slug}` });

export default function ProjectDetail({ slug }) {
  const idx = projects.findIndex((p) => p.slug === slug);
  const p = projects[idx];
  usePageTitle(p ? p.title : "Project not found");
  const root = useRef(null);
  useGSAP(() => {
    if (!root.current) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.from(".case__lead, .cells--case .cell", { y: 30, autoAlpha: 0, duration: 1, stagger: 0.07, delay: 0.3 });
      gsap.utils.toArray(".case__note", root.current).forEach((note) => {
        gsap.from(note.children, { y: 40, autoAlpha: 0, duration: 1, stagger: 0.12, scrollTrigger: { trigger: note, start: "top 85%", once: true } });
      });
      gsap.utils.toArray(".case__view img", root.current).forEach((img) => {
        gsap.fromTo(img, { clipPath: "inset(10% 6% 10% 6%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "top 40%", scrub: true } });
      });
    });
    return () => mm.revert();
  }, { dependencies: [slug], scope: root, revertOnUpdate: true });

  if (!p) {
    return (
      <section className="case__head wrap">
        <Fit as="h1" text="Not found" />
        <p className="case__lead">There’s no project at this address. It may have been renamed.</p>
        <Link to="/#work" className="pill"><Roll text="See all projects" /><Arrow /></Link>
      </section>
    );
  }

  const next = projects[(idx + 1) % projects.length];
  const [hero, ...rest] = p.images;

  return (
    <article className="case" ref={root}>
      <header className="case__head wrap">
        <p className="case__top">
          <Link to="/#work" className="case__back"><Roll text="Back to all work" /></Link>
          <Label as="span">{p.sector} ▪ {p.year}</Label>
        </p>
        <Fit as="h1" text={p.title} />
        <div className="case__intro">
          <p className="case__lead">{p.summary}</p>
          <dl className="cells cells--case">
            <div className="cell"><dt className="cell__meta">Client</dt><dd>{p.client}</dd></div>
            <div className="cell"><dt className="cell__meta">My part</dt><dd>{p.role}</dd></div>
            <div className="cell"><dt className="cell__meta">Year</dt><dd>{p.year}</dd></div>
            {p.result && <div className="cell"><dt className="cell__meta">Result</dt><dd>{p.result}</dd></div>}
          </dl>
        </div>
      </header>

      {hero
        ? (
          <figure className="case__hero wrap">
            <div className="case__frame">
              <Parallax range={100}>
                <img src={hero.src} width={hero.w} height={hero.h} alt={hero.alt} fetchPriority="high" style={shotName(p.slug)} />
              </Parallax>
            </div>
          </figure>
        )
        : <p className="case__nda wrap"><span className="label">[ Under NDA ]</span> {p.note}</p>}

      <div className="case__notes wrap">
        {p.sections.map((s) => (
          <section key={s.heading} className="case__note">
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </section>
        ))}
      </div>

      {rest.map((im) => (
        <figure key={im.src} className="case__view wrap">
          <img src={im.src} width={im.w} height={im.h} alt={im.alt} loading="lazy" />
          <figcaption className="label">[ {im.alt} ]</figcaption>
        </figure>
      ))}

      <nav className="case__next wrap" aria-label="Next project">
        <Label as="p">Next project</Label>
        <Link to={`/projects/${next.slug}`} className="tile tile--wide tile__link case__next-link">
          {next.images[0]
            ? <img className="tile__img" src={next.images[0].src} width={next.images[0].w} height={next.images[0].h} alt="" loading="lazy" style={shotName(next.slug)} />
            : <span className="tile__hatch" aria-hidden="true" />}
          <span className="tile__bar">
            <span className="tile__title">{next.title}</span>
            <span className="tile__meta">{next.year} ▪ {next.sector}</span>
          </span>
        </Link>
      </nav>
    </article>
  );
}
