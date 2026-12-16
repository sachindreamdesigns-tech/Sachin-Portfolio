import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/cn";

const buttonVariants = cva("cursor-pointer disabled:cursor-progress disabled:opacity-70", {
  variants: {
    variant: {
      // The site's outline pill. On hover an accent dot waiting just outside the bottom-left
      // corner swells to fill it.
      pill: [
        "relative isolate inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full border-[1.5px] border-accent bg-transparent px-[26px] py-1",
        "font-display text-[length:clamp(1.3rem,1.8vw,1.625rem)] leading-none font-medium tracking-[-0.02em] text-accent uppercase",
        "[transition:color_450ms_var(--ease-out),transform_150ms_var(--ease-out)] hover:text-white focus-visible:text-white active:[transform:scale(0.97)]",
        "before:absolute before:top-full before:left-[-19px] before:-z-1 before:size-[15px] before:rounded-full before:bg-accent before:[transform:scale(1)] before:[transition:transform_650ms_var(--ease-io)]",
        "hover:before:[transform:scale(48)] focus-visible:before:[transform:scale(48)]",
      ],
      // The square buttons in the lab demos.
      lab: [
        "inline-flex min-h-11 items-center justify-center gap-3 rounded-ui border border-border bg-surface px-4 text-sm tracking-[0.06em] text-text uppercase",
        "[transition:border-color_250ms_var(--ease-out),background-color_250ms_var(--ease-out),color_250ms_var(--ease-out),transform_120ms_var(--ease-out)] hover:border-text active:[transform:scale(0.97)]",
      ],
      labPrimary: [
        "inline-flex min-h-11 items-center justify-center gap-3 rounded-ui border border-text bg-text px-4 text-sm tracking-[0.06em] text-bg uppercase",
        "[transition:border-color_250ms_var(--ease-out),background-color_250ms_var(--ease-out),color_250ms_var(--ease-out),transform_120ms_var(--ease-out)] hover:bg-transparent hover:text-text active:[transform:scale(0.97)]",
      ],
    },
    size: {
      default: "",
      small: "min-h-9",
    },
  },
  defaultVariants: { variant: "pill", size: "default" },
});

interface ButtonProps extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      data-variant={variant ?? "pill"}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
