import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

// A tiny router: history, hash scrolling and view transitions.
function scrollToHash(hash, behavior = "instant", tries = 12) {
  const el = hash ? document.getElementById(hash) : null;
  if (!hash || el) return el ? el.scrollIntoView({ behavior }) : window.scrollTo({ top: 0, behavior });
  if (tries > 0) setTimeout(() => scrollToHash(hash, behavior, tries - 1), 40); // the page is still mounting
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function navigate(to) {
  const [p, hash] = to.split("#");
  const pathname = p || "/";
  const change = pathname !== window.location.pathname;
  const go = () => {
    window.history.pushState({}, "", to);
    // Render the new page synchronously, so the view transition captures it rather than the old one.
    if (change) flushSync(() => window.dispatchEvent(new PopStateEvent("popstate")));
    // Smooth within the page; instant across pages, so the transition captures the new page in place.
    scrollToHash(hash, change ? "instant" : "smooth");
  };
  // Cross-fade between pages where the browser supports it; shared screenshots morph.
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
