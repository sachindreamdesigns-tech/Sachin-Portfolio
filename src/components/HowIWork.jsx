import Section from "./Section.jsx";
import Xray from "./Xray.jsx";
import { process } from "../data.js";

export default function HowIWork() {
  return (
    <Section id="how" field="cobalt" className="how">
      <div className="how__grid">
        <div className="how__notes">
          <p className="how__lead">I draw the screen and I write the code that ships it, so nothing gets lost between Figma and production.</p>
          <ol className="steps">
            {process.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <Xray />
      </div>
    </Section>
  );
}
