import type { Fact, Image, Profile } from "./types";

export const profile: Profile = {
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
export const portraits: Image[] = [
  { src: "/about/sachin.webp", w: 800, h: 1067, alt: "Sachin M outdoors in Bengaluru, in aviator sunglasses, looking off to the side." },
  { src: "/about/sachin-sea.webp", w: 800, h: 991, alt: "Sachin M in a black shirt and white sunglasses, standing on a cliff above the sea." },
  { src: "/about/sachin-cafe.webp", w: 800, h: 1067, alt: "Sachin M sitting in a blue armchair in a café, chin on his hand, looking to the side." },
  { src: "/about/sachin-night.webp", w: 800, h: 1230, alt: "Sachin M on a rooftop at night, in a white T-shirt, with lit office towers behind him." },
];

export const hero = {
  headline: "I design products and ship them in React.",
  sub: "Five years designing regulated pharma, fintech and enterprise software, from user research to production code.",
};

export const intro = {
  first: "Product",
  second: "designer",
  line: "I'm a Bengaluru-based product designer and frontend developer",
  available: "Available for work",
};

export const about = {
  intro: "I design digital products, and then I build them. For five years I've designed for pharma, fintech, healthcare, real estate, sports and gaming, at Cognizant, Geekyants and now Strides Pharma. Over the last year I've moved closer to code, building the frontends of my own designs in React.",
  paragraphs: [
    "My process is a bit like cooking. Research is shopping for the right ingredients, wireframes are the prep, and the interface is the dish. It has to work, and it should be a pleasure to use.",
    "I studied Electronics and Communication engineering, and that's where my love for precision comes from. I bring it to design systems, accessibility and the small details that make a product feel finished.",
  ],
};

export const facts: Fact[] = [
  { value: "5", label: "years designing products" },
  { value: "20+", label: "projects delivered" },
  { value: "15+", label: "clients" },
  { value: "6", label: "designers led at Cognizant" },
  { value: "50%", label: "fewer design inconsistencies after the style guides I set up there" },
];
