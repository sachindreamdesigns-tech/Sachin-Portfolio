import { useEffect, useState } from "react";
import { Link } from "../router.jsx";
import { Blueprint } from "./Kanasu.jsx";
import { SHEETS, pad } from "./Sheet.jsx";
import { profile, hero } from "../data.js";

// The cover sheet. The name is the drawing's title, set across the whole sheet; the drawing
// plots itself once per visit, then a red-pencil note marks who is on the bench.
function usePlotOnce() {
  const [plot] = useState(() => {
    try { return !sessionStorage.getItem("plotted"); } catch { return true; }
  });
  useEffect(() => {
    try { sessionStorage.setItem("plotted", "1"); } catch {}
  }, []);
  return plot;
}

const istFormat = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });

// Local time in Bengaluru, so someone in Dubai or Amsterdam can see if it's a good time to write.
function LocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  return <span>Bengaluru, <time dateTime={now.toISOString()}>{istFormat.format(now)}</time> IST</span>;
}

export default function Cover() {
  const plot = usePlotOnce();
  return (
    <section id="top" className={`cover wrap ${plot ? "is-plotting" : ""}`} aria-labelledby="cover-title">
      <p className="cover__strip">
        <span>Sheet 00, cover</span>
        <span className="cover__strip-mid">Drawn and built by Sachin M</span>
        <LocalTime />
      </p>

      <h1 id="cover-title" className="cover__title">
        <span className="cover__name"><span>Sachin M</span></span>
      </h1>

      <div className="cover__body">
        <figure className="cover__drawing">
          <Blueprint />
          <figcaption>
            <span lang="kn">ಕನಸು</span> Kanasu means dream in Kannada. This is the view from the bench, drawn by me.
          </figcaption>
        </figure>

        <div className="cover__side">
          <p className="cover__line">{hero.headline}</p>
          <p className="cover__sub">{hero.sub}</p>
          <div className="cover__actions">
            <Link to="/#work" className="btn btn--primary">See the work</Link>
            <a href={profile.resume} download="Sachin_M_Resume.pdf" className="btn">Download resume (PDF)</a>
          </div>
          <dl className="tb">
            <div><dt>Role</dt><dd>{profile.title}</dd></div>
            <div><dt>Now at</dt><dd>Strides Pharma, {profile.location}</dd></div>
            <div><dt>Open to</dt><dd>{profile.relocation}</dd></div>
            <div><dt>Sheet</dt><dd className="num">00 of {pad(SHEETS.length)}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
