import { Label } from "./ui.jsx";

// Who I've designed for and with. Names are set in type: no logos are reproduced.
const CLIENTS = [
  { name: "Strides Pharma", meta: "Pharma ▪ 2025 – now" },
  { name: "Soccerverse", meta: "Gaming ▪ 2025" },
  { name: "Geekyants", meta: "Agency ▪ 2024 – 2025" },
  { name: "Fintech client, Dubai", meta: "Banking ▪ 2024" },
  { name: "Real estate client, Australia", meta: "Real estate ▪ 2024" },
  { name: "Cognizant", meta: "Enterprise ▪ 2021 – 2023" },
  { name: "Loblaw", meta: "Web platforms ▪ via Cognizant" },
  { name: "Etex", meta: "Website ▪ via Cognizant" },
];

export default function Clients() {
  return (
    <section className="clients wrap" aria-labelledby="clients-title">
      <Label as="h2" id="clients-title">Clients and teams ▪ 2021 – 2026</Label>
      <ul className="cells">
        {CLIENTS.map((c) => (
          <li key={c.name} className="cell">
            <span className="cell__name">{c.name}</span>
            <span className="cell__meta">{c.meta}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
