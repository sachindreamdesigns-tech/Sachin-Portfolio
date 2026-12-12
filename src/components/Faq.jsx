import { faq } from "../data.js";
import { Accordion } from "./ui.jsx";

export default function Faq() {
  return (
    <section id="faq" className="block" aria-labelledby="faq-title">
      <div className="wrap faq">
        <header className="faq__head">
          <h2 id="faq-title" className="h2" data-appear>Frequently asked questions</h2>
          <p className="lead" data-appear>The questions I hear most from recruiters and teams. If yours isn't here, ask me directly.</p>
        </header>
        <div data-appear>
          <Accordion numberStyle="split" items={faq.map((f) => ({ title: f.q, body: <p className="acc__text">{f.a}</p> }))} />
        </div>
      </div>
    </section>
  );
}
