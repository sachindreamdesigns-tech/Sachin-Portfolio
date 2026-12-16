import type { ComponentProps } from "react";
import { Tabs as TabsPrimitive } from "radix-ui";
import { cn } from "@/lib/cn";

export const Tabs = TabsPrimitive.Root;

// The underline slides between tabs; useIndicator sets --ind-x, --ind-s and --ind-o.
export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "relative flex flex-wrap gap-x-6 border-b border-line",
        "after:pointer-events-none after:absolute after:bottom-[-1px] after:left-0 after:h-[3px] after:w-[100px] after:origin-left after:bg-accent",
        "after:[transform:translateX(var(--ind-x,0))_scaleX(var(--ind-s,0))] after:opacity-(--ind-o,0)",
        "after:[transition:transform_300ms_var(--ease-out),opacity_200ms_var(--ease-out)] data-snap:after:[transition:opacity_200ms_var(--ease-out)]",
        className,
      )}
      {...props}
    />
  );
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "-mb-px min-h-11 cursor-pointer border-0 border-b-[3px] border-transparent bg-transparent px-0 py-2",
        "font-display text-[1.25rem] leading-[1.2] font-medium tracking-[-0.02em] text-muted uppercase hover:text-text aria-selected:text-accent",
        className,
      )}
      // Radix focuses the tab with a plain focus() on mousedown, which Chrome treats as script focus
      // and draws the keyboard ring on every click. Taking over that focus keeps the ring for keys only;
      // Radix still activates the tab from onFocus.
      onMouseDown={(event) => {
        if (event.button !== 0 || event.ctrlKey) return;
        event.preventDefault();
        event.currentTarget.focus({ focusVisible: false });
      }}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content data-slot="tabs-content" className={cn("animate-appear pt-8", className)} {...props} />;
}
