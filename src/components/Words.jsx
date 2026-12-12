import { useState } from "react";
import { kindWords } from "../data.js";

// The backdrop: a wall of screens from the projects.
const COLLAGE = ["finance-1", "football-2", "real-estate-1", "care-1", "hotel-1", "gaming-1"];

// Quotes pinned on the work like review comments. One card is open at a time; the first
// starts open. Each pin sits at x/y percent of the picture, and its card opens on the side
// with more room.
export default function Words() {
  const [open, setOpen] = useState(0);
  return (
    <section id="words" className="block" aria-labelledby="words-title">
      <div className="words">
        <div className="words__collage" aria-hidden="true">
          {COLLAGE.map((n) => <img key={n} src={`/work/${n}.webp`} alt="" loading="lazy" />)}
        </div>
        <span className="words__veil" aria-hidden="true" />

        <ul className="words__pins">
          {kindWords.map((w, i) => {
            const on = open === i;
            const pos = { "--x": `${w.x}%`, "--y": `${w.y}%` };
            return (
              <li key={w.name}>
                <button
                  type="button" className={`pin ${on ? "is-on" : ""}`} style={pos}
                  aria-expanded={on} aria-controls={`word-${i}`} onClick={() => setOpen(i)}
                >
                  <span aria-hidden="true">{w.initials}</span>
                  <span className="sr-only">Quote from {w.name}</span>
                </button>
                <figure id={`word-${i}`} className={`note ${w.x > 55 ? "note--left" : ""} ${on ? "is-on" : ""}`} style={pos} inert={!on}>
                  {w.tag && <p className="note__tag">{w.tag}</p>}
                  <blockquote><p>“{w.quote}”</p></blockquote>
                  <figcaption><b>{w.name}</b><span>{w.role}</span></figcaption>
                </figure>
              </li>
            );
          })}
        </ul>

        <header className="words__head">
          <div className="wrap">
            <p className="words__kick" data-appear><i aria-hidden="true" /> Kind words, pinned on the work</p>
            <h2 id="words-title" className="words__h2" data-appear>From the people I've designed with</h2>
          </div>
        </header>
      </div>
    </section>
  );
}
