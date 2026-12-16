import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { monoLabel } from "@/lib/classes";

export function Tag({ children, solid }: { children: ReactNode; solid?: boolean }) {
  return (
    <span className={cn("inline-block rounded-full border border-accent px-3 py-0.5 leading-[1.5] whitespace-nowrap text-accent", monoLabel, solid && "bg-accent text-white")}>
      {children}
    </span>
  );
}
