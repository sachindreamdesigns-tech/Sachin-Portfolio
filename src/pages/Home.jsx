import { useEffect } from "react";
import Stage from "../components/Stage.jsx";
import Featured from "../components/Featured.jsx";
import Results from "../components/Results.jsx";
import Faq from "../components/Faq.jsx";
import Process from "../components/Process.jsx";
import Words from "../components/Words.jsx";
import Toolbox from "../components/Toolbox.jsx";
import { kindWords } from "../data.js";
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
      <Process />
      {kindWords.length ? <Words /> : <Faq />}
      <Toolbox />
      <LabTeaser />
      <Contact />
    </>
  );
}
