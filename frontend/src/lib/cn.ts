import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge has to know the theme keys index.css adds, or it can't tell that
// rounded-card replaces rounded-full. The type sizes there carry no line height, so a
// text-* class must not drop a leading-* class.
const twMerge = extendTailwindMerge({
  override: { conflictingClassGroups: { "font-size": [] } },
  extend: {
    theme: {
      radius: ["ui", "card"],
      spacing: ["section", "nav"],
      font: ["display", "brico", "serif", "dm"],
      ease: ["io"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
