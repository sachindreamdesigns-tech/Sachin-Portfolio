import { useEffect, useState } from "react";
import { Link } from "../router.jsx";
import { Blueprint } from "./Kanasu.jsx";
import { SHEETS } from "./Sheet.jsx";
import { profile, hero } from "../data.js";

// The cover sheet: the drawing, and a title block that carries the introduction.
// The drawing plots itself once per visit; after that it is simply there.
function usePlotOnce() {
  const [plot] = useState(() => {
    try { return !sessionStorage.getItem("plotted"); } catch { return true; }
  });
  useEffect(() => {
    try { sessionStorage.setItem("plotted", "1"); } catch {}
  }, []);
  return plot;
}

export default function Cover() {
  const plot = usePlotOnce();
  return (
    <section id="top" className={`cover wrap ${plot ? "is-plotting" : ""}`} aria-labelledby="cover-title">
      <div className="cover__sheet">
        <figure className="cover__drawing">
          <Blueprint />
          <figcaption>
            <span lang="kn">ಕನಸು</span> Kanasu means dream in Kannada. This is the view from the bench, drawn by me.
          </figcaption>
        </figure>

        <div className="tb">
          <h1 id="cover-title" className="tb__title">
            <span className="tb__name">Sachin M</span>
            <span className="tb__line">{hero.headline}</span>
          </h1>
          <p className="tb__sub">{hero.sub}</p>
          <dl className="tb__fields">
            <div><dt>Role</dt><dd>{profile.title}</dd></div>
            <div><dt>Now at</dt><dd>Strides Pharma, {profile.location}</dd></div>
            <div><dt>Open to</dt><dd>{profile.relocation}</dd></div>
            <div><dt>Sheet</dt><dd>00 of {SHEETS.length.toString().padStart(2, "0")}</dd></div>
          </dl>
          <div className="tb__actions">
            <Link to="/#work" className="btn btn--primary">See the work</Link>
            <a href={profile.resume} download="Sachin_M_Resume.pdf" className="btn">Download resume (PDF)</a>
          </div>
        </div>
      </div>
    </section>
  );
}
