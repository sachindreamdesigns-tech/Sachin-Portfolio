import React, { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { Link, usePath } from "../router.jsx";

const links = [
  { label: "Work", id: "work" },
  { label: "Lab", id: "lab" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

function useTheme() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || "dark");
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    setTheme(next);
  };
  return [theme, toggle];
}

export default function Nav() {
  const path = usePath();
  const home = path === "/";
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [top, setTop] = useState(true);
  const [active, setActive] = useState("");
  const [theme, toggleTheme] = useTheme();

  // Hide on scroll down, come back on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setSolid(y > 24); setTop(y < 70);
      if (Math.abs(y - last) > 8) { setHidden(y > last && y > 240); last = y; }
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Highlight the section you're reading.
  useEffect(() => {
    setActive("");
    if (!home) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [home, path]);

  return (
    <header className={`nav ${solid ? "nav--solid" : ""} ${hidden ? "nav--hidden" : ""} ${home && top ? "nav--cover" : ""}`}>
      <div className="wrap nav__inner">
        <Link to="/" className="nav__logo" data-cursor="Home" onClick={() => home && window.scrollTo({ top: 0, behavior: "smooth" })}>
          <img className="nav__avatar" src="/doodles/avatar-designer.webp" alt="" aria-hidden="true" />
          <b>Sachin<span>.</span></b>
        </Link>
        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <Link key={l.id} to={`/#${l.id}`} className={active === l.id ? "is-active" : ""}>{l.label}<sup>{String(links.indexOf(l) + 1).padStart(2, "0")}</sup></Link>
          ))}
          <button type="button" className="nav__theme" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
        </nav>
      </div>
    </header>
  );
}
