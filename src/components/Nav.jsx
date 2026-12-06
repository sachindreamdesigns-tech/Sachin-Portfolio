import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { profile } from "../data.js";
import { Link, usePath } from "../router.jsx";
import { SHEETS } from "./Sheet.jsx";
import Logo from "./Logo.jsx";

const INDEX = SHEETS.filter((s) => s.id !== "how");

function useTheme() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    setTheme(next);
  };
  return [theme, toggle];
}

export default function Nav() {
  const home = usePath() === "/";
  const [active, setActive] = useState("");
  const [menu, setMenu] = useState(false);
  const [theme, toggleTheme] = useTheme();

  useEffect(() => {
    setActive("");
    if (!home) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
    }, { rootMargin: "-40% 0px -55% 0px" });
    SHEETS.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [home]);

  useEffect(() => {
    if (!menu) return;
    const close = (e) => e.key === "Escape" && setMenu(false);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [menu]);

  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <Link to="/" className="nav__home" onClick={() => setMenu(false)}>
          <Logo />
          <span>Sachin M</span>
        </Link>
        <button type="button" className="nav__menu" aria-expanded={menu} aria-controls="nav-index" onClick={() => setMenu(!menu)}>
          {menu ? "Close" : "Index"}
        </button>
        <nav id="nav-index" className={`nav__index ${menu ? "is-open" : ""}`} aria-label="Sheet index">
          <ol>
            {INDEX.map((s) => (
              <li key={s.id}>
                <Link to={`/#${s.id}`} onClick={() => setMenu(false)} aria-current={active === s.id ? "location" : undefined}>
                  <span className="nav__n" aria-hidden="true">{s.n}</span>{s.title}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="nav__tools">
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} title={theme === "dark" ? "Whiteprint (light)" : "Blueprint (dark)"}>
            {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
          <a href={profile.resume} download="Sachin_M_Resume.pdf" className="nav__cv">Resume</a>
        </div>
      </div>
    </header>
  );
}
