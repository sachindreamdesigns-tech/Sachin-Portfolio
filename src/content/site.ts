// All site content lives here. Edit this file to update text, projects and links.

export const profile = {
  name: "Sachin M",
  title: "Product designer who ships React",
  location: "Bengaluru, India",
  relocation: "Open to roles in the UAE, the Netherlands, Luxembourg, or remote",
  email: "sachindreamdesigns@gmail.com",
  linkedin: "https://www.linkedin.com/in/sachin2707/",
  behance: "https://www.behance.net/sachinm17",
  github: "https://github.com/sachindreamdesigns-tech",
  resume: "/Sachin_Resume.pdf",
  photo: { src: "/about/sachin.webp", width: 800, height: 1067 },
};

export type Shot = { src: string; width: number; height: number; alt: string };

export type Section = { heading: string; body: string };

export type Project = {
  slug: string;
  title: string;
  industry: string;
  client: string;
  role: string;
  year: string;
  nda?: boolean;
  note?: string;
  metric?: { value: string; label: string };
  summary: string;
  /** The room's wall colour (see DESIGN.md). */
  wall: string;
  shots: Shot[];
  sections: Section[];
};

const shot = (file: string, width: number, height: number, alt: string): Shot => ({
  src: `/work/${file}.webp`,
  width,
  height,
  alt,
});

