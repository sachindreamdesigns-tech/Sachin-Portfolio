import { useEffect, useRef } from "react";
import { FINE, gsap, MOTION } from "../anim.js";
import { PiArrowUpRightBold } from "react-icons/pi";

// A small accent dot that trails the pointer. Over a project or lab card it grows into a "view" button;
// over an outline button it blends into the fill.
// Mouse and trackpad only; the system cursor stays as it is.
export default function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!matchMedia(`${MOTION} and ${FINE}`).matches) return;
    const el = ref.current;
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
    let shown = false;
    const move = (e) => {
      if (!shown) { gsap.set(el, { x: e.clientX, y: e.clientY }); gsap.to(el, { autoAlpha: 1, duration: 0.2 }); shown = true; }
      x(e.clientX); y(e.clientY);
      el.classList.toggle("is-view", !!e.target.closest?.("[data-cursor='view']"));
      el.classList.toggle("is-blend", !!e.target.closest?.(".btn-o"));
    };
    const leave = () => { gsap.to(el, { autoAlpha: 0, duration: 0.2 }); shown = false; };
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => { removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); };
  }, []);
  return <div className="cursor" ref={ref} aria-hidden="true"><PiArrowUpRightBold size={24} /></div>;
}
