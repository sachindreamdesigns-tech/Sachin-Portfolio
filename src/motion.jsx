import { useEffect } from "react";

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Anything marked data-reveal gets .is-in once it scrolls into view; CSS decides what that means.
// Without JS, or with reduced motion, nothing is hidden in the first place (no .js-motion class).
export function useReveal(key) {
  useEffect(() => {
    if (reducedMotion() || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("js-motion");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -12% 0px" });
    document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}

// Calls fn at most once per frame while the page scrolls or resizes.
export function useFrame(fn, deps = []) {
  useEffect(() => {
    let raf = 0;
    const tick = () => { raf = 0; fn(); };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
