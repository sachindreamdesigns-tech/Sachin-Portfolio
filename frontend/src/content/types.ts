export interface Image {
  src: string;
  w: number;
  h: number;
  alt: string;
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  relocation: string;
  email: string;
  linkedin: string;
  behance: string;
  github: string;
  resume: string;
  photo: string;
}

export interface Fact {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  sector: string;
  client: string;
  role: string;
  year: string;
  nda?: boolean;
  featured?: boolean;
  result?: string;
  summary: string;
  images: Image[];
  sections: { heading: string; body: string }[];
  note?: string;
}

export interface Job {
  role: string;
  company: string;
  period: string;
  points: string[];
  projects: string[];
}

export interface Study {
  title: string;
  school: string;
  period: string;
  note: string;
}

export interface Step {
  title: string;
  body: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface Tool {
  name: "Figma" | "React" | "Framer" | "Claude" | "Spline";
  body: string;
}

export interface Service {
  title: string;
  items: string[];
}

export interface Result {
  slug: string;
  value: number;
  prefix: string;
  suffix: string;
  label: string;
  line: string;
}

export interface Question {
  q: string;
  a: string;
}

export interface ProcessStop {
  short: string;
  label: string;
  title: string;
  body: string;
  tags: string[];
}

export interface Bubble {
  name: string;
  size: number;
  look: "fill" | "light" | "lime" | "ring";
}

export interface KindWord {
  initials: string;
  name: string;
  role: string;
  x: number;
  y: number;
  tag: string;
  quote: string;
}
