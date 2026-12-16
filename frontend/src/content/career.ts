import type { Job, SkillGroup, Step, Study, Tool } from "./types";

// Newest first.
export const experience: Job[] = [
  {
    role: "Product designer",
    company: "Strides Pharma Science",
    period: "Dec 2025 – now",
    points: [
      "Leading end-to-end product design for pharma tools that support Strides' Lighthouse certification, with information architecture and user flows that meet strict regulatory standards.",
      "Building the frontend in React, HTML and CSS so what ships matches the design system.",
    ],
    projects: ["Investigation AI", "Online continuous process verification", "Vendor management", "Digital performance monitoring", "Equipment reliability", "Data observability"],
  },
  {
    role: "UX/UI designer",
    company: "Geekyants",
    period: "Feb 2024 – Dec 2025",
    points: [
      "Owned internal and client projects from research to handoff.",
      "Brought generative AI and data visualisation into the UI of sales forecasting tools, using atomic design for cross-platform consistency.",
      "Ran contextual inquiries and usability tests for fintech, healthcare, real estate and gaming clients.",
    ],
    projects: ["Banking app (Dubai)", "Real estate platform (Australia)", "Eldercare app", "Soccerverse", "Football turf booking", "Internal hiring app", "Online gaming platform"],
  },
  {
    role: "Tech lead, design",
    company: "Cognizant",
    period: "Aug 2021 – Dec 2023",
    points: [
      "Led a team of 6 designers and cut design inconsistencies by 50% with shared style guides and design specs.",
      "Worked between design and development on fintech, healthcare, e-commerce and TV apps.",
      "Ran design thinking workshops and heuristic evaluations for enterprise clients.",
    ],
    projects: ["Loblaw web platforms", "Etex website"],
  },
];

// Education is kept apart from work experience.
export const education: Study[] = [
  { title: "UI/UX design certification", school: "Designerrs Academy", period: "2023", note: "" },
  { title: "B.E. Electronics and Communication", school: "Don Bosco Institute of Technology", period: "2017 – 2021", note: "Graduated with a 7.2 CGPA and no backlogs. My final-year disease prediction app was recognised by VTU." },
];

export const certifications: string[] = ["GAMP 5", "Computer System Validation", "ALCOA+ data integrity", "Quality risk management (ICH Q9, Q12)"];

export const process: Step[] = [
  { title: "Research", body: "Interviews, usability tests and heuristic reviews before any screen is drawn." },
  { title: "Product design", body: "Flows, interfaces and design systems for complex, regulated products." },
  { title: "Frontend", body: "I build the React myself, so it ships the way it was designed." },
];

export const skills: SkillGroup[] = [
  { group: "Product design", items: ["UI design", "Interaction design", "Design systems", "Atomic design", "Information architecture", "Prototyping"] },
  { group: "Research", items: ["Usability testing", "Contextual inquiry", "Heuristic evaluation", "Personas", "Affinity mapping", "Design thinking workshops"] },
  { group: "Frontend", items: ["React", "JavaScript", "HTML and CSS", "Tailwind CSS", "Git", "API integration"] },
  { group: "Tools", items: ["Figma", "Framer", "Claude", "Gemini", "Lovable", "Spline", "Adobe CC"] },
];

// "My tech stack" on the about page.
export const stack: Tool[] = [
  { name: "Figma", body: "Interfaces, prototypes and the design systems behind them." },
  { name: "React", body: "Building the frontends of my own designs." },
  { name: "Framer", body: "Interactive sites and prototypes." },
  { name: "Claude", body: "An AI assistant for code and writing." },
  { name: "Spline", body: "3D elements for product and marketing screens." },
];
