import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const display = "font-display font-medium tracking-[-0.05em] text-text uppercase";

export function H1({ className, ...props }: ComponentProps<"h1">) {
  return <h1 className={cn(display, "text-[length:clamp(3.5rem,8.4vw,7.5rem)] leading-[0.95]", className)} {...props} />;
}

export function H2({ className, ...props }: ComponentProps<"h2">) {
  return <h2 className={cn(display, "text-[length:clamp(2.5rem,4.2vw,3.75rem)] leading-none", className)} {...props} />;
}

// Intro text under a heading. A lead straight after another lead gets a little more space.
export function Lead({ className, ...props }: ComponentProps<"p">) {
  return <p data-lead className={cn("mt-3 max-w-[32em] text-lg leading-[1.5] [[data-lead]+&]:mt-4", className)} {...props} />;
}
