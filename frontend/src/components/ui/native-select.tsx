import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";
import { fieldVariants } from "./input";

// A styled native <select>, so phones keep their own picker.
export function NativeSelect({ className, variant, ...props }: ComponentProps<"select"> & VariantProps<typeof fieldVariants>) {
  return <select data-slot="native-select" className={cn(fieldVariants({ variant }), className)} {...props} />;
}
