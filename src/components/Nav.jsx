import { useEffect, useState } from "react";
import { projects } from "../data.js";
import { Link, usePath } from "../router.jsx";
import { SECTIONS } from "./Section.jsx";
import { Roll } from "./ui.jsx";
import { useFrame } from "../motion.jsx";

// The newest project with screens to show.
const latest = projects.find((p) => p.slug === "football-simulation-game");

export default function Nav() {
  const home = usePath() === "/";
  const [active, setActive] = useState("");
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useFrame(() => setScrolled(scrollY > 8));

  useEffect(() => {
    setActive("");
    if (!home) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
    }, { rootMargin: "-40% 0px -55% 0px" });
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [home]);

  useEffect(() => {
    if (!menu) return;
    const close = (e) => e.key === "Escape" && setMenu(false);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [menu]);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""} ${menu ? "is-open" : ""}`}>
      <Link to="/" className="nav__brand" onClick={() => setMenu(false)}>Sachin M</Link>
      <div className="nav__right">
        <Link to={`/projects/${latest.slug}`} className="nav__cell nav__latest">
          <img src={latest.images[0].src} width="32" height="32" alt="" />
          <span>Latest work: {latest.title}</span>
        </Link>
        <button type="button" className="nav__cell nav__menu" aria-expanded={menu} aria-controls="nav-index" onClick={() => setMenu(!menu)}>
          <Roll text={menu ? "Close" : "Menu"} />
        </button>
        <nav id="nav-index" className="nav__index" aria-label="Sections">
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <Link to={`/#${s.id}`} className="nav__cell" onClick={() => setMenu(false)} aria-current={active === s.id ? "location" : undefined}>
                  <Roll text={s.title} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
