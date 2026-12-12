import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { FiMoon, FiSun } from "react-icons/fi";
import { profile } from "../data.js";
import { Link, usePath } from "../router.jsx";
import { SECTIONS } from "./Section.jsx";
import Logo from "./Logo.jsx";
import { useIndicator } from "./useIndicator.js";
import { useFrame } from "../motion.jsx";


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
  const bar = useRef(null);

  // A marigold line under the nav shows how far down the page you are.
  useFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.current?.style.setProperty("--read", max > 0 ? (scrollY / max).toFixed(4) : 0);
  });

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
    <header className="nav field-ink" ref={bar}>
      <div className="wrap nav__inner">
        <Link to="/" className="nav__home" onClick={() => setMenu(false)}>
          <Logo />
          <span>Sachin M</span>
        </Link>
        <button type="button" className="nav__menu" aria-expanded={menu} aria-controls="nav-index" onClick={() => setMenu(!menu)}>
          {menu ? "Close" : "Menu"}
        </button>
        <nav id="nav-index" className={`nav__index ${menu ? "is-open" : ""}`} aria-label="Sections">
          <ol ref={list} className="ind">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <Link to={`/#${s.id}`} onClick={() => setMenu(false)} aria-current={active === s.id ? "location" : undefined}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="nav__tools">
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} title={theme === "dark" ? "Light theme" : "Dark theme"}>
            {theme === "dark" ? <FiSun key="sun" className="icon-in" aria-hidden="true" /> : <FiMoon key="moon" className="icon-in" aria-hidden="true" />}
          </button>
          <a href={profile.resume} download="Sachin_M_Resume.pdf" className="btn btn--small nav__cv">Resume</a>
        </div>
      </div>
    </header>
  );
}
