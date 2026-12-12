import { Split } from "../motion.jsx";

// The home page's sections, in order. The nav is built from this list.
export const SECTIONS = [
  { id: "work", title: "Work" },
  { id: "how", title: "How I work" },
  { id: "experience", title: "Experience" },
  { id: "about", title: "About" },
  { id: "lab", title: "Lab" },
  { id: "contact", title: "Contact" },
];

// field: the colour block the section sits on (paper, ink, cobalt or marigold).
export default function Section({ id, field = "paper", title, note, className = "", children }) {
  return (
    <section id={id} className={`section field-${field} ${className}`} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <header className="section__head" data-reveal>
          <h2 id={`${id}-title`} className="section__title"><Split text={title ?? SECTIONS.find((s) => s.id === id).title} /></h2>
          {note && <p className="section__note">{note}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
