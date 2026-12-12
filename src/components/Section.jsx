import { Fit } from "./ui.jsx";

// The home page's sections, in order. The nav is built from this list.
export const SECTIONS = [
  { id: "work", title: "Work" },
  { id: "experience", title: "Experience" },
  { id: "about", title: "About" },
  { id: "lab", title: "Lab" },
  { id: "contact", title: "Contact" },
];

// A section opens with its title set as wide as the page.
export default function Section({ id, title, note, className = "", ref, children }) {
  return (
    <section id={id} ref={ref} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <Fit text={title ?? SECTIONS.find((s) => s.id === id).title} id={`${id}-title`} />
        {note && <p className="section__note">{note}</p>}
        {children}
      </div>
    </section>
  );
}
