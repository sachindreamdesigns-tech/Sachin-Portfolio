import { useEffect, useState } from "react";

// A tiny router so the site needs no extra packages.
function scrollToHash(hash, tries = 12) {
  if (!hash) return window.scrollTo(0, 0);
  const el = document.getElementById(hash);
  if (el) return el.scrollIntoView();
  if (tries > 0) setTimeout(() => scrollToHash(hash, tries - 1), 40); // the page is still mounting
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function navigate(to) {
  const [p, hash] = to.split("#");
  const pathname = p || "/";
  const change = pathname !== window.location.pathname;
  const go = () => {
    window.history.pushState({}, "", to);
    if (change) window.dispatchEvent(new PopStateEvent("popstate"));
    scrollToHash(hash);
  };
  // Cross-fade between pages where the browser supports it.
  if (change && document.startViewTransition && !reduced()) document.startViewTransition(go);
  else go();
}

export function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onChange = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onChange);
    return () => window.removeEventListener("popstate", onChange);
  }, []);
  return path;
}

export function Link({ to, children, onClick, ...rest }) {
  if (/^(https?:|mailto:|tel:)/.test(to)) {
    const external = to.startsWith("http");
    return <a href={to} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} {...rest}>{children}</a>;
  }
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
