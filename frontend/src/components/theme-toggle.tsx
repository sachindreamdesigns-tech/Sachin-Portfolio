import { useEffect, useState } from "react";
import { Switch as SwitchPrimitive } from "radix-ui";

const saved = () => {
  try {
    return localStorage.getItem("theme") === "dark";
  } catch {
    return false; // storage blocked (private mode)
  }
};

// The small switch at the bottom of the screen: light or dark, remembered for next time.
export function ThemeToggle() {
  const [dark, setDark] = useState(saved);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#141414" : "#ffffff");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // storage blocked (private mode); the choice lasts for this visit
    }
  }, [dark]);
  return (
    <SwitchPrimitive.Root
      checked={dark}
      onCheckedChange={setDark}
      aria-label="Dark mode"
      className="fixed bottom-6 left-1/2 z-60 h-[26px] w-[46px] -translate-x-1/2 cursor-pointer rounded-full border-0 bg-accent p-0 before:absolute before:-inset-x-[2px] before:-inset-y-[10px] print:hidden"
    >
      <SwitchPrimitive.Thumb className="absolute top-1 left-1 size-[18px] rounded-full bg-white [transition:translate_350ms_cubic-bezier(0.34,1.4,0.64,1)] data-[state=checked]:[translate:20px_0]" />
    </SwitchPrimitive.Root>
  );
}
