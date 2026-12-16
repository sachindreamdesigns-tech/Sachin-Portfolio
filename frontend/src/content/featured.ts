import { projects } from "./projects";
import type { Project } from "./types";

export type CardTheme = "lime" | "orange" | "cream" | "navy" | "lilac";

const find = (slug: string) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`No project with slug "${slug}"`);
  return p;
};

// The projects on the home page, each with a short tab name and a colour pair.
export const WORK: { slug: string; tab: string; theme: CardTheme; p: Project }[] = [
  { slug: "finance", tab: "fintech", theme: "lime" as const },
  { slug: "football-simulation-game", tab: "gaming", theme: "orange" as const },
  { slug: "real-estate", tab: "real estate", theme: "cream" as const },
  { slug: "care", tab: "healthcare", theme: "navy" as const },
  { slug: "hotel", tab: "food", theme: "lilac" as const },
  { slug: "gaming", tab: "launch", theme: "lime" as const },
].map((w) => ({ ...w, p: find(w.slug) }));

export const FEATURED = WORK.map((w) => w.p);

export { find as findProject };
