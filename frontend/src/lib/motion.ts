import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
gsap.defaults({ ease: "power3.out", duration: 0.9 });

export { gsap, ScrollTrigger, useGSAP };

// Every animation is wrapped in this media query, so reduced motion gets a still page.
export const MOTION = "(prefers-reduced-motion: no-preference)";
export const FINE = "(hover: hover) and (pointer: fine)";

// Anything marked data-appear rises and fades in as it scrolls into view, in batches,
// so items that arrive together stagger. Re-run per page.
export function useAppear(key: string) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const els = gsap.utils.toArray<HTMLElement>("[data-appear]");
      // Opacity only (not visibility), so content that hasn't appeared yet can still take keyboard focus.
      gsap.set(els, { opacity: 0, y: 40 });
      ScrollTrigger.batch(els, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, overwrite: true }),
      });
      // Tabbing into something before it has scrolled in shows it at once.
      const onFocus = (e: FocusEvent) => {
        const el = e.target instanceof Element ? e.target.closest("[data-appear]") : null;
        if (el) gsap.to(el, { opacity: 1, y: 0, duration: 0.3, overwrite: true });
      };
      document.addEventListener("focusin", onFocus);
      return () => document.removeEventListener("focusin", onFocus);
    });
    // Late layout changes (fonts, images) move the trigger points.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    const t = setTimeout(refresh, 600);
    return () => {
      mm.revert();
      window.removeEventListener("load", refresh);
      clearTimeout(t);
    };
  }, [key]);
}
