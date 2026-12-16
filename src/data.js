// All site content lives here. Edit this file to update text, projects and links.

const img = (name, w, h, alt) => ({ src: `/work/${name}.webp`, w, h, alt });

export const profile = {
  name: "Sachin M",
  title: "Product designer and frontend developer",
  location: "Bengaluru, India",
  relocation: "UAE, Netherlands, Luxembourg or remote",
  email: "sachindreamdesigns@gmail.com",
  linkedin: "https://www.linkedin.com/in/sachin2707/",
  behance: "https://www.behance.net/sachinm17",
  github: "https://github.com/sachindreamdesigns-tech",
  resume: "/Sachin_Resume.pdf",
  photo: "/about/sachin.webp",
};

// The large photo spots (hero card, About page, contact) each take a different one of these per visit.
export const portraits = [
  { src: "/about/sachin.webp", w: 800, h: 1067, alt: "Sachin M outdoors in Bengaluru, in aviator sunglasses, looking off to the side." },
  { src: "/about/sachin-sea.webp", w: 800, h: 991, alt: "Sachin M in a black shirt and white sunglasses, standing on a cliff above the sea." },
  { src: "/about/sachin-cafe.webp", w: 800, h: 1067, alt: "Sachin M sitting in a blue armchair in a café, chin on his hand, looking to the side." },
  { src: "/about/sachin-night.webp", w: 800, h: 1230, alt: "Sachin M on a rooftop at night, in a white T-shirt, with lit office towers behind him." },
];

export const hero = {
  headline: "I design products and ship them in React.",
  sub: "Five years designing regulated pharma, fintech and enterprise software, from user research to production code.",
};

export const facts = [
  { value: "5", label: "years designing products" },
  { value: "20+", label: "projects delivered" },
  { value: "15+", label: "clients" },
  { value: "6", label: "designers led at Cognizant" },
  { value: "50%", label: "fewer design inconsistencies after the style guides I set up there" },
];

export const about = {
  intro: "I design digital products, and then I build them. For five years I've designed for pharma, fintech, healthcare, real estate, sports and gaming, at Cognizant, Geekyants and now Strides Pharma. Over the last year I've moved closer to code, building the frontends of my own designs in React.",
  paragraphs: [
    "My process is a bit like cooking. Research is shopping for the right ingredients, wireframes are the prep, and the interface is the dish. It has to work, and it should be a pleasure to use.",
    "I studied Electronics and Communication engineering, and that's where my love for precision comes from. I bring it to design systems, accessibility and the small details that make a product feel finished.",
  ],
};

export const process = [
  { title: "Research", body: "Interviews, usability tests and heuristic reviews before any screen is drawn." },
  { title: "Product design", body: "Flows, interfaces and design systems for complex, regulated products." },
  { title: "Frontend", body: "I build the React myself, so it ships the way it was designed." },
];

export const skills = [
  { group: "Product design", items: ["UI design", "Interaction design", "Design systems", "Atomic design", "Information architecture", "Prototyping"] },
  { group: "Research", items: ["Usability testing", "Contextual inquiry", "Heuristic evaluation", "Personas", "Affinity mapping", "Design thinking workshops"] },
  { group: "Frontend", items: ["React", "JavaScript", "HTML and CSS", "Tailwind CSS", "Git", "API integration"] },
  { group: "Tools", items: ["Figma", "Framer", "Claude", "Gemini", "Lovable", "Spline", "Adobe CC"] },
];

