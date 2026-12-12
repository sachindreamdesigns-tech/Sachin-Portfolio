import { services } from "../data.js";
import { Accordion, CheckList } from "./ui.jsx";

export default function Services({ id = "services" }) {
  return (
    <section id={id} className="block services" aria-labelledby={`${id}-title`}>
      <div className="wrap half">
        <h2 id={`${id}-title`} className="h2" data-appear>What I can do for you</h2>
        <p className="lead" data-appear>As a product designer who also writes the code, I take a product from research to the React that ships it.</p>
        <div data-appear>
          <Accordion items={services.map((s) => ({ title: s.title, body: <CheckList items={s.items} /> }))} />
        </div>
      </div>
    </section>
  );
}
