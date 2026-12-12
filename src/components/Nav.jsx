import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, usePath } from "../router.jsx";
import { intro, profile } from "../data.js";
import { RollText } from "./ui.jsx";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/lab", label: "Lab" },
];

// A floating pill. Scrolling down folds it into a small "Available for work" badge;
// scrolling up, hovering or tabbing into it opens the links again.
export default function Nav() {
  const path = usePath();
  const [folded, setFolded] = useState(false);
  const [held, setHeld] = useState(false); // pointer or focus inside keeps it open
  const full = useRef(null);
  const badge = useRef(null);
  const [w, setW] = useState({ full: 0, badge: 0 });

  useEffect(() => {
    let last = window.scrollY, raf = 0;
    const tick = () => {
      raf = 0;
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setFolded(y > 160 && y > last);
      last = y;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => setFolded(false), [path]);

  // The pill animates between the measured widths of its two layouts.
  useLayoutEffect(() => {
    const measure = () => setW({ full: full.current.scrollWidth, badge: badge.current.scrollWidth });
    measure();
    document.fonts?.ready.then(measure);
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, []);

  const small = folded && !held;
  // Opening from the keyboard moves focus to the first link, since the badge itself goes away.
  const focusNext = useRef(false);
  const open = () => { focusNext.current = true; setHeld(true); };
  useEffect(() => {
    if (small || !focusNext.current) return;
    focusNext.current = false;
    full.current.querySelector("a")?.focus();
  }, [small]);
  const current = (to) => (to === "/" ? path === "/" : path.startsWith(to));

  return (
    <header className="nav-wrap">
      <nav
        className={`nav ${small ? "is-folded" : ""}`}
        aria-label="Main"
        style={w.full ? { width: small ? w.badge : w.full } : undefined}
        onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}
        onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}
      >
        <div className="nav__full" ref={full} inert={small}>
          <Link to="/" className="nav__me" aria-label="Sachin M, home"><img src={profile.photo} alt="" width="40" height="40" /></Link>
          <ul className="nav__links">
            {LINKS.map((l) => (
              <li key={l.to}><Link to={l.to} aria-current={current(l.to) ? "page" : undefined}><RollText text={l.label} /></Link></li>
            ))}
          </ul>
          <Link to="/#contact" className="nav__cta"><RollText text="Contact" /></Link>
        </div>
        <button type="button" className="nav__badge" ref={badge} inert={!small} onClick={open} aria-label="Open menu. Available for work">
          <img src={profile.photo} alt="" width="40" height="40" />
          <span>{intro.available}</span>
          <i className="nav__dot" />
        </button>
      </nav>
    </header>
  );
}
