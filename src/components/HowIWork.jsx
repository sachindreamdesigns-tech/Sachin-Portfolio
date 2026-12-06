import Sheet from "./Sheet.jsx";
import Xray from "./Xray.jsx";
import { process } from "../data.js";

export default function HowIWork() {
  return (
    <Sheet id="how" className="how">
      <div className="how__grid">
        <Xray />
        <div className="how__notes">
          <p className="how__lead">I draw the screen and I write the code that ships it, so nothing gets lost between Figma and production.</p>
          <h3 className="how__sub">General notes</h3>
          <ol className="notes">
            {process.map((s) => <li key={s.title}><p><b>{s.title}.</b> {s.body}</p></li>)}
          </ol>
        </div>
      </div>
    </Sheet>
  );
}