// ---------- PROJECTS ----------
export const projects = [
  {
    slug: "investigation-ai",
    title: "Investigation AI",
    sector: "Pharma",
    client: "Strides Pharma",
    role: "Design and frontend",
    year: "2025–",
    nda: true,
    summary: "An AI-assisted tool that helps investigators find the cause of deviations in pharma manufacturing, without losing a single response from the audit trail.",
    images: [],
    sections: [
      { heading: "The problem", body: "Deviation investigations in pharma manufacturing are interview-heavy and documentation-heavy. Investigators had to split their attention between talking to people and recording every answer, and every record has to stand up to an audit." },
      { heading: "Constraints", body: "Everything had to meet GAMP 5 and Computer System Validation expectations and follow ALCOA+ data-integrity principles, with a complete audit trail." },
      { heading: "What I did", body: "I owned the design end to end, from information architecture and user flows to high-fidelity prototypes, then helped build the frontend in React. I worked with the McKinsey team to connect the frontend to the underlying database." },
      { heading: "The result", body: "Investigators can focus on the interview while the tool captures every documented response in the audit trail. The project supports Strides' Lighthouse certification." },
    ],
    note: "This project is under NDA and still in progress, so its screens can't be shown yet.",
  },
  {
    slug: "finance",
    featured: true,
    title: "Money transfer platform",
    sector: "Fintech",
    client: "Fintech client, Dubai",
    role: "Design, web and admin",
    year: "2024",
    result: "+35% task completion",
    summary: "A remittance platform for customers and financial entities, with an admin side to run it.",
    images: [img("finance-1", 1600, 1138, "Money transfer platform: overview of the customer app"), img("finance-2", 1600, 900, "Money transfer platform: transfer flow screens")],
    sections: [
      { heading: "The problem", body: "Remittance users needed to move money across borders quickly and with confidence, through workflows that are complex and heavily regulated." },
      { heading: "Research", body: "I compared more than ten existing platforms to find pain points and gaps, then built personas, journey maps and the information architecture for the core financial workflows." },
      { heading: "Design", body: "I designed the transfer flows between customers and financial entities and the admin side that runs them, with accessibility checked throughout for a broad mix of users." },
      { heading: "The result", body: "Task completion rates rose by 35% on the new interface." },
    ],
  },
  {
    slug: "real-estate",
    featured: true,
    title: "Property snagging tool",
    sector: "Real estate",
    client: "Real estate client, Australia",
    role: "Design",
    year: "2024",
    result: "+40% engagement",
    summary: "A web app for post-construction inspections, so inspectors and contractors can log, find and fix defects.",
    images: [img("real-estate-1", 1600, 900, "Property snagging tool: defect list"), img("real-estate-2", 1600, 900, "Property snagging tool: inspection screens")],
    sections: [
      { heading: "The problem", body: "Post-construction inspections involve inspectors and contractors passing defects back and forth. The existing process made it hard to log, find and resolve issues." },
      { heading: "Research", body: "I ran user research with inspectors and contractors to map their pain points, then worked through wireframes and prototypes in Figma and InVision with a cross-functional team." },
      { heading: "The result", body: "A responsive interface for desktop and mobile with clearer navigation. User engagement rose by 40%." },
    ],
  },
  {
    slug: "care",
    featured: true,
    title: "Eldercare and aid app",
    sector: "Healthcare",
    client: "External client",
    role: "Design and development",
    year: "2024",
    summary: "A progressive web app that gives elderly users a calm, accessible interface and gives caregivers one place to manage their care.",
    images: [img("care-1", 1600, 1200, "Eldercare app: senior and caregiver screens"), img("care-2", 1600, 900, "Eldercare app: care schedule")],
    sections: [
      { heading: "The problem", body: "Most health apps assume sharp eyesight, steady hands and comfort with technology. Elderly users need something calmer and clearer, and caregivers need everything in one place." },
      { heading: "Process", body: "I mapped the journeys of both seniors and caregivers, then prototyped, tested and iterated on the designs before building the app myself." },
      { heading: "The result", body: "A calmer experience for seniors, and simpler daily work for the people who care for them." },
    ],
  },
  {
    slug: "data-observability",
    title: "Data observability platform",
    sector: "Pharma",
    client: "Strides Pharma",
    role: "Design and development",
    year: "2025–",
    nda: true,
    summary: "An internal platform that monitors data health and usage across systems, designed and built by me end to end.",
    images: [],
    sections: [
      { heading: "The problem", body: "Teams needed one place to see whether data across systems was healthy and how it was being used." },
      { heading: "What I did", body: "I led the design and development of the platform end to end, from dashboards and data visualisation to the React frontend." },
    ],
    note: "Internal tool, so its screens can't be shown yet.",
  },
  {
    slug: "football-simulation-game",
    featured: true,
    title: "Football simulation game",
    sector: "Gaming",
    client: "Soccerverse, UK",
    role: "Game UI and UX",
    year: "2025",
    summary: "A data-heavy football management game built on one idea: information at a glance, depth on demand.",
    images: [img("football-2", 1600, 1035, "Soccerverse: club dashboard"), img("football-1", 1600, 900, "Soccerverse: web app title card")],
    sections: [
      { heading: "The idea", body: "Football management games are full of data. The design principle was \"information at a glance, depth on demand\": show what matters first, and let players dig in when they want to." },
      { heading: "Visual direction", body: "A dark theme with each team's colours and sports-broadcast styling, so every club feels like its own." },
      { heading: "What I designed", body: "A customisable dashboard with match results, player condition and performance, leading into squad management with drag-and-drop formation builders, live match simulation with tactical views, a transfer system with scout networks and AI-powered negotiations, and club finance and development tools." },
    ],
  },
  {
    slug: "hotel",
    title: "Dine-in app with 3D and AI",
    sector: "Food",
    client: "External client",
    role: "Mobile app design",
    year: "2024",
    summary: "A mobile app for a food delivery platform, with 3D elements and an AI chatbot for restaurant owners and customers.",
    images: [img("hotel-1", 1600, 900, "Dine-in app: 3D menu screens"), img("hotel-2", 1600, 900, "Dine-in app: AI chatbot")],
    sections: [
      { heading: "The brief", body: "Design a mobile app for an internal food delivery platform, with 3D elements and an AI chatbot for both restaurant owners and customers." },
      { heading: "Approach", body: "The 3D and AI features had to help people order rather than get in the way, so the rest of the interface stays consistent and the navigation stays short." },
      { heading: "Goals", body: "Better usability and performance, more engagement and simpler navigation." },
    ],
  },
  {
    slug: "gaming",
    title: "Game launch landing page",
    sector: "Entertainment",
    client: "External client",
    role: "Website design",
    year: "2024",
    summary: "A landing page for a game launch that introduces the characters, the release details and the key features.",
    images: [img("gaming-1", 1600, 1067, "Game launch landing page")],
    sections: [
      { heading: "The brief", body: "Build anticipation ahead of a game launch and give future players everything they need to know." },
      { heading: "Design", body: "The page leads with the characters, then the release details and features, with navigation that stays out of the way." },
    ],
  },
];

