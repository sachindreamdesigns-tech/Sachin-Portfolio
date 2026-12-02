import React, { useEffect, useState } from "react";
import { FiMoon, FiSun, FiArrowDown } from "react-icons/fi";
import { profile } from "../data.js";
import { Link, usePath } from "../router.jsx";
import Logo from "./Logo.jsx";

const links = [
  { label: "About", id: "about" },
  { label: "Work", id: "work" },
  { label: "Journey", id: "experience" },
  { label: "Lab", id: "lab" },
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
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const [theme, toggleTheme] = useTheme();

  // The bar turns solid once you scroll; it always stays in view.
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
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

  // Mobile menu: Escape closes it, and the page behind doesn't scroll while it is open.
  useEffect(() => {
    if (!menu) return;
    const key = (e) => e.key === "Escape" && setMenu(false);
    document.documentElement.style.overflow = "hidden";
    addEventListener("keydown", key);
    return () => { document.documentElement.style.overflow = ""; removeEventListener("keydown", key); };
  }, [menu]);

  return (
    <header className={`nav ${solid ? "nav--solid" : ""} ${menu ? "nav--menu" : ""}`}>
      <div className="wrap nav__inner">
        <Link to="/" className="nav__logo" data-cursor="Home" onClick={() => home && window.scrollTo({ top: 0, behavior: "smooth" })}>
          <span className="nav__mark" aria-hidden="true"><Logo variant="small" title="" /><Logo variant="full" title="" /></span>
          <b>Sachin<span>.</span></b>
        </Link>
        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <Link key={l.id} to={`/#${l.id}`} className={`nav__a ${active === l.id ? "is-active" : ""}`}><span data-scramble>{l.label}</span><sup>{String(links.indexOf(l) + 1).padStart(2, "0")}</sup></Link>
          ))}
          <button type="button" className="nav__theme" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <a href={profile.resume} download="Sachin_M_Resume.pdf" className="nav__cv" data-cursor="PDF">
            <span data-scramble>Resume</span><i aria-hidden="true"><FiArrowDown /></i>
          </a>
          <button type="button" className="nav__burger" aria-expanded={menu} aria-controls="nav-menu" aria-label={menu ? "Close menu" : "Open menu"} onClick={() => setMenu(!menu)}><i /><i /></button>
        </nav>
      </div>
      <nav id="nav-menu" className="nav__sheet" aria-label="Sections" hidden={!menu}>
        {links.map((l, i) => (
          <Link key={l.id} to={`/#${l.id}`} onClick={() => setMenu(false)} style={{ "--i": i }}><sup>{String(i + 1).padStart(2, "0")}</sup>{l.label}</Link>
        ))}
      </nav>
    </header>
  );
}
