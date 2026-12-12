import { useRef, useState } from "react";
import { gsap, MOTION, useGSAP } from "../anim.js";
import { Fit, Label } from "./ui.jsx";
import { experience, education, certifications } from "../data.js";

function Plus() {
  return <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M6 1v10M1 6h10" /></svg>;
}

// A role: the line shows where, what and when; opening it shows the work.
function Role({ x, i }) {
  const [open, setOpen] = useState(i === 0);
  const id = `role-${i}`;
  return (
    <li className={`row ${open ? "is-open" : ""}`}>
      <h3 className="row__h">
        <button type="button" className="row__btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <span className="row__date">{x.period}</span>
          <span className="row__title">{x.company}</span>
          <span className="row__sum">{x.role}</span>
          <span className="row__icon"><Plus /></span>
        </button>
      </h3>
      <div className="row__more" id={id} inert={!open}>
        <div className="row__inner">
          <ul className="row__points">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
          {x.projects.length > 0 && (
            <ul className="row__tags" aria-label="Projects">{x.projects.map((p) => <li key={p}>{p}</li>)}</ul>
          )}
        </div>
      </div>
    </li>
  );
}

export default function Experience() {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      // The cream panel opens out to the full width as it arrives.
      gsap.fromTo(root.current, { clipPath: "inset(6% 5% 0% 5%)" }, {
        clipPath: "inset(0% 0% 0% 0%)", ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 20%", scrub: true },
      });
      // Each row slides in from below its rule, one after another.
      gsap.utils.toArray(".rows", root.current).forEach((list) => {
        gsap.from(list.querySelectorAll(".row"), {
          y: 40, autoAlpha: 0, duration: 1, stagger: 0.1,
          scrollTrigger: { trigger: list, start: "top 85%", once: true },
        });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section id="experience" ref={root} className="section field-cream" aria-labelledby="experience-title">
      <div className="wrap">
        <Fit text="Experience" id="experience-title" />
        <p className="section__note">Five years across pharma, agency and enterprise work, newest first. Open a role to see what I did there.</p>
        <ul className="rows">
          {experience.map((x, i) => <Role key={x.company} x={x} i={i} />)}
        </ul>

        <Label as="h3">Education</Label>
        <ul className="rows rows--static">
          {education.map((e) => (
            <li key={e.title} className="row">
              <div className="row__btn">
                <span className="row__date">{e.period}</span>
                <span className="row__title">{e.school}</span>
                <span className="row__sum">{e.title}{e.note ? <><br /><span className="row__note">{e.note}</span></> : null}</span>
              </div>
            </li>
          ))}
        </ul>
        <p className="certs"><span className="label">[ Certified in ]</span> {certifications.join(", ")}</p>
      </div>
    </section>
  );
}