// ---------- EXPERIENCE (newest first) ----------
export const experience = [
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
export const education = [
  { title: "UI/UX design certification", school: "Designerrs Academy", period: "2023", note: "" },
  { title: "B.E. Electronics and Communication", school: "Don Bosco Institute of Technology", period: "2017 – 2021", note: "Graduated with a 7.2 CGPA and no backlogs. My final-year disease prediction app was recognised by VTU." },
];

export const certifications = ["GAMP 5", "Computer System Validation", "ALCOA+ data integrity", "Quality risk management (ICH Q9, Q12)"];

// ---------- HOME PAGE SECTIONS ----------
export const intro = {
  first: "Product",
  second: "designer",
  line: "I'm a Bengaluru-based product designer and frontend developer",
  available: "Available for work",
};

// "What I can do for you": each item opens to show what it covers.
export const services = [
  { title: "Product design", items: ["User flows and information architecture", "Interface design for web and mobile", "Interaction design and prototyping", "Accessible, regulated interfaces (GAMP 5, ALCOA+)"] },
  { title: "UX research", items: ["Usability testing", "Contextual inquiry", "Heuristic evaluation", "Design thinking workshops"] },
  { title: "Frontend development", items: ["React and JavaScript", "HTML, CSS and Tailwind CSS", "API integration", "Shipping the design system in code"] },
  { title: "Design systems", items: ["Atomic design", "Style guides and design specs", "Design tokens shared with code", "Leading and reviewing a design team"] },
];

// Real results from the case studies; shown in place of client quotes.
export const results = [
  { slug: "finance", value: 35, suffix: "%", prefix: "+", label: "Task completion", line: "Money transfer platform, fintech client in Dubai" },
  { slug: "real-estate", value: 40, suffix: "%", prefix: "+", label: "Engagement", line: "Property snagging tool, real estate client in Australia" },
];

export const faq = [
  { q: "What do you do?", a: "I design digital products end to end, from research and user flows to the interface and design system, and then I build the frontend in React so it ships the way it was designed." },
  { q: "How do you work?", a: "Research first: interviews, usability tests and heuristic reviews before any screen is drawn. Then flows, interfaces and a design system, and finally the React that ships it." },
  { q: "Do you write code as well?", a: "Yes. Over the last year I've built the frontends of my own designs in React, HTML and CSS, including internal tools at Strides Pharma." },
  { q: "Which industries have you worked in?", a: "Pharma, fintech, healthcare, real estate, sports, gaming and enterprise software, at Cognizant, Geekyants and now Strides Pharma." },
  { q: "Where are you based?", a: "Bengaluru, India. I'm open to roles in the UAE, the Netherlands and Luxembourg, or remote." },
  { q: "How do we get started?", a: "Send a message with the form below or email me. Tell me about the role or project and when you'd like to start, and I'll reply within a day." },
];

// "My tech stack" on the about page.
export const stack = [
  { name: "Figma", body: "Interfaces, prototypes and the design systems behind them." },
  { name: "React", body: "Building the frontends of my own designs." },
  { name: "Framer", body: "Interactive sites and prototypes." },
  { name: "Claude", body: "An AI assistant for code and writing." },
  { name: "Spline", body: "3D elements for product and marketing screens." },
];

// ---------- PROCESS (home page): five stops along one line ----------
export const processStops = [
  { short: "Listen", label: "Research", title: "Listen", body: "Interviews, contextual inquiry and usability tests on what exists today, before any screen is drawn.", tags: ["Interviews", "Contextual inquiry", "Heuristic review"] },
  { short: "Map", label: "Structure", title: "Map", body: "Information architecture and user flows for the whole product, so we agree on the paths before the pixels.", tags: ["User flows", "Information architecture"] },
  { short: "Design", label: "Interface", title: "Design", body: "Interfaces and a design system built on atomic components, checked for accessibility as I go.", tags: ["UI design", "Design system", "Prototypes"] },
  { short: "Test", label: "Validate", title: "Test", body: "Usability tests with real users on the prototype, then fixes, not a slide deck.", tags: ["Usability testing", "Iteration"] },
  { short: "Build", label: "Ship", title: "Build", body: "I build the frontend in React myself, so what ships matches the design system.", tags: ["React", "HTML and CSS", "Handoff"] },
];

// ---------- TOOLBOX (home page): the bubbles you can grab and throw ----------
// size is the bubble diameter in px on a wide screen; look is fill, light, lime or ring.
export const toolbox = [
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

// ---------- KIND WORDS (home page) ----------
// Real quotes from real people, lightly edited for spelling and grammar only. The `tag` line is
// the site's own voice, shown above the quote and never inside the quotation marks.
// x/y place the pin on the picture, in percent.
export const kindWords = [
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
