import { useState, type ReactNode } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/cn";

interface Item {
  title: string;
  body: ReactNode;
}

// Rows that open one at a time. The open row turns the accent colour and its panel grows to fit.
// "split" sets the number in its own column (the FAQ).
export function NumberedAccordion({ items, split, className }: { items: Item[]; split?: boolean; className?: string }) {
  const [open, setOpen] = useState("");
  return (
    <Accordion type="single" collapsible value={open} onValueChange={setOpen} className={className}>
      {items.map((it, i) => (
        <AccordionItem key={it.title} value={it.title}>
          <AccordionTrigger className={cn(split && "grid grid-cols-[auto_1fr_auto] gap-2 py-6 text-[length:clamp(1.35rem,1.9vw,1.625rem)]")}>
            {split ? (
              <>
                <span>{i + 1}.</span>
                <span>{it.title}</span>
              </>
            ) : (
              <span>
                {i + 1}. {it.title}
              </span>
            )}
          </AccordionTrigger>
          <AccordionContent open={open === it.title}>{it.body}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
