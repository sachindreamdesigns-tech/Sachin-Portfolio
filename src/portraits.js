import { portraits } from "./data.js";

// Shuffled once per visit, so no two spots show the same photo and a return visit can show others.
const order = [...portraits];
for (let i = order.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [order[i], order[j]] = [order[j], order[i]];
}

export const heroPortrait = order[0];
export const aboutPortrait = order[1];
export const contactPortrait = order[2];
