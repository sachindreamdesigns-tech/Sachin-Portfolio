import { useLayoutEffect, type RefObject } from "react";

// Moves one underline to whichever item in `ref` matches `selector`, so a change of tab slides
// from the old item to the new one. The bar is drawn from --ind-x (left offset) and --ind-s
// (width / 100), animating transform only. When the bar was hidden, it appears in place instead
// of sliding in from the left edge.
export function useIndicator(ref: RefObject<HTMLElement | null>, selector: string, key: unknown) {
  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    let raf = 0;
    const place = () => {
      const el = box.querySelector<HTMLElement>(selector);
      const wasHidden = box.style.getPropertyValue("--ind-o") !== "1";
      if (!el || !el.offsetWidth) {
        box.style.setProperty("--ind-o", "0");
        return;
      }
      const b = box.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      if (wasHidden) box.dataset.snap = "";
      box.style.setProperty("--ind-x", `${r.left - b.left}px`);
      box.style.setProperty("--ind-s", `${r.width / 100}`);
      box.style.setProperty("--ind-o", "1");
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => requestAnimationFrame(() => delete box.dataset.snap));
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(box);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ref, selector, key]);
}
