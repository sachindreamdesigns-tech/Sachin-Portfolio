import { useEffect } from "react";

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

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
