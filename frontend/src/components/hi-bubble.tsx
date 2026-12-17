import { FaHand } from "react-icons/fa6";
import { cn } from "@/lib/cn";

const face = "grid place-items-center rounded-full bg-accent font-sans text-[length:clamp(1.9rem,2.8vw,2.5rem)] leading-none font-normal text-white [grid-area:1/1] [backface-visibility:hidden]";

// The round accent badge that turns over between "Hi" and a waving hand.
export function HiBubble({ className }: { className?: string }) {
  return (
    <span data-hi className={cn("absolute z-2 grid aspect-square w-[clamp(72px,7vw,96px)] [perspective:400px]", className)} aria-hidden="true">
      <span className="relative grid animate-turn [transform-style:preserve-3d]">
        <span className={face}>Hi</span>
        <span className={cn(face, "[transform:rotateY(180deg)]")}>
          <FaHand aria-hidden="true" className="size-[46%] origin-[50%_90%] animate-wave" />
        </span>
      </span>
    </span>
  );
}
