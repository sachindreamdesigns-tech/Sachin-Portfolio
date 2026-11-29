import React, { useEffect } from "react";
import { usePath, navigate } from "./router.jsx";
import Nav from "./components/Nav.jsx";
import { Cursor } from "./components/motion.jsx";
import Home from "./pages/Home.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";

// Old links keep working and land on the matching section of the home page.
const redirects = {
  "/about": "/#about", "/experience": "/#experience", "/education": "/#experience",
  "/projects": "/#work", "/contact": "/#contact", "/lab": "/", "/builder": "/",
};

export default function App() {
  const path = usePath().replace(/\/+$/, "") || "/";
  const target = redirects[path] || (path.startsWith("/work/") ? path.replace("/work/", "/projects/") : path.startsWith("/builder") ? "/" : null);

  useEffect(() => { if (target) { window.history.replaceState({}, "", target); window.dispatchEvent(new PopStateEvent("popstate")); const h = target.split("#")[1]; if (h) setTimeout(() => document.getElementById(h)?.scrollIntoView(), 60); } }, [target]);

  const page = path.startsWith("/projects/") ? <ProjectDetail slug={path.split("/")[2]} /> : <Home />;
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Cursor />
      <Nav />
      <main id="main" key={path} className="page">{page}</main>
    </>
  );
}
