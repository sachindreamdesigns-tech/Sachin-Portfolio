import type { ComponentProps } from "react";
import { Accordion as AccordionPrimitive } from "radix-ui";
import { PiCaretDown } from "react-icons/pi";
import { cn } from "@/lib/cn";

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({ className, ...props }: ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-b border-line [transition:border-color_400ms] data-[state=open]:border-accent", className)}
      {...props}
    />
  );
}

export function AccordionTrigger({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header asChild>
      <h3>
        <AccordionPrimitive.Trigger
          data-slot="accordion-trigger"
          className={cn(
            "group flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent py-4 text-left",
            "font-display text-[length:clamp(1.5rem,2.2vw,2rem)] leading-[1.3] font-medium tracking-[-0.02em] uppercase",
            "[transition:color_300ms] hover:text-accent data-[state=open]:text-accent",
            className,
          )}
          {...props}
        >
          {children}
          <PiCaretDown
            size={22}
            aria-hidden="true"
            className="flex-none text-text [transition:transform_450ms_var(--ease-io)] group-data-[state=open]:text-accent group-data-[state=open]:[transform:rotate(180deg)]"
          />
        </AccordionPrimitive.Trigger>
      </h3>
    </AccordionPrimitive.Header>
  );
}

// Always mounted, so the panel can grow from 0fr to 1fr; a closed panel is inert.
export function AccordionContent({ className, children, open, ...props }: ComponentProps<typeof AccordionPrimitive.Content> & { open: boolean }) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      forceMount
      inert={!open}
      className={cn("grid grid-rows-[0fr] [transition:grid-template-rows_500ms_var(--ease-io)] data-[state=open]:grid-rows-[1fr]", className)}
      {...props}
    >
      <div className="overflow-hidden">{children}</div>
    </AccordionPrimitive.Content>
  );
}
