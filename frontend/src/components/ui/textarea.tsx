import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { fieldVariants } from "./input";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldVariants({ variant: "pill" }), "min-h-[140px] resize-y rounded-card px-4 py-3", className)}
      {...props}
    />
  );
}
