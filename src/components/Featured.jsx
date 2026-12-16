import { useRef } from "react";
import { Link } from "../router.jsx";
import { projects } from "../data.js";
import { gsap, MOTION, useGSAP } from "../anim.js";
import { PiArrowUpRightBold } from "react-icons/pi";
import { Tag } from "./ui.jsx";

const find = (slug) => projects.find((p) => p.slug === slug);

// The projects on the home page, each with a short tab name and a colour pair.
const WORK = [
  { slug: "finance", tab: "fintech", theme: "lime" },
  { slug: "football-simulation-game", tab: "gaming", theme: "orange" },
  { slug: "real-estate", tab: "real estate", theme: "cream" },
  { slug: "care", tab: "healthcare", theme: "navy" },
  { slug: "hotel", tab: "food", theme: "lilac" },
  { slug: "gaming", tab: "launch", theme: "lime" },
].map((w) => ({ ...w, p: find(w.slug) }));

export const FEATURED = WORK.map((w) => w.p);

// The last word of the title is set in the italic serif.
function Title({ text }) {
  const i = text.lastIndexOf(" ");
  return <>{text.slice(0, i)} <em>{text.slice(i + 1)}</em></>;
}

// A round badge whose ring of text turns slowly.
function Badge({ n }) {
  const id = `fw-ring-${n}`;
  return (
    <span className="fw__badge" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="fw__ring">
        <defs><path id={id} d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs>
        <text><textPath href={`#${id}`} textLength="236">SACHIN M ✦ PROJECT {n} ✦ CASE STUDY ✦</textPath></text>
      </svg>
      <svg viewBox="0 0 24 24" className="fw__star"><path d="M12 1c.6 6.2 4.8 10.4 11 11-6.2.6-10.4 4.8-11 11-.6-6.2-4.8-10.4-11-11C7.2 11.4 11.4 7.2 12 1Z" /></svg>
    </span>
  );
}

// Selected work as a deck of folder cards. Each card sticks under the nav and the next one
// slides over it; every card's tab lands in its own slot of the tab row, so the row fills up
// as you scroll. The covered card dims.
export default function Featured() {
  const root = useRef(null);
  const n = (i) => String(i + 1).padStart(2, "0");

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const cards = gsap.utils.toArray(".fw__card", root.current);
      cards.slice(0, -1).forEach((card, i) => {
        gsap.fromTo(card.querySelector(".fw__shade"), { opacity: 0 }, {
          opacity: 1, ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 40%", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  // The empty tabs in the row are links too: they jump to their card.
  const go = (e, slug) => {
    e.preventDefault();
    const el = document.getElementById(`fw-${slug}`);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 40, behavior: matchMedia(MOTION).matches ? "smooth" : "auto" });
  };

  return (
    <section id="work" className="fw" ref={root} aria-labelledby="work-title">
      <div className="wrap">
        <header className="fw__head">
          <div>
            <p className="fw__kicker" data-appear>( Featured work )</p>
            <h2 id="work-title" className="fw__h2" data-appear>Six products, from fintech to <em>football.</em></h2>
          </div>
          <p className="fw__lead" data-appear>Designed from the first interview to the shipped interface, for teams in Dubai, the UK, Australia and India.</p>
        </header>

        <ol className="fw__deck" style={{ "--count": WORK.length }}>
          {WORK.map(({ p, tab, theme, slug }, i) => (
            <li key={slug} id={`fw-${slug}`} className={`fw__card fw--${theme}`} style={{ "--i": i }}>
              {i === 0 && (
                <ul className="fw__slots" aria-label="Jump to a project">
                  {WORK.map((w, k) => (
                    <li key={w.slug} style={{ "--i": k }}>
                      <a href={`#fw-${w.slug}`} onClick={(e) => go(e, w.slug)}><span className="fw__n">{n(k)}</span> {w.tab}</a>
                    </li>
                  ))}
                </ul>
              )}
              <span className="fw__tab" aria-hidden="true"><span className="fw__n">{n(i)}</span> {tab}</span>
              <article className="fw__body">
                <div className="fw__text">
                  <p className="fw__meta"><i /> {p.year} ▪ {p.role}</p>
                  <h3 className="fw__title"><Title text={p.title} /></h3>
                  <p className="fw__desc">{p.summary}</p>
                  <div className="fw__foot">
                    <p className="fw__tags">{[p.sector, p.client, p.result].filter(Boolean).join(" · ")}</p>
                    <Link to={`/projects/${slug}`} className="fw__btn" data-cursor="view">
                      View case study
                      <span className="fw__arrow" aria-hidden="true"><PiArrowUpRightBold size={18} /></span>
                    </Link>
                  </div>
                </div>
                <Link to={`/projects/${slug}`} className="fw__media" tabIndex={-1} aria-hidden="true">
                  <span className="fw__frame" style={{ viewTransitionName: `shot-${slug}` }}>
                    <img src={p.images[0].src} width={p.images[0].w} height={p.images[0].h} alt="" loading={i ? "lazy" : undefined} />
                  </span>
                  <Badge n={n(i)} />
                </Link>
                <span className="fw__shade" aria-hidden="true" />
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// The Projects page keeps the simpler stacked cards.
export function Stack({ items = FEATURED.slice(0, 4) }) {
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
        <li className="stack__card" key={p.slug}>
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
