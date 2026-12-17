import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { intro, profile } from "@/content/profile";
import { cn } from "@/lib/cn";
import { monoLabel } from "@/lib/classes";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/lab", label: "Lab" },
] as const;

const layer = "absolute inset-y-0 left-0 flex w-max items-center [transition:opacity_300ms_var(--ease-out),transform_450ms_var(--ease-io)]";
const face = "[grid-area:1/1] [transform-origin:50%_50%_-0.7em] [transition:transform_450ms_var(--ease-io)]";

// The link text turns over on hover to an accent copy underneath.
function RollText({ text }: { text: string }) {
  return (
    <span className="inline-grid overflow-hidden align-top leading-[1.4] [perspective:300px]">
      <span className={cn(face, "group-hover:[transform:translateY(-100%)_rotateX(90deg)] group-focus-visible:[transform:translateY(-100%)_rotateX(90deg)]")}>{text}</span>
      <span aria-hidden="true" className={cn(face, "text-accent [transform:translateY(100%)_rotateX(-90deg)] group-hover:[transform:none] group-focus-visible:[transform:none]")}>
        {text}
      </span>
    </span>
  );
}

// A floating pill. Scrolling down folds it into a small "Available for work" badge;
// scrolling up, hovering or tabbing into it opens the links again.
export function Nav() {
  const path = useLocation({ select: (l) => l.pathname });
  const [folded, setFolded] = useState(false);
  const [held, setHeld] = useState(false); // pointer or focus inside keeps it open
  const full = useRef<HTMLDivElement>(null);
  const badge = useRef<HTMLButtonElement>(null);
  const [w, setW] = useState({ full: 0, badge: 0 });

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setFolded(y > 160 && y > last);
      last = y;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    addEventListener("scroll", on, { passive: true });
    return () => {
      removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- a new page starts with the nav open
  useEffect(() => setFolded(false), [path]);

  // The pill animates between the measured widths of its two layouts.
  useLayoutEffect(() => {
    const measure = () => setW({ full: full.current?.scrollWidth ?? 0, badge: badge.current?.scrollWidth ?? 0 });
    measure();
    document.fonts.ready.then(measure);
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, []);

  const small = folded && !held;
  // Opening from the keyboard moves focus to the first link, since the badge itself goes away.
  const focusNext = useRef(false);
  const open = () => {
    focusNext.current = true;
    setHeld(true);
  };
  useEffect(() => {
    if (small || !focusNext.current) return;
    focusNext.current = false;
    full.current?.querySelector("a")?.focus();
  }, [small]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center print:hidden">
      <nav
        aria-label="Main"
        className="pointer-events-auto relative h-14 overflow-hidden rounded-[28px] border border-line bg-nav backdrop-blur-[12px] [transition:width_550ms_var(--ease-io),background-color_400ms]"
        style={w.full ? { width: small ? w.badge : w.full } : undefined}
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setHeld(false);
        }}
      >
        <div ref={full} inert={small} className={cn(layer, "gap-8 px-[7px] to-560:gap-3", small && "opacity-0 [transform:translateY(-100%)]")}>
          <Link to="/" activeOptions={{ exact: true, includeHash: true }} aria-label="Sachin M, home" className="to-380:hidden">
            <img src={profile.photo} alt="" width="40" height="40" className="size-10 rounded-full object-cover object-[50%_20%] to-560:size-[34px]" />
          </Link>
          <ul className="flex gap-6 to-560:gap-3 to-560:text-sm">
            {LINKS.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  activeOptions={{ exact: l.to === "/" }}
                  className={cn(monoLabel, "group block px-0.5 py-[6px] text-muted [transition:color_250ms] hover:text-text aria-[current=page]:text-text")}
                >
                  <RollText text={l.label} />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/"
            hash="contact"
            activeOptions={{ exact: true, includeHash: true }}
            hashScrollIntoView={{ behavior: path === "/" ? "smooth" : "instant" }}
            className={cn(
              monoLabel,
              "relative isolate inline-flex h-10 items-center overflow-hidden rounded-full bg-ink px-[22px] text-white to-560:px-[14px]",
              "before:absolute before:top-full before:left-1/2 before:-z-1 before:-mt-2 before:-ml-2 before:size-4 before:rounded-full before:bg-accent",
              "before:[transform:scale(0)] before:[transition:transform_600ms_var(--ease-io)] hover:before:[transform:scale(16)] focus-visible:before:[transform:scale(16)]",
              "dark:bg-[#ececec] dark:text-[#141414] dark:hover:text-white dark:hover:[transition:color_300ms_150ms] dark:focus-visible:text-white dark:focus-visible:[transition:color_300ms_150ms]",
            )}
          >
            Contact
          </Link>
        </div>
        <button
          ref={badge}
          type="button"
          inert={!small}
          onClick={open}
          aria-label="Open menu. Available for work"
          className={cn(
            layer,
            "cursor-pointer gap-3 border-0 bg-transparent pr-[18px] pl-[7px] font-normal text-muted",
            small ? "opacity-100 [transform:none]" : "opacity-0 [transform:translateY(100%)]",
          )}
        >
          <img src={profile.photo} alt="" width="40" height="40" className="size-10 rounded-full object-cover object-[50%_20%]" />
          <span>{intro.available}</span>
          <i className="relative size-2 rounded-full bg-live after:absolute after:-inset-[5px] after:animate-ping after:rounded-full after:bg-live after:opacity-35" />
        </button>
      </nav>
    </header>
  );
}
