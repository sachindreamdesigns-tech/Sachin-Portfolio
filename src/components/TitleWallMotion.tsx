"use client";

import { gsap, useGSAP, EASE_OUT, prefersReducedMotion } from "@/lib/gsap";

// The intro plays once per page load. Coming back from a case study does not replay it.
let played = false;

/**
 * Load choreography (DESIGN.md › Motion): lines rise from their masks, the intro follows,
 * room 1's wall wipes in from the right, the work drops into place, the label slides out.
 */
export function TitleWallMotion() {
  useGSAP(() => {
    const root = document.documentElement;
    if (played || prefersReducedMotion() || !root.classList.contains("js-motion")) {
      root.classList.remove("js-motion"); // nothing hidden: show the wall as it is
      return;
    }
    played = true;
    const tl = gsap.timeline({ defaults: { ease: EASE_OUT } });
    tl.fromTo('[data-load="line"]', { y: 0, yPercent: 105 }, { y: 0, yPercent: 0, duration: 1, stagger: 0.09 }, 0.08)
      .fromTo('#top [data-load]:not([data-load="line"])', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.36);
    // Room 1 sits beside the title only on wide screens; below that it is further down and shows at once.
    if (window.matchMedia("(min-width: 1024px)").matches)
      tl.fromTo('[data-load="room"]', { opacity: 1, clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 1, ease: "expo.inOut" }, 0.2)
      .fromTo('[data-load="room"] [data-hang] .frame', { y: -14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.7)
      .fromTo('[data-load="room"] [data-hang] .light', { opacity: 0 }, { opacity: 0.85, duration: 1.2 }, 0.8)
      .fromTo('[data-load="room"] [data-load]', { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.7 }, 0.9)
      .set('[data-load="room"]', { clearProps: "clipPath" });
    // The timeline has set every starting state inline, so the CSS pre-paint hiding can go.
    root.classList.remove("js-motion");
  });
  return null;
}
