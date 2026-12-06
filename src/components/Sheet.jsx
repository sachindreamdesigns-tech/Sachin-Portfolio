// Every section of the site is a sheet in the drawing set, numbered like one.
export const SHEETS = [
  { n: "01", id: "how", title: "How I work" },
  { n: "02", id: "work", title: "Work" },
  { n: "03", id: "about", title: "About" },
  { n: "04", id: "experience", title: "Experience" },
  { n: "05", id: "lab", title: "Lab" },
  { n: "06", id: "contact", title: "Contact" },
];

export const pad = (n) => String(n).padStart(2, "0");

export default function Sheet({ id, className = "", note, children }) {
  const sheet = SHEETS.find((s) => s.id === id);
  return (
    <section id={id} className={`sheet wrap ${className}`} aria-labelledby={`${id}-title`}>
      <header className="sheet__head">
        <p className="sheet__no">Sheet {sheet.n}</p>
        <h2 id={`${id}-title`} className="sheet__title">{sheet.title}</h2>
        {note && <p className="sheet__note">{note}</p>}
      </header>
      {children}
    </section>
  );
}
