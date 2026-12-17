import { kindWords } from "@/content/home";
import { Contact } from "@/features/contact/contact";
import { usePageTitle } from "@/lib/use-page-title";
import { ExperienceBand } from "./experience-band";
import { Faq } from "./faq";
import { Featured } from "./featured";
import { LabTeaser } from "./lab-teaser";
import { Process } from "./process";
import { Results } from "./results";
import { Stage } from "./stage";
import { Toolbox } from "./toolbox";
import { Words } from "./words";

export function HomePage() {
  usePageTitle("");
  return (
    <>
      <Stage />
      <ExperienceBand />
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
