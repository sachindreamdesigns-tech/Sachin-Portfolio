import { H2, Lead } from "@/components/heading";
import { NumberedAccordion } from "@/components/numbered-accordion";
import { faq } from "@/content/home";
import { cn } from "@/lib/cn";
import { block, wrap } from "@/lib/classes";

// Shown on the home page in place of the kind words when there are none.
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className={block}>
      <div className={cn(wrap, "grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-16 to-860:grid-cols-1 to-860:gap-8")}>
        <header>
          <H2 id="faq-title" data-appear>
            Frequently asked questions
          </H2>
          <Lead data-appear>The questions I hear most from recruiters and teams. If yours isn't here, ask me directly.</Lead>
        </header>
        <div data-appear>
          <NumberedAccordion split items={faq.map((f) => ({ title: f.q, body: <p className="max-w-[38em] pb-6 pl-[1.6em] text-muted">{f.a}</p> }))} />
        </div>
      </div>
    </section>
  );
}
