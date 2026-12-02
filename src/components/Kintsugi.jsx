import React, { useEffect, useRef } from "react";
import { reduced } from "./motion.jsx";

// Kintsugi: a crack runs down the screen, then fills with gold. Nothing breaks apart;
// the crack itself becomes the most beautiful part.
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const CRACK = "52,0 49,8 54,17 47,26 51,34 45,43 53,52 48,60 55,69 50,78 54,87 49,100";
const BRANCHES = ["47,26 41,31 37,30", "53,52 60,49 63,53", "55,69 61,74", "51,34 56,37", "48,60 43,64"];

export default function Kintsugi({ id, before, after, note, kanji = "Kintsugi" }) {
  const ref = useRef(null);
  const still = reduced();
  useEffect(() => {
    if (still) return;
    let raf, cur = 0, target = 0;
    const read = () => { const r = ref.current.getBoundingClientRect(); target = clamp(-r.top / (r.height - innerHeight)); };
    const draw = () => {
      raf = requestAnimationFrame(draw);
      cur += (target - cur) * 0.1;
      const p = cur, s = ref.current.style;
      s.setProperty("--crack", ease(clamp((p - 0.05) / 0.3)).toFixed(4));
      s.setProperty("--au", ease(clamp((p - 0.4) / 0.25)).toFixed(4));
      s.setProperty("--after", ease(clamp((p - 0.55) / 0.2)).toFixed(4));
    };
    read(); draw();
    addEventListener("scroll", read, { passive: true }); addEventListener("resize", read);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", read); removeEventListener("resize", read); };
  }, [still]);

  return (
    <section id={id} ref={ref} className={`kn ${still ? "kn--still" : ""}`}>
      <div className="kn__stick">
        <div className="kn__face">
          <p className="kn__kanji">{kanji}</p>
          <h2 className="kn__h"><span className="kn__b">{before}</span><span className="kn__a">{after}</span></h2>
          <p className="kn__note">{note}</p>
        </div>
        <svg className="kn__crack" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline className="kn__seam" points={CRACK} />
          {BRANCHES.map((b) => <polyline key={b} className="kn__vein" points={b} />)}
        </svg>
      </div>
    </section>
  );
}
