import { PiCheckCircle } from "react-icons/pi";

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="pb-4">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-3 py-[6px]">
          <PiCheckCircle size={20} aria-hidden="true" className="flex-none text-accent" />
          {t}
        </li>
      ))}
    </ul>
  );
}
