"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { projects, profile } from "@/content/site";
import { scrollToId } from "./SmoothScroll";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "lab", label: "Interactive room" },
  { id: "chronology", label: "Chronology" },
  { id: "contact", label: "Contact" },
];

/** Where am I? The id of the plan stop in the middle of the viewport. */
function useCurrentStop(pathname: string) {
  const [observed, setCurrent] = useState("top");
  useEffect(() => {
    if (pathname !== "/") return;
    const els = [...document.querySelectorAll<HTMLElement>("[data-plan]")];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  // On a case study you are standing in that work's room.
  return pathname.startsWith("/work/") ? `room-${pathname.split("/")[2]}` : observed;
}

export function FloorPlan() {
  const pathname = usePathname();
  const home = pathname === "/";
  const current = useCurrentStop(pathname);
  const [open, setOpen] = useState(false);
  const inWing = current.startsWith("room-");
  const section = inWing ? "work" : current;

  // Same-page jumps go through the smooth scroller; other pages navigate normally.
  const jump = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (!home || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    history.replaceState(null, "", id === "top" ? "/" : `/#${id}`);
    if (id === "top") {
      if (window.__lenis) window.__lenis.scrollTo(0);
      else window.scrollTo({ top: 0 });
    } else scrollToId(id);
  };

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    addEventListener("keydown", key);
    return () => {
      window.__lenis?.start();
      document.documentElement.style.overflow = "";
      removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="flex items-start justify-between gap-3 px-[var(--margin)] pt-4">
        <Link
          href="/"
          onClick={jump("top")}
          className="sign pointer-events-auto flex min-h-11 flex-col justify-center px-4 py-2"
        >
          <span className="text-ui font-semibold leading-tight tracking-[-0.01em]">Sachin M</span>
          <span className="text-micro leading-tight text-ink-soft">Designed and built</span>
        </Link>

        {/* Desktop: the floor plan and the wayfinding links */}
        <nav aria-label="Main" className="sign pointer-events-auto hidden items-center gap-6 py-2 pl-4 pr-2 lg:flex">
          {/* The plan: an entrance, then eight rooms sharing walls. Tinted with each room's paint; you are in the filled one. */}
          <ol className="flex" aria-label="Floor plan">
            <li>
              <Link
                href="/"
                onClick={jump("top")}
                aria-label="Entrance: the title wall"
                aria-current={current === "top" ? "location" : undefined}
                tabIndex={-1} /* a mouse shortcut; keyboard users have the text links */
                title="Entrance"
                className="block h-6 w-8 border-[1.5px] border-ink transition-colors duration-300"
                style={{ background: current === "top" ? "var(--color-ink)" : "var(--color-wall)" }}
              />
            </li>
            {projects.map((p, i) => {
              const id = `room-${p.slug}`;
              const on = current === id;
              return (
                <li key={p.slug} className="-ml-[1.5px]">
                  <Link
                    href={`/#${id}`}
                    onClick={jump(id)}
                    aria-label={`Room ${i + 1}: ${p.title}`}
                    aria-current={on ? "location" : undefined}
                    tabIndex={-1}
                    title={`Room ${i + 1}: ${p.title}`}
                    className="block h-6 w-6 border-[1.5px] border-ink transition-colors duration-300"
                    style={{ background: on ? p.wall : `color-mix(in srgb, ${p.wall} 22%, var(--color-label))` }}
                  />
                </li>
              );
            })}
          </ol>
          <ul className="flex items-center gap-5 text-ui">
            {LINKS.map((l) => (
              <li key={l.id}>
                <Link
                  href={`/#${l.id}`}
                  onClick={jump(l.id)}
                  aria-current={section === l.id ? "location" : undefined}
                  className={`u-link ${section === l.id ? "u-link--on" : ""}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={profile.resume} download="Sachin_M_Resume.pdf" className="btn btn--ink">
            Catalogue (PDF)
          </a>
        </nav>

        {/* Phone and tablet: a sign that opens the plan */}
        <button
          type="button"
          className="sign pointer-events-auto min-h-11 px-4 text-ui font-medium lg:hidden"
          aria-expanded={open}
          aria-controls="plan-sheet"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Rooms"}
        </button>
      </div>

      {open && (
        <nav
          id="plan-sheet"
          aria-label="Rooms"
          className="pointer-events-auto fixed inset-0 top-0 -z-10 overflow-y-auto bg-label px-[var(--margin)] pb-10 pt-24 text-ink lg:hidden"
        >
          <p className="mb-3 text-meta text-ink-soft">The rooms</p>
          <ol className="grid gap-1">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <Link
                  href={`/#room-${p.slug}`}
                  onClick={jump(`room-${p.slug}`)}
                  className="flex min-h-12 items-center gap-4 border-b border-ink/15 py-2"
                >
                  <span aria-hidden className="h-8 w-5 shrink-0" style={{ background: p.wall }} />
                  <span className="tnum w-6 text-ink-soft">{i + 1}</span>
                  <span className="text-lead font-semibold tracking-[-0.02em]">{p.title}</span>
                </Link>
              </li>
            ))}
          </ol>
          <ul className="mt-8 grid gap-1 text-title font-semibold">
            {LINKS.slice(1).map((l) => (
              <li key={l.id}>
                <Link href={`/#${l.id}`} onClick={jump(l.id)} className="block py-2">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={profile.resume} download="Sachin_M_Resume.pdf" className="btn btn--ink mt-8">
            Catalogue (PDF)
          </a>
        </nav>
      )}
    </header>
  );
}
