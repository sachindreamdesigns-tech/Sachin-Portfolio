import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

// Register once, at the app's entry, before anything uses them.
gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
gsap.defaults({ ease: "expo.out", duration: 0.9 });

export { gsap, ScrollTrigger, SplitText, useGSAP };

// All scroll and entrance motion lives inside this media query, so reduced motion gets a still page.
export const MOTION = "(prefers-reduced-motion: no-preference)";

let lenis = null;
export const getLenis = () => lenis;

// Smooth scrolling, driven by GSAP's ticker so ScrollTrigger always reads the same scroll position
// as the one on screen (one loop, not two).
export function useSmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const update = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
      lenis = null;
    };
  }, []);
}

// Re-measure every trigger once the fonts have swapped in and the images have their size.
export function useRefreshOnLoad(key) {
  useEffect(() => {
    let done = false;
    const refresh = () => !done && ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    addEventListener("load", refresh);
    const t = setTimeout(refresh, 600);
    return () => { done = true; clearTimeout(t); removeEventListener("load", refresh); };
  }, [key]);
}
