"use client";

import { gsap, ScrollTrigger, useGSAP, EASE_OUT, prefersReducedMotion } from "@/lib/gsap";

/**
 * Two moves only (DESIGN.md › Motion):
 * 1. Crossing into a room repaints the wall, scrubbed by scroll.
 * 2. Each work hangs once as it arrives: a small drop, the picture light warms, the label slides out.
 */
export function WingMotion() {
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const wing = document.querySelector<HTMLElement>("[data-wing]");
    const canvas = wing?.querySelector<HTMLElement>("[data-canvas]");
    if (!wing || !canvas) return;
    const rooms = [...wing.querySelectorAll<HTMLElement>("[data-room]")];

    // The canvas paints the wall; rooms become transparent so it shows through.
    canvas.style.background = rooms[0].dataset.room!;
    rooms.forEach((r) => (r.style.background = "transparent"));

    rooms.slice(1).forEach((room, i) => {
      gsap.fromTo(
        canvas,
        { backgroundColor: rooms[i].dataset.room },
        {
          backgroundColor: room.dataset.room,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { trigger: room, start: "top 85%", end: "top 35%", scrub: 0.6 },
        },
      );
    });

    rooms.forEach((room) => {
      const tl = gsap.timeline({
        defaults: { ease: EASE_OUT },
        // Fires while the room is still entering, so the starting state is applied below the fold.
        scrollTrigger: { trigger: room, start: "top 88%", once: true },
      });
      // immediateRender: false keeps every work and label visible until its room is actually reached
      // (print, full-page captures, a scroll that never triggers).
      tl.from(room.querySelector("[data-hang] .frame"), { y: -14, duration: 0.9, immediateRender: false })
        .from(room.querySelector("[data-hang] .light"), { opacity: 0, duration: 1.2, immediateRender: false }, 0.1)
        .from(room.querySelector("[data-label]"), { clipPath: "inset(0 100% 0 0)", duration: 0.8, immediateRender: false }, 0.35);
    });

    ScrollTrigger.refresh();
    return () => {
      rooms.forEach((r) => (r.style.background = r.dataset.room!));
    };
  });
  return null;
}
