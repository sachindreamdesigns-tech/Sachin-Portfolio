import { useEffect } from "react";
import Hero from "../components/Hero.jsx";
import Work from "../components/Work.jsx";
import HowIWork from "../components/HowIWork.jsx";
import About from "../components/About.jsx";
import Experience from "../components/Experience.jsx";
import Lab from "../components/Lab.jsx";
import Contact from "../components/Contact.jsx";

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title}, Sachin M` : "Sachin M, product designer and frontend developer";
  }, [title]);
}

export default function Home() {
  usePageTitle("");
  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (h) document.getElementById(h)?.scrollIntoView();
  }, []);
  return (
    <>
      <Hero />
      <Work />
      <HowIWork />
      <Experience />
      <About />
      <Lab />
      <Contact />
    </>
  );
}
