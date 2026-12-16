import { about, certifications, education, experience, process, profile, projects, stack } from "../data.js";
import { PiCube } from "react-icons/pi";
import { SiClaude, SiFigma, SiFramer, SiReact } from "react-icons/si";
import { aboutPortrait } from "../portraits.js";
import { usePageTitle } from "./Home.jsx";
import { Socials } from "../components/Footer.jsx";
import Services from "../components/Services.jsx";
import Contact from "../components/Contact.jsx";

const desk = projects.find((p) => p.slug === "care").images[0];

// Simple Icons has no Spline mark, so it gets a plain cube.
const LOGOS = { Figma: SiFigma, React: SiReact, Framer: SiFramer, Claude: SiClaude, Spline: PiCube };

function Rows({ items }) {
  return (
    <ul className="jrows">
      {items.map((r) => (
        <li key={r.title + r.where} data-appear>
          <h3 className="jrows__t">{r.title}</h3>
          <p className="jrows__m"><b>{r.where}</b><span>{r.period}</span></p>
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  usePageTitle("About");
  return (
    <>
      <section className="page-head wrap about-hero" aria-labelledby="about-title">
        <div>
          <h1 id="about-title" className="h1" data-appear>About me</h1>
          <p className="kicker" data-appear>{profile.name}</p>
          <p className="lead" data-appear>{about.intro}</p>
          {about.paragraphs.map((t) => <p className="lead" key={t.slice(0, 20)} data-appear>{t}</p>)}
          <div data-appear><Socials /></div>
        </div>
        <img className="about-hero__img" src={aboutPortrait.src} width={aboutPortrait.w} height={aboutPortrait.h} alt={aboutPortrait.alt} data-appear />
      </section>

      <Services id="what-i-do" variant="accordion" />

      <section className="block" aria-labelledby="journey-title">
        <div className="wrap side">
          <h2 id="journey-title" className="h2" data-appear>My journey in design</h2>
          <p className="lead" data-appear>Five years across consultancy, agency and in-house teams, from leading designers at Cognizant to designing and building pharma tools at Strides.</p>
          <Rows items={experience.map((e) => ({ title: e.role, where: e.company, period: e.period }))} />
        </div>
      </section>

      <section className="block" aria-labelledby="edu-title">
        <div className="wrap side">
          <h2 id="edu-title" className="h2" data-appear>Education</h2>
          <div>
            <Rows items={education.map((e) => ({ title: e.title, where: e.school, period: e.period }))} />
            <p className="lead certs" data-appear><b>Certifications:</b> {certifications.join(", ")}.</p>
          </div>
        </div>
      </section>

      <section className="block" aria-labelledby="stack-title">
        <div className="wrap side">
          <h2 id="stack-title" className="h2" data-appear>My tech stack</h2>
          <p className="lead" data-appear>The tools I reach for every week, from the first frame to the shipped component.</p>
          <ul className="tools">
            {stack.map((t) => {
              const Logo = LOGOS[t.name];
              return (
                <li key={t.name} data-appear>
                  <span className="tools__ic" aria-hidden="true"><Logo size={22} /></span>
                  <span><b>{t.name}</b><small>{t.body}</small></span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="block" aria-labelledby="how-title">
        <div className="wrap">
          <header className="head">
            <h2 id="how-title" className="h2" data-appear>How I work</h2>
            <p className="lead" data-appear>Research, design and code, done by the same person, so nothing gets lost between them.</p>
          </header>
          <ol className="bento">
            {process.map((p, i) => (
              <li key={p.title} className={`bento__card bento__card--${i}`} data-appear>
                <span className="bento__n">{String(i + 1).padStart(2, "0")}.</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
            <li className="bento__card bento__card--img" data-appear aria-hidden="true">
              <img src={desk.src} width={desk.w} height={desk.h} alt="" loading="lazy" />
            </li>
          </ol>
        </div>
      </section>

      <Contact />
    </>
  );
}
