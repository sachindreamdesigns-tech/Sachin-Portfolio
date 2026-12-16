import type { ComponentProps } from "react";
import { Switch as SwitchPrimitive } from "radix-ui";
import { cn } from "@/lib/cn";

// The small switch in the lab demos.
export function Switch({ className, ...props }: ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "group relative m-0 h-[22px] w-10 flex-none cursor-pointer rounded-[11px] border-[1.5px] border-border bg-bg",
        "[transition:background-color_150ms_var(--ease-out)] data-[state=checked]:border-text data-[state=checked]:bg-text",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "absolute top-[2px] left-[2px] size-[15px] rounded-full bg-muted",
          "[transition:translate_220ms_cubic-bezier(0.34,1.5,0.64,1),background-color_150ms] group-active:[scale:1.12_0.9]",
          "data-[state=checked]:bg-on-text data-[state=checked]:[translate:18px_0]",
        )}
      />
    </SwitchPrimitive.Root>
  );
}
