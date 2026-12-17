import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

// pill: the contact form. box: the lab demos.
export const fieldVariants = cva("w-full", {
  variants: {
    variant: {
      pill: [
        "min-h-[46px] rounded-full border border-transparent bg-surface px-4 font-light",
        "[transition:border-color_250ms] placeholder:text-muted focus:border-accent focus:outline-none aria-invalid:border-mark",
      ],
      box: "min-h-11 rounded-ui border-[1.5px] border-border bg-bg px-3 py-2",
    },
  },
  defaultVariants: { variant: "pill" },
});

export function Input({ className, variant, ...props }: ComponentProps<"input"> & VariantProps<typeof fieldVariants>) {
  return <input data-slot="input" className={cn(fieldVariants({ variant }), className)} {...props} />;
}
