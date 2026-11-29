import { useEffect, useState } from "react";

// A tiny router so the site needs no extra packages.
function scrollToHash(hash, tries = 12) {
  if (!hash) return window.scrollTo(0, 0);
  const el = document.getElementById(hash);
  if (el) return el.scrollIntoView({ behavior: "smooth" });
  if (tries > 0) setTimeout(() => scrollToHash(hash, tries - 1), 40); // page is still mounting
}

export function navigate(to) {
  const [p, hash] = to.split("#");
  const pathname = p || "/";
  if (pathname !== window.location.pathname) {
    window.history.pushState({}, "", to);
    window.dispatchEvent(new PopStateEvent("popstate"));
    if (!hash) window.scrollTo(0, 0);
  } else {
    window.history.pushState({}, "", to);
  }
  if (hash) scrollToHash(hash);
  else if (pathname === window.location.pathname) window.scrollTo({ top: 0, behavior: "smooth" });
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
  if (to.startsWith("http") || to.startsWith("mailto:") || to.startsWith("tel:")) {
    return <a href={to} target={to.startsWith("http") ? "_blank" : undefined} rel="noreferrer" {...rest}>{children}</a>;
  }
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.(e);
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
