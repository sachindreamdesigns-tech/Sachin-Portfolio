import { useEffect } from "react";
import Cover from "../components/Cover.jsx";
import HowIWork from "../components/HowIWork.jsx";
import Schedule from "../components/Schedule.jsx";
import About from "../components/About.jsx";
import Revisions from "../components/Revisions.jsx";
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
      <Cover />
      <HowIWork />
      <Schedule />
      <About />
      <Revisions />
      <Lab />
      <Contact />
    </>
  );
}
