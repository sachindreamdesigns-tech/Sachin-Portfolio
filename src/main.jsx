import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "@fontsource-variable/host-grotesk/wght.css";
import "@fontsource-variable/geist-mono/wght.css";
// Used only by the featured work section on the home page.
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/dm-mono/500.css";
import "./styles.css";
import "./lab/lab.css";

// Set the saved theme before the first paint, so a dark-mode visitor never sees a white flash.
try { document.documentElement.dataset.theme = localStorage.getItem("theme") === "dark" ? "dark" : "light"; } catch { /* private mode */ }

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
