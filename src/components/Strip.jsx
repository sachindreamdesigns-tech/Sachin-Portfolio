import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "../anim.js";

// One line of very large type. The section pins, and scrolling down carries the line sideways
// across the screen from its first letter to its last.
export default function Strip({ text }) {
  const box = useRef(null);
  const line = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const distance = () => Math.max(0, line.current.scrollWidth - box.current.clientWidth);
      gsap.fromTo(line.current, { x: () => box.current.clientWidth * 0.35 }, {
        x: () => -distance(), ease: "none",
        scrollTrigger: {
          trigger: box.current, start: "center center", end: () => `+=${distance()}`,
          pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
        },
      });
    });
    return () => mm.revert();
  }, { scope: box });
  return (
    <div className="strip" ref={box} aria-hidden="true">
      <p className="strip__line" ref={line}>{`${text} ▪ ${text}`}</p>
    </div>
  );
}
