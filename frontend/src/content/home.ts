import type { Bubble, KindWord, ProcessStop, Question, Result, Service } from "./types";

// "What I can do for you": each item opens to show what it covers.
export const services: Service[] = [
  { title: "Product design", items: ["User flows and information architecture", "Interface design for web and mobile", "Interaction design and prototyping", "Accessible, regulated interfaces (GAMP 5, ALCOA+)"] },
  { title: "UX research", items: ["Usability testing", "Contextual inquiry", "Heuristic evaluation", "Design thinking workshops"] },
  { title: "Frontend development", items: ["React and JavaScript", "HTML, CSS and Tailwind CSS", "API integration", "Shipping the design system in code"] },
  { title: "Design systems", items: ["Atomic design", "Style guides and design specs", "Design tokens shared with code", "Leading and reviewing a design team"] },
];

// Real results from the case studies; shown in place of client quotes.
export const results: Result[] = [
  { slug: "finance", value: 35, suffix: "%", prefix: "+", label: "Task completion", line: "Money transfer platform, fintech client in Dubai" },
  { slug: "real-estate", value: 40, suffix: "%", prefix: "+", label: "Engagement", line: "Property snagging tool, real estate client in Australia" },
];

export const faq: Question[] = [
  { q: "What do you do?", a: "I design digital products end to end, from research and user flows to the interface and design system, and then I build the frontend in React so it ships the way it was designed." },
  { q: "How do you work?", a: "Research first: interviews, usability tests and heuristic reviews before any screen is drawn. Then flows, interfaces and a design system, and finally the React that ships it." },
  { q: "Do you write code as well?", a: "Yes. Over the last year I've built the frontends of my own designs in React, HTML and CSS, including internal tools at Strides Pharma." },
  { q: "Which industries have you worked in?", a: "Pharma, fintech, healthcare, real estate, sports, gaming and enterprise software, at Cognizant, Geekyants and now Strides Pharma." },
  { q: "Where are you based?", a: "Bengaluru, India. I'm open to roles in the UAE, the Netherlands and Luxembourg, or remote." },
  { q: "How do we get started?", a: "Send a message with the form below or email me. Tell me about the role or project and when you'd like to start, and I'll reply within a day." },
];

// The process line on the home page: five stops.
export const processStops: ProcessStop[] = [
  { short: "Listen", label: "Research", title: "Listen", body: "Interviews, contextual inquiry and usability tests on what exists today, before any screen is drawn.", tags: ["Interviews", "Contextual inquiry", "Heuristic review"] },
  { short: "Map", label: "Structure", title: "Map", body: "Information architecture and user flows for the whole product, so we agree on the paths before the pixels.", tags: ["User flows", "Information architecture"] },
  { short: "Design", label: "Interface", title: "Design", body: "Interfaces and a design system built on atomic components, checked for accessibility as I go.", tags: ["UI design", "Design system", "Prototypes"] },
  { short: "Test", label: "Validate", title: "Test", body: "Usability tests with real users on the prototype, then fixes, not a slide deck.", tags: ["Usability testing", "Iteration"] },
  { short: "Build", label: "Ship", title: "Build", body: "I build the frontend in React myself, so what ships matches the design system.", tags: ["React", "HTML and CSS", "Handoff"] },
];

// The toolbox bubbles on the home page, to pick up and throw.
// size is the bubble diameter in px on a wide screen; look is fill, light, lime or ring.
export const toolbox: Bubble[] = [
  { name: "Figma", size: 150, look: "light" },
  { name: "React", size: 190, look: "fill" },
  { name: "Research", size: 230, look: "fill" },
  { name: "Design systems", size: 210, look: "lime" },
  { name: "Prototypes", size: 150, look: "ring" },
  { name: "Usability tests", size: 190, look: "ring" },
  { name: "Framer", size: 140, look: "lime" },
  { name: "Accessibility", size: 170, look: "light" },
  { name: "Claude", size: 120, look: "fill" },
  { name: "Workshops", size: 160, look: "light" },
  { name: "Spline", size: 110, look: "ring" },
  { name: "Tailwind", size: 130, look: "lime" },
];

// Kind words, pinned on the office photo on the home page.
// Real quotes from real people, lightly edited for spelling and grammar only. The `tag` line is
// the site's own voice, shown above the quote and never inside the quotation marks.
// x/y place the pin on the picture, in percent.
export const kindWords: KindWord[] = [
  {
    initials: "NR", name: "Nikhil Revankar", role: "Product Owner, Cognizant", x: 48, y: 47,
    tag: "On time and the clients smiled. Write that down.",
    quote: "Design and development were done in such good time, and the clients were really happy, both with the design and with how well Sachin led the team.",
  },
  {
    initials: "SR", name: "Shridhar Ramanna", role: "Design Director, Geekyants", x: 92, y: 47,
    tag: "Hand him the hard one.",
    quote: "The designs on projects Sachin handled were always on top. Clients were really satisfied, and they kept mentioning that he's a hard worker and always up for a challenge.",
  },
  {
    initials: "AV", name: "Arjun V", role: "Design Lead, Geekyants", x: 89, y: 22,
    tag: "From the start, from the middle, or not even his job. Same answer.",
    quote: "Sachin has always been there when the team needed him. Whether a project had to be picked up from the start or from the middle, or we needed a graphic designer, he was the go-to person. I trust him to figure it out and deliver the best in the given timeline.",
  },
  {
    initials: "AD", name: "Amitava Debnath", role: "Data Architect, Strides", x: 54, y: 31,
    tag: "Designs it. Then builds it. Saves a handoff.",
    quote: "Sachin has helped the team with the design and the frontend development of the project, and it has had a very good impact on the use cases we work on here at Strides.",
  },
  {
    initials: "DR", name: "Debojyoti Roy", role: "Project Manager, Strides", x: 54, y: 14,
    tag: "One contact. Every answer.",
    quote: "Sachin knows the use case end to end. Across multiple use cases he was my single point of contact: how the project is going, where data is missing, and how soon he can build what he designed. An all-rounder we can rely on.",
  },
];
