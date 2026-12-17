import { portraits } from "./profile";
import type { Image } from "./types";

// Shuffled once per visit, so no two spots show the same photo and a return visit can show others.
const order = [...portraits];
for (let i = order.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [order[i], order[j]] = [order[j] as Image, order[i] as Image];
}

export const [heroPortrait, aboutPortrait, contactPortrait] = order as [Image, Image, Image, Image];
