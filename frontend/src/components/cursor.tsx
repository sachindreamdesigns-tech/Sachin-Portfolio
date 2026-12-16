import { useEffect, useRef } from "react";
import { PiArrowUpRightBold } from "react-icons/pi";
import { FINE, gsap, MOTION } from "@/lib/motion";

// A small accent dot that trails the pointer. Over a project or lab card it grows into a "view" button;
// over an outline button it blends into the fill.
// Mouse and trackpad only; the system cursor stays as it is.
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia(`${MOTION} and ${FINE}`).matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
    let shown = false;
    const move = (e: PointerEvent) => {
      if (!shown) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { autoAlpha: 1, duration: 0.2 });
        shown = true;
      }
      x(e.clientX);
      y(e.clientY);
      const target = e.target instanceof Element ? e.target : null;
      el.toggleAttribute("data-view", !!target?.closest("[data-cursor='view']"));
      el.toggleAttribute("data-blend", !!target?.closest("[data-variant='pill']"));
    };
    const leave = () => {
      gsap.to(el, { autoAlpha: 0, duration: 0.2 });
      shown = false;
    };
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="group pointer-events-none invisible fixed top-0 left-0 z-80 -mt-2 -ml-2 grid size-4 place-items-center rounded-full bg-accent text-white opacity-0 [transition:width_350ms_var(--ease-out),height_350ms_var(--ease-out),margin_350ms_var(--ease-out)] data-blend:mix-blend-color-burn data-view:-mt-9 data-view:-ml-9 data-view:size-[72px] print:hidden"
    >
      <PiArrowUpRightBold
        size={24}
        className="opacity-0 [transform:scale(0.4)] [transition:opacity_250ms,transform_350ms_var(--ease-out)] group-data-view:opacity-100 group-data-view:[transform:none]"
      />
    </div>
  );
}
