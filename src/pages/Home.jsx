import { useEffect } from "react";
import Stage from "../components/Stage.jsx";
import Featured from "../components/Featured.jsx";
import Results from "../components/Results.jsx";
import Faq from "../components/Faq.jsx";
import LabTeaser from "../components/LabTeaser.jsx";
import Contact from "../components/Contact.jsx";

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title}, Sachin M` : "Sachin M, product designer and frontend developer";
  }, [title]);
}

export default function Home() {
  usePageTitle("");
  return (
    <>
      <Stage />
      <Featured />
      <Results />
      <Faq />
      <LabTeaser />
      <Contact />
    </>
  );
}