export const projects: Project[] = [
  {
    slug: "finance",
    title: "Money Transfer Platform",
    industry: "Fintech",
    client: "Fintech client, Dubai",
    role: "Web and admin application",
    year: "2024",
    metric: { value: "+35%", label: "task completion rate" },
    summary:
      "A secure remittance platform for customers and financial entities, with an admin side to run it.",
    wall: "#1F3A5F",
    shots: [
      shot("s5TyXmmpcVJOdJs2kqG5QoVWbOg", 1440, 1024, "Money Transfer Platform dashboard with income, outgoing totals and an analytics chart"),
      shot("g3lRVWRyfDAeAboGb38KucmgUA", 2048, 1152, "Money Transfer Platform transactions table and reconciliation rate chart"),
    ],
    sections: [
      { heading: "The problem", body: "Remittance users needed to move money across borders quickly and with confidence, through workflows that are complex and heavily regulated." },
      { heading: "Research", body: "I ran a competitive analysis of 10+ existing platforms to find pain points and market gaps, then built user personas, journey maps and the information architecture for the core financial workflows." },
      { heading: "Design", body: "I designed an intuitive, secure platform with new features for transactions between customers and entities. Usability, accessibility and smooth user flows came first, for a diverse user base." },
      { heading: "The result", body: "The new interface improved task completion rates by 35%." },
    ],
  },
  {
    slug: "real-estate",
    title: "Property Snagging Tool",
    industry: "Real estate",
    client: "Real estate client, Australia",
    role: "Web app design",
    year: "2024",
    metric: { value: "+40%", label: "user engagement" },
    summary:
      "A web app that makes post-construction inspections simple, so inspectors and contractors find and fix defects faster.",
    wall: "#8A3B2A",
    shots: [
      shot("2m0XY7W0qqC4CcfEacDB9kL00", 1920, 1080, "Property Snagging Tool overview screens"),
      shot("4Hv7IhiYo4cVFkNdxcuJaxCICnU", 2048, 1152, "Property Snagging Tool defect list and detail screens"),
    ],
    sections: [
      { heading: "The problem", body: "Post-construction inspections involve inspectors and contractors passing defects back and forth. The existing process made it hard to log, find and resolve issues." },
      { heading: "Research", body: "I ran user research with inspectors and contractors to map their pain points, then explored solutions through wireframes and prototypes in Figma and InVision, working closely with a cross-functional team." },
      { heading: "The result", body: "A clean, responsive interface for desktop and mobile that improved navigation and features, and increased user engagement by 40%. Teams can now identify defects efficiently and keep quality high." },
    ],
  },
  {
    slug: "investigation-ai",
    title: "Investigation AI",
    industry: "Pharma, AI",
    client: "Strides Pharma",
    role: "Design and frontend",
    year: "2025 to now",
    nda: true,
    note: "Under NDA and still in progress, so the screens aren't on view yet.",
    summary:
      "An AI-assisted tool that helps investigators identify deviations in pharma manufacturing, without losing a single response from the audit trail.",
    wall: "#4A4D52",
    shots: [],
    sections: [
      { heading: "The problem", body: "Deviation investigations in pharma manufacturing are interview-heavy and documentation-heavy. Investigators had to split their attention between talking to people and recording every answer, and every record has to stand up to an audit." },
      { heading: "Constraints", body: "Everything had to meet GAMP 5 and Computer System Validation expectations and follow ALCOA+ data-integrity principles, with a complete audit trail." },
      { heading: "What I did", body: "I owned the end-to-end design, from information architecture and user flows to high-fidelity prototypes, then helped build the frontend in React. I worked with the McKinsey team to connect the frontend to the underlying database." },
      { heading: "The result", body: "Investigators can focus on the interview while the tool captures every documented response in the audit trail. The project supports Strides' Lighthouse certification initiative." },
    ],
  },
  {
    slug: "care",
    title: "Eldercare & Aid App",
    industry: "Healthcare",
    client: "External client",
    role: "Progressive web app, design and development",
    year: "2024",
    summary:
      "A progressive web app that gives elderly users a calm, accessible interface and gives caregivers simple tools to manage their care.",
    wall: "#335A4E",
    shots: [
      shot("wlsiXmObWK524GSCONdoPPQDU", 1600, 1200, "Eldercare & Aid App home screen for seniors"),
      shot("OQNzTpOVj02F6yANv6GugxyOI", 2048, 1152, "Eldercare & Aid App caregiver screens"),
    ],
    sections: [
      { heading: "The problem", body: "Most health apps assume sharp eyesight, steady hands and comfort with technology. Elderly users need something calmer and clearer, and caregivers need to manage everything in one place." },
      { heading: "Process", body: "I did in-depth research and mapped the journeys of both seniors and caregivers, then prioritised simplicity, clarity and usability. Designs were prototyped, tested and iterated before I built the app." },
      { heading: "The result", body: "A low-stress experience that improves quality of life for seniors and makes caregivers' work easier." },
    ],
  },
  {
    slug: "football-simulation-game",
    title: "Football Simulation Game",
    industry: "Gaming",
    client: "Soccerverse, UK",
    role: "Game UI and UX",
    year: "2025",
    summary:
      "A data-driven football management game built on one idea: information at a glance, depth on demand.",
    wall: "#5A1F2E",
    shots: [
      shot("7RpCMfWc44akkDBGupOQ836uY4", 2048, 1152, "Football Simulation Game title screen"),
      shot("82SI0BZ1yd9nl3e5blBfwVGlTA8", 2048, 1324, "Football Simulation Game club dashboard"),
    ],
    sections: [
      { heading: "The idea", body: "Football management games are full of data. The design principle was “information at a glance, depth on demand”: show what matters first, and let players dig in when they want to." },
      { heading: "Visual direction", body: "A dark theme with dynamic team colours and sports-broadcast styling, so every club feels like its own." },
      { heading: "What I designed", body: "A customisable dashboard showing match results, player condition and performance, which leads into squad management with drag-and-drop formation builders, live match simulation with real-time tactical views, a transfer system with scout networks and AI-powered negotiations, and club finance and development tools." },
    ],
  },
  {
    slug: "data-observability",
    title: "Data Observability Platform",
    industry: "Pharma, internal tool",
    client: "Strides Pharma",
    role: "Design and development",
    year: "2025 to now",
    nda: true,
    note: "An internal tool, so the screens aren't on view.",
    summary:
      "An internal platform that monitors data health and usage across systems, which I designed and built end to end.",
    wall: "#3B4048",
    shots: [],
    sections: [
      { heading: "The problem", body: "Teams needed one place to see whether data across systems was healthy and how it was being used." },
      { heading: "What I did", body: "I led the design and development of the platform end to end, from dashboards and data visualisation to the React frontend." },
    ],
  },
  {
    slug: "hotel",
    title: "Dine-in App with 3D & AI",
    industry: "Food and entertainment",
    client: "External client",
    role: "Mobile app",
    year: "2024",
    summary:
      "A mobile app for a food delivery platform with 3D elements and an AI chatbot for restaurant owners and customers.",
    wall: "#6B4913",
    shots: [
      shot("SxyciCklZyfu2UmpXUHBaGP7iio", 2048, 1152, "Dine-in App screens with 3D dishes"),
      shot("s6exxwU8xutRUaVbvQT1ZURO4P0", 2048, 1152, "Dine-in App AI chatbot and menu screens"),
    ],
    sections: [
      { heading: "The brief", body: "Design a mobile app for an internal food delivery platform that feels exciting to use, with 3D elements and an AI chatbot for both restaurant owners and customers." },
      { heading: "Approach", body: "I focused on an intuitive interface, consistent visuals and responsive design, so the 3D and AI features felt helpful rather than distracting." },
      { heading: "Goals", body: "Better usability and performance, more engagement, simpler navigation and a smooth, interactive experience." },
    ],
  },
  {
    slug: "gaming",
    title: "Launchpad Landing Page",
    industry: "Entertainment",
    client: "External client",
    role: "Website",
    year: "2024",
    summary:
      "A bold landing page for a game launch that shows off the characters, release details and key features, and builds anticipation.",
    wall: "#2B3BA8",
    shots: [shot("oa0g4sz9NSqqBQXqWGExZr3ogc", 2048, 1365, "Launchpad landing page hero with game characters")],
    sections: [
      { heading: "The brief", body: "Build excitement ahead of a game launch and give future players everything they need to know." },
      { heading: "Design", body: "Clear UI and UX principles to highlight the game's characters, release details and features, with smooth navigation and an immersive feel." },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export type Stop = {
  period: string;
  start: string;
  company: string;
  role: string;
  points: string[];
  projects: string[];
};

export const experience: Stop[] = [
  {
    period: "Dec 2025 to now",
    start: "2025",
    company: "Strides Pharma Science",
    role: "Product Designer",
    points: [
      "Leading end-to-end product design for complex pharma tools that support Strides' Lighthouse certification, with information architecture and user flows that meet strict regulatory standards.",
      "Building the frontend in React, HTML and CSS so production matches the design system pixel for pixel.",
    ],
    projects: ["Investigation AI", "Online Continuous Process Verification", "Vendor Management", "Digital Performance Monitoring", "Equipment Reliability", "Data Observability"],
  },
  {
    period: "Feb 2024 to Dec 2025",
    start: "2024",
    company: "Geekyants",
    role: "UX/UI Designer",
    points: [
      "Owned internal and client projects from research to handoff, with consistently positive client feedback.",
      "Brought generative AI and data visualisation into the UI of sales forecasting tools, using atomic design for cross-platform consistency.",
      "Ran contextual inquiries and usability tests across fintech, healthcare, real estate and gaming clients.",
    ],
    projects: ["Banking app (Dubai)", "Real estate platform (Australia)", "Eldercare app", "Soccerverse", "Football turf booking", "Internal hiring app", "Online gaming platform"],
  },
  {
    period: "Aug 2021 to Dec 2023",
    start: "2021",
    company: "Cognizant",
    role: "Tech Lead (Design)",
    points: [
      "Led a team of 6 designers and cut design inconsistencies by 50% with shared style guides and design specs.",
      "Bridged design and development across fintech, healthcare, e-commerce and TV apps.",
      "Ran design thinking workshops and heuristic evaluations for enterprise clients.",
    ],
    projects: ["Loblaw web platforms", "Etex website"],
  },
  {
    period: "2017 to 2021",
    start: "2017",
    company: "Don Bosco Institute of Technology",
    role: "B.E. Electronics & Communication",
    points: ["Graduated with a 7.2 CGPA. My final-year disease prediction app was recognised by VTU."],
    projects: [],
  },
];

export const alsoStudied = [{ title: "UI/UX Design certification", school: "Designerrs Academy", year: "2023" }];

export const certifications = [
  "GAMP 5",
  "Computer System Validation",
  "ALCOA+ Data Integrity",
  "Quality Risk Management (ICH Q9 / Q12)",
];

export const skills = [
  { group: "Product design", items: "UI and interaction design, design systems, information architecture, prototyping" },
  { group: "Research", items: "Usability testing, contextual inquiry, heuristic evaluation, workshops" },
  { group: "Frontend", items: "React, JavaScript, HTML and CSS, Tailwind, Git, API integration" },
  { group: "Leadership", items: "Led 6 designers, client management, mentoring" },
];
