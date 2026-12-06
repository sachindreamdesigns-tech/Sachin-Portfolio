import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { FiMoon, FiSun } from "react-icons/fi";
import { profile } from "../data.js";
import { Link, usePath } from "../router.jsx";
import { SHEETS } from "./Sheet.jsx";
import Logo from "./Logo.jsx";
import { useIndicator } from "./useIndicator.js";

const INDEX = SHEETS.filter((s) => s.id !== "how");

function useTheme() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);
  // The new theme is exposed from the button outwards, like a print developing.
  const toggle = (e) => {
    const root = document.documentElement;
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch {}
      flushSync(() => setTheme(next));
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const r = e.currentTarget.getBoundingClientRect();
    root.style.setProperty("--vt-x", `${r.left + r.width / 2}px`);
    root.style.setProperty("--vt-y", `${r.top + r.height / 2}px`);
    root.classList.add("vt-theme");
    document.startViewTransition(apply).finished.finally(() => root.classList.remove("vt-theme"));
  };
  return [theme, toggle];
}

export default function Nav() {
  const home = usePath() === "/";
  const [active, setActive] = useState("");
  const [menu, setMenu] = useState(false);
  const [theme, toggleTheme] = useTheme();
  const list = useRef(null);
  useIndicator(list, "a[aria-current]", active);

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
          <ol ref={list} className="ind">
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
            {theme === "dark" ? <FiSun key="sun" className="icon-in" aria-hidden="true" /> : <FiMoon key="moon" className="icon-in" aria-hidden="true" />}
          </button>
          <a href={profile.resume} download="Sachin_M_Resume.pdf" className="nav__cv">Resume</a>
        </div>
      </div>
    </header>
  );
}
