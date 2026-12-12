import { useEffect, useState } from "react";

// The small switch at the bottom of the screen: light or dark, remembered for next time.
export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("theme") === "dark"; } catch { return false; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#141414" : "#ffffff");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* private mode */ }
  }, [dark]);
  return (
    <button type="button" className="theme" role="switch" aria-checked={dark} aria-label="Dark mode" onClick={() => setDark((d) => !d)}>
      <span className="theme__knob" />
    </button>
  );
}
