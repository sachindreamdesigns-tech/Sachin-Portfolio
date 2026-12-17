import { useRef, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { H1, Lead } from "@/components/heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/cn";
import { pageHead, wrap } from "@/lib/classes";
import { useIndicator } from "@/lib/use-indicator";
import { usePageTitle } from "@/lib/use-page-title";
import { AuditTrail } from "./audit-trail";
import { GitHubRepos } from "./github-repos";
import { TokenPlayground } from "./token-playground";
import { UxLab } from "./ux-lab";
import { Xray } from "./xray";

const TABS = [
  { id: "xray", label: "Design to code", blurb: "A screen from the design file, with the React that ships it underneath. Move the lens to see one through the other.", Demo: Xray },
  { id: "audit", label: "Audit trail", blurb: "In pharma software you can't overwrite a number. Change the value: it needs a reason, gets a name and a timestamp, and the original stays on record.", Demo: AuditTrail },
  { id: "forms", label: "Form feedback", blurb: "Switch each practice off and watch the same sign-up form get harder to use. These are the checks I run on every form I design.", Demo: UxLab },
  { id: "tokens", label: "Design tokens", blurb: "Change a token and the component follows, with the CSS ready to copy. It's how a design system and its code stay in step.", Demo: TokenPlayground },
  { id: "github", label: "GitHub", blurb: "My latest public repositories, loaded from the GitHub API when you open this tab.", Demo: GitHubRepos },
];

export function LabPage() {
  usePageTitle("Lab");
  // /lab#audit opens that demo directly.
  const hash = useLocation({ select: (l) => l.hash });
  const [tab, setTab] = useState(() => (TABS.some((t) => t.id === hash) ? hash : "xray"));
  const list = useRef<HTMLDivElement>(null);
  useIndicator(list, '[aria-selected="true"]', tab);

  return (
    <section aria-labelledby="lab-page-title" className={cn(pageHead, wrap, "pb-section")}>
      <H1 id="lab-page-title" data-appear>
        From the lab
      </H1>
      <Lead className="max-w-[26em]" data-appear>
        Small working pieces from my day-to-day. Use them; they're real code.
      </Lead>
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList ref={list} aria-label="Demos" className="mt-12">
          {TABS.map((t) => (
            <TabsTrigger key={t.id} value={t.id}>
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {TABS.map(({ id, blurb, Demo }) => (
          <TabsContent key={id} value={id}>
            <p className="mb-8 max-w-[40rem] text-lg leading-[1.4]">{blurb}</p>
            <Demo />
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
