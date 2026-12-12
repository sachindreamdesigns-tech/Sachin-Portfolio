import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "@fontsource-variable/antonio/wght.css";
import "@fontsource-variable/inter/wght.css";
import "./styles.css";
import "./lab/lab.css";

// Set the saved theme before the first paint, so a dark-mode visitor never sees a white flash.
try { document.documentElement.dataset.theme = localStorage.getItem("theme") === "dark" ? "dark" : "light"; } catch { /* private mode */ }

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
