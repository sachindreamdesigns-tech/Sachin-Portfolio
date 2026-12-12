import { Link } from "../router.jsx";
import { Tag } from "./ui.jsx";

export const LAB_CARDS = [
  { tab: "xray", tag: "Design to code", title: "A design file with its React underneath", body: "Move a lens over a screen from the design file to see the code that ships it.", cover: "</>" },
  { tab: "audit", tag: "Pharma UX", title: "An audit trail you can try", body: "In pharma software you can't overwrite a number. Change one and see what gets recorded.", cover: "ALCOA+" },
];

// The template's "insights" row, filled with the working demos from my lab.
export default function LabTeaser() {
  return (
    <section className="block" aria-labelledby="lab-title">
      <div className="wrap">
        <header className="head">
          <h2 id="lab-title" className="h2" data-appear>From the lab</h2>
          <p className="lead" data-appear>Small working pieces from my day-to-day. They're real code, so open them and play.</p>
        </header>
        <ul className="posts">
          {LAB_CARDS.map((c, i) => (
            <li key={c.tab} data-appear>
              <Link to={`/lab#${c.tab}`} className="post" data-cursor="view">
                <span className={`post__cover post__cover--${i}`} aria-hidden="true"><span>{c.cover}</span></span>
                <span className="post__meta"><Tag>{c.tag}</Tag><span>Interactive</span></span>
                <span className="post__title">{c.title}</span>
                <span className="post__body">{c.body}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="center" data-appear><Link to="/lab" className="btn-o">Open the lab</Link></div>
      </div>
    </section>
  );
}
